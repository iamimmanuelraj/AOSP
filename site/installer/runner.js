// Runs one flow of a device's installer.json against a connected FastbootDevice.
// Shared by the web page (main.js) and the Node test harness (test-flow.mjs), so both run the same steps.
// io: { fb, cfg, flow, files: Map(id -> Blob/File), opts, log(msg, cls), progress(label, frac|null),
//       ask(text, buttonLabel|null, cls) -> Promise, clearAsk(), reconnect() -> Promise,
//       adb: null | { getProp(key), shell(cmd) -> text, reboot(mode) }   (set when the phone was connected in Android)
//       toFastboot(text) -> Promise (after an adb reboot: wait until io.fb is connected in fastboot)
//       pollFastboot() -> Promise (optional: one quick attempt to reattach a phone that came back in fastboot) }
// Steps with "stage": "android" run only when the phone was connected in Android (adb), before everything else;
// "stage": "fastboot" steps only when it was connected in fastboot. Every other step talks to the bootloader.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fmtBytes = (n) => n >= 1 << 30 ? `${(n / (1 << 30)).toFixed(2)} GB` : n >= 1 << 20 ? `${(n / (1 << 20)).toFixed(1)} MB` : `${(n / 1024).toFixed(0)} KB`;

export async function runFlow(io) {
  const { fb, cfg, flow, files, opts, log } = io;
  const slots = {};
  const slotName = (s) => (s in slots ? slots[s] : s);
  // "if": "opt" runs a step only when that option is on, "!opt" only when it is off
  const want = (cond) => !cond || (cond.startsWith('!') ? !opts[cond.slice(1)] : !!opts[cond]);
  const android = !!io.adb;
  const steps = flow.steps.filter((s) => want(s.if) && (s.stage === 'android' ? android : s.stage === 'fastboot' ? !android : true));
  if (android && !flow.steps.some((s) => s.stage === 'android')) throw new Error('Start this one with the phone in FASTBOOT (turn it off, then hold Volume Down + Power).');
  const ran = new Set();
  for (const [i, s] of steps.entries()) {
    const tag = `[${i + 1}/${steps.length}]`;
    // "when": {"var": "unlocked", "in": ["no"]} runs a step only if the bootloader variable matches right now
    // "whenRan": "<step id>" runs a step only if that earlier step ran (e.g. reconnect after an unlock that rebooted)
    if (s.whenRan && !ran.has(s.whenRan)) { log(`${tag} skipped`, 'dim'); continue; }
    // "when": {"cmd": "oem device-info", "match": "critical unlocked: false"} runs a step only if a read-only
    // bootloader command's output matches (for states no variable reports)
    if (s.when?.prop) {
      const v = (await io.adb.getProp(s.when.prop)).trim();
      if (!s.when.in.includes(v)) { log(`${tag} skipped (${s.when.prop} = ${v || '(empty)'})`, 'dim'); continue; }
    } else if (s.when?.cmd) {
      const text = ((await fb.runCommand(s.when.cmd)).text || '').trim();
      if (!new RegExp(s.when.match).test(text)) { log(`${tag} skipped (${s.when.cmd}: no match for ${s.when.match})`, 'dim'); continue; }
    } else if (s.when) {
      const v = await fb.getVariable(s.when.var);
      if (!s.when.in.includes(v)) { log(`${tag} skipped (${s.when.var} = ${v})`, 'dim'); continue; }
    }
    if (s.id) ran.add(s.id);
    switch (s.do) {
      case 'check': {
        // "wait": seconds: poll until the variable matches (the phone may restart and come back in fastboot meanwhile)
        if (s.wait) {
          if (s.text) io.ask(s.text, null, 'phone');
          let v = null;
          for (const end = Date.now() + s.wait * 1000; Date.now() < end; await sleep(2000)) {
            try { if (!fb.isConnected) await io.pollFastboot?.(); if (fb.isConnected) v = await fb.getVariable(s.var); } catch { v = null; }
            if (s.in.includes(v)) break;
          }
          io.clearAsk();
          log(`${tag} ${s.var} = ${v}`);
          if (!s.in.includes(v)) throw new Error(s.fail || `${s.var} is ${v}, expected ${s.in.join(' or ')}`);
          break;
        }
        const v = await fb.getVariable(s.var);
        log(`${tag} ${s.var} = ${v}`);
        if (!s.in.includes(v)) {
          if (s.skipRestIfNot) { log(s.note || 'Nothing to do.', 'ok'); await io.ask(s.note || 'Nothing to do.', null, 'ok'); return 'skipped'; }
          throw new Error(s.fail || `${s.var} is ${v}, expected ${s.in.join(' or ')}`);
        }
        break;
      }
      case 'slot': {
        const cur = await fb.getSlot();
        if (!cur) throw new Error('The phone did not report its current slot.');
        slots[s.as] = s.from === 'other' ? (cur === 'a' ? 'b' : 'a') : cur;
        log(`${tag} target slot: ${slots[s.as]}`);
        break;
      }
      case 'flash': {
        const got = files.get(s.file);
        if (!got || (Array.isArray(got) && !got.length)) throw new Error(`File ${cfg.files[s.file]?.label || s.file} was not selected.`);
        // a file id can hold several sparse parts of one image (release assets are capped at 2 GB): flashed in order
        const list = Array.isArray(got) ? got : [got];
        const targets = s.slot === 'both' ? cfg.slots : s.slot === 'none' || !cfg.slots ? [null] : [slotName(s.slot)];
        for (const t of targets) {
          const part = t ? `${s.part}_${t}` : s.part;
          for (const [n, file] of list.entries()) {
            const pn = list.length > 1 ? ` (part ${n + 1}/${list.length})` : '';
            log(`${tag} flash ${part}${pn} <- ${file.name} (${fmtBytes(file.size)})`);
            await fb.flashBlob(part, 'current', file, (p) => io.progress(`Flashing ${part}${pn}`, p));
            io.progress('', null);
          }
        }
        break;
      }
      case 'checkCommand': {
        // run a read-only bootloader command and match its output, e.g. "flashing get_unlock_ability";
        // "wait": seconds polls like check does
        let text = '';
        if (s.wait) {
          if (s.text) io.ask(s.text, null, 'phone');
          for (const end = Date.now() + s.wait * 1000; Date.now() < end; await sleep(2000)) {
            try { if (!fb.isConnected) await io.pollFastboot?.(); if (fb.isConnected) text = ((await fb.runCommand(s.cmd)).text || '').trim(); } catch { text = ''; }
            if (new RegExp(s.expect).test(text)) break;
          }
          io.clearAsk();
        } else text = ((await fb.runCommand(s.cmd)).text || '').trim();
        log(`${tag} ${s.cmd}: ${text || '(no output)'}`);
        if (!new RegExp(s.expect).test(text)) throw new Error(s.fail || `${s.cmd} did not report ${s.expect}`);
        break;
      }
      case 'erase': log(`${tag} erase ${s.part}`); await fb.runCommand(`erase:${s.part}`); break;
      case 'zero':
        log(`${tag} clear ${s.part}`);
        await fb.flashBlob(s.part, 'current', new Blob([new Uint8Array(s.bytes)]), () => {});
        break;
      case 'command': {
        if (s.phone) io.ask(s.phone, null, 'phone');
        log(`${tag} ${s.cmd}`);
        try { const r = await fb.runCommand(s.cmd); if (r.text) log(r.text.trim()); }
        catch (e) {
          // "okIf": regex for a refusal that means the job is done already ("Device already : unlocked!"):
          // fine, and steps waiting on this one ("whenRan") are skipped
          const msg = `${e.bootloaderMessage || ''} ${e.message || ''}`;
          if (s.okIf && new RegExp(s.okIf, 'i').test(msg)) { log(`${tag} ${s.cmd}: already done (${msg.trim()})`, 'dim'); if (s.id) ran.delete(s.id); }
          else if (s.optional) log(`${s.cmd}: ${e.message} (continuing)`, 'dim');
          else if (s.fail) throw new Error(`${s.fail} (bootloader: ${(e.bootloaderMessage || e.message || '').trim()})`);
          else throw e;
        }
        io.clearAsk();
        break;
      }
      case 'reconnect': await io.ask(s.text, 'Reconnect'); await io.reconnect(); log(`${tag} reconnected`, 'ok'); break;
      case 'confirm': await io.ask(s.text, 'Yes, continue'); break;
      case 'setActive': log(`${tag} set active slot ${slotName(s.slot)}`); await fb.runCommand(`set_active:${slotName(s.slot)}`); break;
      case 'reboot': log(`${tag} reboot${s.to ? ` ${s.to}` : ''}`); await fb.reboot(s.to || '', false); break;
      case 'done': log(s.text, 'ok'); await io.ask(s.text, null, 'ok'); break;
      // ---- Android stage (adb) ----
      case 'adbCheck': {
        const v = (await io.adb.getProp(s.prop)).trim();
        log(`${tag} ${s.prop} = ${v || '(empty)'}`);
        if (s.in ? !s.in.includes(v) : !new RegExp(s.match).test(v)) throw new Error(s.fail || `${s.prop} is ${v}`);
        break;
      }
      case 'adbOemUnlock': await oemUnlock(io, s, tag); break;
      case 'adbReboot': {
        log(`${tag} reboot to ${s.to}`);
        await io.adb.reboot(s.to);
        io.adb = null;
        await io.toFastboot(s.text);
        io.clearAsk();
        log(`${tag} connected in fastboot: ${await fb.getVariable('product')}`, 'ok');
        break;
      }
      default: throw new Error(`Unknown step type ${s.do}`);
    }
  }
  return 'done';
}

