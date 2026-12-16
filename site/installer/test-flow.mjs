// Test harness: runs a flow from a device's installer.json against a real phone from Node, with the same
// runner the web page uses (WebUSB from the `usb` package, no browser chooser).
//   node site/installer/test-flow.mjs <DEVICES/.../installer.json> <flow> [--opt name=true|false ...] [--plan] [file ...]
// --plan   connect, run only the read-only steps (check, slot) and print what the rest would do
// files    paths; each is matched to the config's file ids by name, exactly like the web page
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { WebUSB } from 'usb';
import { FastbootDevice, setDebugLevel, setDebugLogger } from '@lineageos-infra/android-fastboot';
import { Adb, AdbDaemonTransport } from '@yume-chan/adb';
import { AdbDaemonWebUsbDeviceManager } from '@yume-chan/adb-daemon-webusb';
import os from 'node:os';
import { runFlow } from './runner.js';

const args = process.argv.slice(2);
const [cfgPath, flowId] = args;
const plan = args.includes('--plan');
const opts = {}; const paths = [];
for (let i = 2; i < args.length; i++) {
  if (args[i] === '--opt') { const [k, v] = args[++i].split('='); opts[k] = v === 'true'; }
  else if (args[i] !== '--plan') paths.push(args[i]);
}
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const flow = cfg.flows[flowId];
if (!flow) { console.error(`flows: ${Object.keys(cfg.flows).join(', ')}`); process.exit(2); }
for (const [k, o] of Object.entries(flow.options || {})) if (!(k in opts)) opts[k] = o.default;

// browser API the fastboot library reads image data with; Node has Blob but no FileReader
globalThis.FileReader ??= class { readAsArrayBuffer(b) { b.arrayBuffer().then((r) => { this.result = r; this.onload?.({ target: this }); }, (e) => { this.error = e; this.onerror?.(e); }); } };
// node-usb gives every bulk transfer a 1 s timeout (browsers have none); the TB-X304L bootloader pauses longer
// while it takes in a 511 MB chunk, which aborted the transfer ("Cancelled"). Allow 60 s per transfer instead.
{
  const { createRequire } = await import('node:module');
  const { UsbDevice } = createRequire(import.meta.url)('usb/index.js');
  for (const m of ['transferOut', 'transferIn']) {
    const orig = UsbDevice.prototype[m];
    UsbDevice.prototype[m] = function (ep, data, timeout) { return orig.call(this, ep, data, timeout ?? 60000); };
  }
}
const webusb = new WebUSB({ allowAllDevices: true });
// node-usb's WebUSB sends SET_CONFIGURATION even when that configuration is already active; browsers skip it
// (WebUSB spec). The Mi A2 bootloader stops answering after a repeated SET_CONFIGURATION, so do what browsers do.
{
  const requestDevice = webusb.requestDevice.bind(webusb);
  webusb.requestDevice = async (o) => {
    const d = await requestDevice(o); const sel = d.selectConfiguration.bind(d);
    d.selectConfiguration = (v) => (d.configuration?.configurationValue === v ? Promise.resolve() : sel(v));
    return d;
  };
}
// the stock filter reads every USB device and throws on the first one this user may not open (webcam, Bluetooth):
// treat those as "no match" instead
const filterDevice = webusb.filterDevice.bind(webusb);
webusb.filterDevice = (device, filters) => { try { return filterDevice(device, filters); } catch { return false; } };
Object.defineProperty(globalThis.navigator, 'usb', { value: webusb, configurable: true });
// android-fastboot re-validates every newly connected USB device; in Node (allowAllDevices) that includes the
// tablet's Android/recovery personalities, which have no fastboot interface. A browser never sees those.
let adbGone = false; // after adb reboot the adb library's pending USB read fails; expected
process.on('uncaughtException', (e) => { if ((adbGone && /transfer(In|Out) error/.test(e?.message)) || /is busy \(errno 16\)/.test(e?.message) || e?.name === 'UsbError' || /_validateAndConnectDevice/.test(e?.stack || '')) console.log(`        (ignored non-fastboot USB device: ${e.message})`); else { console.error(e); process.exit(1); } });
const t0 = Date.now();
const log = (m, cls = '') => console.log(`${((Date.now() - t0) / 1000).toFixed(1).padStart(7)}s ${cls === 'bad' ? '!! ' : ''}${m}`);
setDebugLevel(0);

// files: match names to ids, verify like the web page (SHA256SUMS for release files, pinned hashes for others)
const files = new Map();
const matchOf = (spec) => typeof spec.match === 'string' ? spec.match
  : (Object.entries(spec.match).find(([k]) => k !== 'default' && opts[k]) || [null, spec.match.default])[1];
for (const p of paths.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))) for (const [id, spec] of Object.entries(cfg.files)) {
  if (!new RegExp(matchOf(spec)).test(path.basename(p))) continue;
  const blob = Object.assign(await fs.openAsBlob(p), { name: path.basename(p), path: p });
  if (spec.multi) files.set(id, [...(files.get(id) || []), blob]); else files.set(id, blob);
}
const sha = (p) => new Promise((res, rej) => { const h = crypto.createHash('sha256'); fs.createReadStream(p).on('data', (d) => h.update(d)).on('end', () => res(h.digest('hex'))).on('error', rej); });
const want = (c) => !c || (c.startsWith('!') ? !opts[c.slice(1)] : !!opts[c]);
const need = new Set(flow.files || []); flow.steps.forEach((s) => s.file && want(s.if) && need.add(s.file));
const sumsId = [...need].find((id) => cfg.files[id].checksums);
const sums = sumsId && files.get(sumsId) ? new Map(fs.readFileSync(files.get(sumsId).path, 'utf8').split('\n').map((l) => l.trim().split(/\s+\*?/)).filter((x) => x.length >= 2).map(([h, n]) => [path.basename(n), h])) : null;
for (const id of need) {
  const entry = files.get(id); const spec = cfg.files[id];
  if (!entry) { log(`missing file for ${id} (${spec.label})`, 'bad'); process.exit(1); }
  if (spec.checksums) continue;
  for (const f of Array.isArray(entry) ? entry : [entry]) {
    const hash = (spec.sha256 && typeof spec.sha256 === 'object' ? spec.sha256[f.name] : spec.sha256) || sums?.get(f.name);
    const got = await sha(f.path);
    if (got !== hash) { log(`${f.name}: SHA-256 mismatch`, 'bad'); process.exit(1); }
    log(`${f.name}: SHA-256 OK`);
  }
}

const fb = new FastbootDevice();
// start in fastboot if the phone is there, else in Android over adb (stop the host adb server first: adb kill-server)
// same as filterDevice above: hide USB devices this user may not open, the adb library gives up on the first one
const readable = (d) => { try { d.configurations; return true; } catch { return false; } };
const adbUsb = Object.create(webusb);
adbUsb.getDevices = async () => (await webusb.getDevices()).filter(readable);
const adbManager = new AdbDaemonWebUsbDeviceManager(adbUsb);
const hasFastboot = async () => (await webusb.getDevices()).some((d) => { try { return d.configurations?.some((c) => c.interfaces.some((i) => i.alternates.some((a) => a.interfaceClass === 255 && a.interfaceSubclass === 66 && a.interfaceProtocol === 3))); } catch { return false; } });
let adb = null;
log('waiting for the phone (fastboot or Android with USB debugging)...');
for (;;) {
  if (await hasFastboot()) break;
  const [dev] = await adbManager.getDevices().catch(() => []);
  if (dev) {
    // the host's own adb key (~/.android/adbkey), so a phone that already trusts this computer needs no new prompt
    const pem = fs.readFileSync(path.join(os.homedir(), '.android/adbkey'), 'utf8');
    const key = { buffer: new Uint8Array(Buffer.from(pem.replace(/-----[^-]+-----|\s/g, ''), 'base64')), name: 'test-flow' };
    const credentialStore = { generateKey: () => key, iterateKeys: () => [key] };
    log('adb: connecting (tap Allow on the phone if it asks)');
    const transport = await AdbDaemonTransport.authenticate({ serial: dev.serial, connection: await dev.connect(), credentialStore });
    const a = new Adb(transport);
    adb = { getProp: (k) => a.getProp(k), shell: (c) => a.subprocess.noneProtocol.spawnWaitText(c), reboot: (m) => { adbGone = true; return a.power.reboot(m); }, close: () => a.close() };
    log(`connected in Android: ${await a.getProp('ro.product.model')} ${await a.getProp('ro.build.display.id')}`);
    break;
  }
  await new Promise((r) => setTimeout(r, 1500));
}
const attachFastboot = async () => { try { if (!fb.isConnected) await fb.connect(); await fb.getVariable('product'); return true; } catch { return false; } };
if (!adb) {
await fb.connect();
log(`connected: product=${await fb.getVariable('product')} current-slot=${await fb.getVariable('current-slot')} unlocked=${await fb.getVariable('unlocked')} max-download-size=${await fb.getVariable('max-download-size')}`);
}

if (plan && adb) {
  // dry run in Android: read-only shell, no taps and no reboot
  const { shell } = adb;
  adb.shell = async (c) => (/input (tap|swipe)/.test(c) ? (log(`   (plan) shell(${c})`), '') : shell(c));
  adb.reboot = async (m) => log(`   (plan) adb reboot ${m}`);
}
const ro = plan ? new Proxy(fb, { get(t, k) {
  // read-only queries (checkCommand) run for real in a dry run
  if (k === 'runCommand') return async (cmd) => (/^(oem device-info|flashing get_unlock_ability)$/.test(cmd) ? t.runCommand(cmd) : (log(`   (plan) runCommand(${cmd})`), { text: '' }));
  if (['flashBlob', 'reboot'].includes(k)) return async (...a) => { log(`   (plan) ${k}(${a.filter((x) => typeof x === 'string').join(', ')})`); return { text: '' }; };
  const v = t[k]; return typeof v === 'function' ? v.bind(t) : v;
} }) : fb;
let last = -1;
const result = await runFlow({ fb: ro, cfg, flow, files, opts, log, adb,
  toFastboot: async (text) => { if (plan) { log('   (plan) stops here: the rest needs the phone in fastboot'); process.exit(0); } log(text || 'waiting for fastboot...'); for (let i = 0; i < 450; i++) { if (await attachFastboot()) return; await new Promise((r) => setTimeout(r, 2000)); } throw new Error('no fastboot within 15 min'); },
  pollFastboot: attachFastboot,
  progress: (label, frac) => { if (frac === null) { last = -1; return; } const p = Math.floor(frac * 10); if (p !== last) { last = p; log(`   ${label} ${p * 10} %`); } },
  ask: async (text, button) => log(`${button ? `[${button}] ` : ''}${text}`),
  clearAsk: () => {}, reconnect: async () => {
    // wait (up to 15 min) for the device to come back in fastboot, e.g. after an unlock that rebooted it
    for (let i = 0; i < 450; i++) {
      try { if (!fb.isConnected) await fb.connect(); await fb.getVariable('product'); return; } catch { await new Promise((r) => setTimeout(r, 2000)); }
    }
    throw new Error('device did not come back in fastboot');
  } });
log(`result: ${result}`);
process.exit(0);