// ---------- OEM unlocking over adb ----------
// Android only lets the Settings app change "OEM unlocking" (the shell lacks MANAGE_USER_OEM_UNLOCK_STATE), so this
// drives Developer options with uiautomator + input, like a person would. The truth is sys.oem_unlock_allowed (what the
// bootloader's get_unlock_ability reads); if the screen cannot be driven (other language, screen lock) the person is
// asked to flip the switch and the property is polled.
export const parseUi = (xml) => [...xml.matchAll(/<node ([^>]*?)\/?>/g)].map(([, a]) => {
  const at = (k) => (a.match(new RegExp(`\\b${k}="([^"]*)"`)) || [])[1] ?? '';
  const b = at('bounds').match(/\d+/g)?.map(Number) || [0, 0, 0, 0];
  return { text: at('text').replace(/&amp;/g, '&'), id: at('resource-id'), cls: at('class'), pkg: at('package'),
    checked: at('checked') === 'true', enabled: at('enabled') === 'true', x: (b[0] + b[2]) >> 1, y: (b[1] + b[3]) >> 1 };
});

async function oemUnlock(io, s, tag) {
  const { adb, log } = io;
  const allowed = async () => (await adb.getProp('sys.oem_unlock_allowed')).trim() === '1';
  if (await allowed()) { log(`${tag} OEM unlocking is already on`, 'ok'); return; }
  // "bestEffortIf": {prop, in}: one try, no waiting and no failure (e.g. the bootloader is unlocked already)
  const bestEffort = s.bestEffortIf ? s.bestEffortIf.in.includes((await adb.getProp(s.bestEffortIf.prop)).trim()) : false;
  const labels = (s.labels || ['^OEM unlocking$']).map((r) => new RegExp(r, 'i'));
  const screen = async () => {
    await adb.shell(`input keyevent KEYCODE_WAKEUP; wm dismiss-keyguard; am start -a android.settings.APPLICATION_DEVELOPMENT_SETTINGS --es :settings:fragment_args_key oem_unlock_enable >/dev/null 2>&1`);
    await sleep(1500);
    for (let swipe = 0; swipe < 6; swipe++) {
      const nodes = parseUi(await adb.shell('uiautomator dump /sdcard/.installer-ui.xml >/dev/null 2>&1; cat /sdcard/.installer-ui.xml; rm -f /sdcard/.installer-ui.xml'));
      const title = nodes.find((n) => labels.some((rx) => rx.test(n.text)));
      if (title) {
        const sw = nodes.filter((n) => /Switch/.test(n.cls)).sort((a, b) => Math.abs(a.y - title.y) - Math.abs(b.y - title.y))[0];
        // the line under the title says why a greyed-out switch is greyed out
        const summary = nodes.slice(nodes.indexOf(title) + 1).find((n) => n.text && n.cls.includes('TextView'))?.text || '';
        if (sw && Math.abs(sw.y - title.y) < 200) return { sw, nodes, summary };
      }
      if (!nodes.some((n) => n.pkg === 'com.android.settings')) return null; // screen locked or Settings not in front
      await adb.shell('input swipe 540 1600 540 700 300'); await sleep(700);
    }
    return { absent: true }; // Developer options has no such switch (this ROM hides it)
  };
  const deadline = bestEffort ? Date.now() + 1 : Date.now() + (s.wait || 900) * 1000;
  let asked = '';
  const ask = (t) => { if (asked !== t) { asked = t; io.ask(t, null, 'phone'); log(t, 'dim'); } };
  for (let first = true; first || Date.now() < deadline; first = false) {
    if (await allowed()) break;
    const found = await screen().catch(() => null);
    if (found?.absent) { log(`${tag} this Android has no OEM unlocking switch; continuing`, 'dim'); io.clearAsk(); return; }
    if (bestEffort && (!found || !found.sw.enabled)) break;
    if (!found) { ask(s.manual || 'On the phone: unlock the screen, open Settings > System > Developer options and turn on OEM unlocking. This page continues by itself.'); await sleep(3000); continue; }
    if (!found.sw.enabled && (s.alreadyUnlocked ? new RegExp(s.alreadyUnlocked, 'i') : /already unlocked/i).test(found.summary)) {
      // the bootloader is unlocked: Android does not let anyone change the switch now; the bootloader decides
      log(`${tag} OEM unlocking: "${found.summary}" (cannot be changed now; continuing)`, 'dim'); io.clearAsk(); return;
    }
    if (!found.sw.enabled) { ask(s.offline || 'OEM unlocking is greyed out until the phone has been online once: connect it to Wi-Fi. This page continues by itself.'); await sleep(5000); continue; }
    if (!found.sw.checked) {
      log(`${tag} turning on OEM unlocking`);
      await adb.shell(`input tap ${found.sw.x} ${found.sw.y}`); await sleep(1500);
      const ok = parseUi(await adb.shell('uiautomator dump /sdcard/.installer-ui.xml >/dev/null 2>&1; cat /sdcard/.installer-ui.xml; rm -f /sdcard/.installer-ui.xml')).find((n) => n.id === 'android:id/button1');
      if (ok) { await adb.shell(`input tap ${ok.x} ${ok.y}`); await sleep(1500); }
      else ask(s.confirm || 'On the phone: confirm "Allow OEM unlocking" (enter your PIN if asked). This page continues by itself.');
    }
    if (!(await allowed())) await sleep(2000);
  }
  io.clearAsk();
  if (!(await allowed())) {
    if (bestEffort) { log(`${tag} OEM unlocking stays off (only needed if the bootloader still has to unlock something)`, 'dim'); return; }
    throw new Error(s.fail || 'OEM unlocking is still off.');
  }
  log(`${tag} OEM unlocking is on`, 'ok');
  await adb.shell('input keyevent KEYCODE_HOME').catch(() => {});
}
