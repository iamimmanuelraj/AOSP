// Web installer: runs the flows in DEVICES/<brand>/<codename>/installer.json over WebUSB (fastboot, and adb for the
// steps done while Android runs: checks, OEM unlocking, restart into fastboot).
// Bundled by site/build.mjs (esbuild) into assets/installer.js. Device-agnostic: everything device-specific
// (checks, partitions, slots, files, pinned hashes, texts) comes from the JSON.
import { FastbootDevice, setDebugLevel, setDebugLogger } from '@lineageos-infra/android-fastboot';
import { createSHA256 } from 'hash-wasm';
import { Adb, AdbDaemonTransport } from '@yume-chan/adb';
import { AdbDaemonWebUsbDeviceManager } from '@yume-chan/adb-daemon-webusb';
import AdbWebCredentialStore from '@yume-chan/adb-credential-web';
import { runFlow } from './runner.js';

const $ = (s, el = document) => el.querySelector(s);
const h = (tag, attrs = {}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v; else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v !== false && v !== null && v !== undefined) el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c !== null && c !== undefined && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
  return el;
};
const fmtBytes = (n) => n >= 1 << 30 ? `${(n / (1 << 30)).toFixed(2)} GB` : n >= 1 << 20 ? `${(n / (1 << 20)).toFixed(1)} MB` : `${(n / 1024).toFixed(0)} KB`;

const root = $('#installer');
const BASE = root.dataset.base;
const devices = JSON.parse($('#installer-devices').textContent); // [{codename, name, url}]

const state = { cfg: null, flow: null, files: new Map(), verified: new Map(), opts: {}, fb: null, adb: null, running: false, downloading: false };

// ---------- log ----------
const logBox = h('pre', { class: 'inst-log', role: 'log', 'aria-label': 'Installer log', tabindex: '0' });
const log = (msg, cls = '') => { const line = h('span', { class: cls }, `${new Date().toLocaleTimeString()}  ${msg}\n`); logBox.append(line); logBox.scrollTop = logBox.scrollHeight; };
setDebugLevel(1);
setDebugLogger((...a) => { const s = a.join(' '); if (!/^(Response|Command): (OKAY|INFO)?\s*$/.test(s)) log(s, 'dim'); });

// ---------- support check ----------
function supportIssues() {
  const issues = [];
  if (!window.isSecureContext) issues.push('This page must be opened over HTTPS.');
  if (!('usb' in navigator)) issues.push('This browser cannot talk to USB devices. Use Chrome, Edge, Brave or Opera on a computer (not Firefox or Safari).');
  return issues;
}

// ---------- device + flow pickers ----------
async function loadDevice(codename) {
  const d = devices.find((x) => x.codename === codename);
  state.cfg = await (await fetch(d.url)).json();
  state.files.clear(); state.verified.clear();
  renderFlows();
}

function renderFlows() {
  const cfg = state.cfg;
  const tabs = $('#inst-flows'); tabs.replaceChildren();
  for (const [id, f] of Object.entries(cfg.flows)) {
    tabs.append(h('button', { class: 'chip-btn', type: 'button', 'aria-pressed': String(state.flow === id), onclick: () => { state.flow = id; renderFlows(); } }, f.title));
  }
  if (!state.flow || !cfg.flows[state.flow]) { state.flow = Object.keys(cfg.flows)[0]; return renderFlows(); }
  renderFlow();
}

function renderFlow() {
  const f = state.cfg.flows[state.flow];
  const box = $('#inst-flow'); box.replaceChildren();
  box.append(h('p', { class: 'lead' }, f.summary));
  if (f.enabled === false) { box.append(h('div', { class: 'inst-alert' }, f.disabledText || 'Not available yet.')); return; }
  if (f.before?.length) box.append(h('div', { class: 'inst-card' }, h('h2', {}, 'Before you start'), h('ol', {}, f.before.map((t) => h('li', {}, t)))));

  // options
  state.opts = {};
  for (const [k, o] of Object.entries(f.options || {})) {
    state.opts[k] = o.default;
    box.append(h('label', { class: 'inst-opt' },
      h('input', { type: 'checkbox', checked: o.default, onchange: (e) => { state.opts[k] = e.target.checked; for (const [id, sp] of Object.entries(state.cfg.files)) if (typeof sp.match === 'object') { state.files.delete(id); state.verified.delete(id); } renderFiles(); } }),
      h('span', {}, h('b', {}, o.label), h('br'), h('span', { class: 'muted' }, o.help || ''))));
  }
  box.append(h('div', { id: 'inst-files' }));
  queueMicrotask(() => checkCache(neededFiles()));
  box.append(h('div', { class: 'inst-card' },
    h('h2', {}, 'Run'),
    h('p', { class: 'muted' }, 'Connect the phone with a good USB cable, directly to the computer (no hub): in Android with USB debugging on (this page restarts it into fastboot when needed), or in FASTBOOT. Keep this tab open and the computer awake until it says done.'),
    h('div', { class: 'actions' },
      h('button', { class: 'btn btn-ghost', id: 'inst-connect', type: 'button', onclick: connect }, 'Connect phone'),
      h('button', { class: 'btn btn-accent', id: 'inst-start', type: 'button', onclick: run, disabled: true }, `Start: ${f.title}`)),
    h('div', { id: 'inst-prompt', role: 'status', 'aria-live': 'polite' }),
    h('div', { class: 'inst-progress', hidden: true, id: 'inst-progress', role: 'progressbar', 'aria-label': 'Progress', 'aria-valuemin': '0', 'aria-valuemax': '100' }, h('div', { class: 'bar' }), h('span', { class: 'label' }))));
  renderFiles();
}

// files the current flow + options need
function neededFiles() {
  const f = state.cfg.flows[state.flow];
  const ids = new Set(f.files || []);
  for (const s of f.steps) if (s.file && (!s.if || state.opts[s.if])) ids.add(s.file);
  return [...ids];
}

function renderFiles() {
  const box = $('#inst-files'); if (!box) return;
  box.replaceChildren();
  const need = neededFiles();
  if (!need.length) { updateStart(); return; }
  const bySource = {};
  for (const id of need) (bySource[state.cfg.files[id].from] ||= []).push(id);
  for (const [src, ids] of Object.entries(bySource)) {
    const s = state.cfg.sources[src];
    const table = h('table', {}, h('caption', {}, `Files for: ${s.title}`), h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'File'), h('th', { scope: 'col' }, 'Size'), h('th', { scope: 'col' }, 'Check'))),
      h('tbody', {}, ids.map((id) => {
        const entry = state.files.get(id); const v = state.verified.get(id);
        const list = Array.isArray(entry) ? entry : entry ? [entry] : [];
        const file = list.length ? { name: list.map((f) => f.name).join(' + '), size: list.reduce((n, f) => n + f.size, 0) } : null;
        return h('tr', {}, h('td', { class: 'mono' }, file?.name || state.cfg.files[id].label),
          h('td', {}, file ? fmtBytes(file.size) : '-'),
          h('td', { class: v === true ? 'ok' : v === false ? 'bad' : 'muted' }, !file ? 'missing' : v === true ? 'SHA-256 OK' : v === false ? 'WRONG FILE' : typeof v === 'string' ? v : 'not checked'));
      })));
    const auto = s.download && tagOf(s);
    box.append(h('div', { class: 'inst-card' }, h('h2', {}, s.title),
      auto ? h('p', { class: 'muted' }, s.autoHelp || `The files of release ${tagOf(s)} are downloaded into this browser and checked against the release's SHA256SUMS.`)
        : h('p', { class: 'bad' }, 'No release to download for this device yet.'),
      auto ? h('div', { class: 'actions' },
        h('button', { class: 'btn btn-accent btn-sm', type: 'button', disabled: state.downloading, onclick: () => autoDownload(ids, src) }, state.downloading ? 'Downloading...' : 'Download and check'),
        h('button', { class: 'btn btn-ghost btn-sm', type: 'button', disabled: state.downloading, onclick: () => clearDownloads(src === 'release' ? 'release' : 'stock') }, src === 'release' ? 'Remove cached builds' : 'Remove cached firmware')) : '',
      h('div', { class: 'table-wrap' }, table)));
  }
  updateStart();
}

// a file's name pattern can depend on the flow options: {"gapps": "...GAPPS...", "default": "..."}
function matchOf(spec) {
  if (typeof spec.match === 'string') return spec.match;
  for (const [k, rx] of Object.entries(spec.match)) if (k !== 'default' && state.opts[k]) return rx;
  return spec.match.default;
}

// ---------- automatic download: release assets through the CORS proxy into the browser's private storage ----------
const releaseTag = () => devices.find((x) => x.codename === state.cfg?.codename)?.release || null;
// a source either names its own release tag (the stock firmware kept in a release of ours) or follows the latest build
const tagOf = (src) => src?.tag || releaseTag();
const srcUrl = (src, name) => src.download.replace('{tag}', encodeURIComponent(tagOf(src))).replace('{name}', encodeURIComponent(name));
// pinned hash: one string, or {file name: hash} for an image that comes whole or in parts
const pinnedHash = (spec, name) => (spec.sha256 && typeof spec.sha256 === 'object' ? spec.sha256[name] : spec.sha256) || null;
const parseSums = (text) => new Map(text.split('\n').map((l) => l.trim().split(/\s+\*?/)).filter((p) => p.length >= 2)
  .map(([hash, name]) => [name.split('/').pop(), hash.toLowerCase()]));

async function opfsDir() {
  const root = await navigator.storage.getDirectory();
  return root.getDirectoryHandle('installer', { create: true });
}
// cache index: { <sha256>: { name, device, kind: 'release' | 'stock', tag } }. Files are stored by hash, so a file
// that did not change between builds is never downloaded twice. Stock files (pinned hashes) are kept until the
// user removes them; a device's release files are dropped only once a newer release replaces them.
async function readIndex(dir) {
  try { return JSON.parse(await (await (await dir.getFileHandle('index.json')).getFile()).text()); } catch { return {}; }
}
async function writeIndex(dir, idx) {
  const w = await (await dir.getFileHandle('index.json', { create: true })).createWritable(); await w.write(JSON.stringify(idx)); await w.close();
}
async function cachedFile(dir, hash, name) {
  try { await dir.getFileHandle(`${hash}.ok`); return new File([await (await dir.getFileHandle(hash)).getFile()], name); } catch { return null; }
}
async function dropHash(dir, hash) {
  for (const n of [hash, `${hash}.ok`]) await dir.removeEntry(n).catch(() => {});
}

// download one asset into OPFS while hashing it; resumes a partial download; a verified copy is reused
async function fetchToOpfs(url, name, hash, onProgress, meta = {}) {
  const dir = await opfsDir();
  const hit = await cachedFile(dir, hash, name);
  if (hit) { onProgress(1); log(`${name}: already in this browser (cached)`, 'dim'); return hit; }
  const fh = await dir.getFileHandle(hash, { create: true });
  let have = (await fh.getFile()).size;
  const hasher = await createSHA256(); hasher.init();
  if (have) { const r = (await fh.getFile()).stream().getReader(); for (;;) { const { value, done } = await r.read(); if (done) break; hasher.update(value); } }
  const res = await fetch(url, { headers: have ? { Range: `bytes=${have}-` } : {} });
  if (res.status === 416) { await dropHash(dir, hash); throw new Error(`${name}: the saved part was not usable and is removed. Press "Download and check" again.`); }
  if (!res.ok) throw new Error(`${name}: download failed (HTTP ${res.status})`);
  const w = await fh.createWritable({ keepExistingData: have > 0 && res.status === 206 });
  if (have && res.status !== 206) { have = 0; hasher.init(); }
  const total = have + Number(res.headers.get('Content-Length') || 0);
  const reader = res.body.getReader(); let done = have; let buf = []; let bufLen = 0; let broken = null;
  const flush = async () => { if (!bufLen) return; const b = new Uint8Array(bufLen); let o = 0; for (const c of buf) { b.set(c, o); o += c.length; } await w.write(b); buf = []; bufLen = 0; };
  try {
    await w.seek(have);
    for (;;) {
      let r; try { r = await reader.read(); } catch (e) { broken = e; break; }
      if (r.done) break;
      const { value } = r;
      hasher.update(value); buf.push(value); bufLen += value.length; done += value.length;
      if (bufLen >= 8 << 20) await flush();
      if (total) onProgress(done / total);
    }
    await flush(); await w.close(); // after a broken connection too: only a closed file keeps its data, and the next try resumes from it
  } catch (e) {
    reader.cancel().catch(() => {}); await w.abort().catch(() => {});
    if (e.name === 'QuotaExceededError') throw new Error(`the browser has no storage left for ${name}. Use a normal window (not InPrivate, Incognito or Guest) and keep at least 8 GB free on the drive with the browser's data (usually C: on Windows), then press "Download and check" again.`);
    throw e;
  }
  if (broken) throw new Error(`${name}: the connection broke${total ? ` at ${Math.floor(done / total * 100)} %` : ''} (${broken.message}). Press "Download and check" again: it continues from there.`);
  const got = hasher.digest('hex');
  if (got !== hash) { await dir.removeEntry(hash).catch(() => {}); throw new Error(`${name}: SHA-256 mismatch after download (got ${got})`); }
  await dir.getFileHandle(`${hash}.ok`, { create: true });
  const idx = await readIndex(dir); idx[hash] = { name, ...meta }; await writeIndex(dir, idx);
  return new File([await (await dir.getFileHandle(hash)).getFile()], name);
}

// drop this device's cached release files that the current release no longer lists (a newer build replaced them)
async function pruneOldBuilds(device, keep) {
  const dir = await opfsDir(); const idx = await readIndex(dir); let n = 0;
  for (const [hash, e] of Object.entries(idx)) {
    if (e.kind === 'release' && e.device === device && !keep.has(hash)) { await dropHash(dir, hash); delete idx[hash]; n++; }
  }
  if (n) { await writeIndex(dir, idx); log(`Removed ${n} cached file(s) of an older build.`, 'dim'); }
}

// mark files that are already cached for the current release, without downloading anything big
async function checkCache(ids) {
  if (!('storage' in navigator)) return;
  for (const [key, src] of Object.entries(state.cfg.sources)) {
    if (!src.download || !tagOf(src)) continue;
    try {
      const res = await fetch(srcUrl(src, 'SHA256SUMS')); if (!res.ok) continue;
      const text = await res.text(); const sums = parseSums(text); const dir = await opfsDir();
      if (key === 'release') await pruneOldBuilds(state.cfg.codename, new Set(sums.values()));
      for (const id of ids) {
        const spec = state.cfg.files[id];
        if (spec.from !== key || state.verified.get(id) === true) continue;
        if (spec.checksums) { state.files.set(id, new File([text], 'SHA256SUMS')); state.verified.set(id, true); continue; }
        const rx = new RegExp(matchOf(spec));
        const names = [...sums.keys()].filter((n) => rx.test(n)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
        if (!names.length) continue;
        const got = []; for (const n of names) { const f = await cachedFile(dir, sums.get(n), n); if (!f) break; got.push(f); }
        if (got.length === names.length && (spec.multi || got.length === 1)) { state.files.set(id, spec.multi ? got : got[0]); state.verified.set(id, true); }
      }
    } catch { /* offline or no storage: the Download button still works */ }
  }
  renderFiles();
}

async function autoDownload(ids, key = 'release') {
  const src = state.cfg.sources[key]; const tag = tagOf(src);
  const url = (name) => srcUrl(src, name);
  state.downloading = true; updateStart();
  try {
    try { await navigator.storage.persist?.(); } catch {}
    log(`Release ${tag}: reading SHA256SUMS`);
    const res = await fetch(url('SHA256SUMS'));
    if (!res.ok) throw new Error(`SHA256SUMS: HTTP ${res.status}`);
    const text = await res.text(); const sums = parseSums(text);
    if (key === 'release') await pruneOldBuilds(state.cfg.codename, new Set(sums.values()));
    for (const id of ids) {
      const spec = state.cfg.files[id];
      if (spec.checksums) { state.files.set(id, new File([text], 'SHA256SUMS')); state.verified.set(id, true); continue; }
      if (state.verified.get(id) === true) continue;
      const rx = new RegExp(matchOf(spec));
      const names = [...sums.keys()].filter((n) => rx.test(n)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
      if (!names.length) throw new Error(`The release has no file for ${spec.label}.`);
      if (!spec.multi && names.length > 1) throw new Error(`The release has several files for ${spec.label}: ${names.join(', ')}`);
      for (const name of names) { const pin = pinnedHash(spec, name); if (pin && pin !== sums.get(name)) throw new Error(`${name}: the release's SHA256SUMS does not match the hash pinned in this installer`); }
      const got = [];
      for (const name of names) {
        log(`Downloading ${name}`);
        got.push(await fetchToOpfs(url(name), name, sums.get(name), (p) => { state.verified.set(id, `downloading ${Math.floor(p * 100)} %`); progress(`Downloading ${name}`, p); if (Math.random() < 0.02) renderFiles(); },
          { device: state.cfg.codename, kind: key === 'release' ? 'release' : 'stock', tag }));
        log(`${name}: SHA-256 OK`, 'ok');
      }
      progress('', null);
      state.files.set(id, spec.multi ? got : got[0]); state.verified.set(id, true); renderFiles();
    }
    log('All files downloaded and verified.', 'ok');
  } catch (e) { log(`Download stopped: ${e.message}`, 'bad'); progress('', null); }
  finally { state.downloading = false; renderFiles(); }
}

// remove one kind of cached file: 'release' (LineageOS builds) or 'stock' (the stock firmware)
async function clearDownloads(kind) {
  try {
    const dir = await opfsDir(); const idx = await readIndex(dir); let n = 0;
    for (const [hash, e] of Object.entries(idx)) {
      if ((e.kind === 'stock') !== (kind === 'stock')) continue;
      await dropHash(dir, hash); delete idx[hash]; n++;
    }
    await writeIndex(dir, idx);
    for (const [id, sp] of Object.entries(state.cfg.files)) if ((sp.from === 'release') !== (kind === 'stock')) { state.files.delete(id); state.verified.delete(id); }
    log(`Removed ${n} cached file(s).`, 'ok'); renderFiles();
  } catch (e) { log(`Nothing to remove (${e.message})`, 'dim'); }
}

// stock firmware picked by the user once: pinned hash verified, then kept in this browser for every later run
function filesReady() { return neededFiles().every((id) => state.verified.get(id) === true); }
function updateStart() { const b = $('#inst-start'); if (b) b.disabled = state.running || state.downloading || !(state.fb?.isConnected || state.adb) || !filesReady(); }

// ---------- USB ----------
const FASTBOOT_IF = { classCode: 0xff, subclassCode: 0x42, protocolCode: 0x03 };
const ADB_IF = { classCode: 0xff, subclassCode: 0x42, protocolCode: 0x01 };
const hasIf = (dev, f) => dev.configurations.some((c) => c.interfaces.some((i) => i.alternates.some((a) =>
  a.interfaceClass === f.classCode && a.interfaceSubclass === f.subclassCode && a.interfaceProtocol === f.protocolCode)));
const setConnected = (t) => { const b = $('#inst-connect'); if (b) b.textContent = t; };

// one chooser for both: a phone in fastboot goes to the fastboot library, a phone in Android to adb
async function connect() {
  try {
    const dev = await navigator.usb.requestDevice({ filters: [FASTBOOT_IF, ADB_IF] });
    if (hasIf(dev, FASTBOOT_IF)) await useFastboot(dev); else await useAdb(dev);
  } catch (e) { if (e.name !== 'NotFoundError') log(`Could not connect: ${e.message}`, 'bad'); }
  updateStart();
}

async function useFastboot(dev) {
  state.fb = state.fb || new FastbootDevice();
  // the library always opens its own chooser; hand it the device that was already picked
  navigator.usb.requestDevice = async () => dev;
  try { await state.fb.connect(); } finally { delete navigator.usb.requestDevice; }
  const product = await state.fb.getVariable('product');
  log(`Connected in fastboot: ${product || 'unknown'} (serial ${dev.serialNumber || '?'})`, 'ok');
  setConnected(`Connected (fastboot): ${product || 'device'}`);
}

let adbCredentials = null;
async function useAdb(dev) {
  const d = (await AdbDaemonWebUsbDeviceManager.BROWSER.getDevices({ filters: [ADB_IF] })).find((x) => x.raw === dev || x.serial === dev.serialNumber);
  if (!d) throw new Error('the phone has no adb interface (turn on USB debugging)');
  let connection;
  try { connection = await d.connect(); } catch (e) {
    throw new Error(/busy|claim|access/i.test(e.message) ? 'another program is using the phone. Close Android Studio, or stop adb (adb kill-server), then connect again.' : e.message);
  }
  prompt('On the phone: tap Allow on "Allow USB debugging?" (tick "Always allow from this computer").', null, 'phone');
  adbCredentials ||= new AdbWebCredentialStore('AOSP web installer');
  const transport = await AdbDaemonTransport.authenticate({ serial: d.serial, connection, credentialStore: adbCredentials });
  $('#inst-prompt').replaceChildren();
  const a = new Adb(transport);
  state.adb = { getProp: (k) => a.getProp(k), shell: (c) => a.subprocess.noneProtocol.spawnWaitText(c), reboot: (m) => a.power.reboot(m), close: () => a.close() };
  const model = await a.getProp('ro.product.model'); const build = await a.getProp('ro.build.display.id');
  log(`Connected in Android: ${model} (${build})`, 'ok');
  setConnected(`Connected (Android): ${model}`);
}

// after an adb reboot to the bootloader: a fastboot device this site may already use is picked up by itself;
// the first time, the browser needs one click to allow it
async function pollFastboot() {
  if (state.fb?.isConnected) return;
  const dev = (await navigator.usb.getDevices()).find((d) => hasIf(d, FASTBOOT_IF));
  if (dev) await useFastboot(dev).catch(() => {});
}
function toFastboot(text) {
  try { state.adb?.close(); } catch {}
  state.adb = null;
  return new Promise((resolve) => {
    let done = false;
    const finish = () => { if (!done) { done = true; clearInterval(timer); updateStart(); resolve(); } };
    const timer = setInterval(async () => { await pollFastboot(); if (state.fb?.isConnected) finish(); }, 1500);
    const ask = () => prompt(text, 'Select the phone (fastboot)', 'phone').then(async () => {
      try { await useFastboot(await navigator.usb.requestDevice({ filters: [FASTBOOT_IF] })); finish(); }
      catch (e) { if (!done) { if (e.name !== 'NotFoundError') log(e.message, 'bad'); ask(); } }
    });
    ask();
  });
}

function prompt(text, button, cls = '') {
  const box = $('#inst-prompt');
  return new Promise((resolve) => {
    box.replaceChildren(h('div', { class: `inst-alert ${cls}` }, h('p', {}, text),
      button ? h('button', { class: 'btn btn-accent btn-sm', type: 'button', onclick: () => { box.replaceChildren(); resolve(); } }, button) : null));
    if (!button) resolve();
  });
}

function progress(label, frac) {
  const p = $('#inst-progress'); p.hidden = frac === null;
  if (frac !== null) { p.setAttribute('aria-valuenow', String(Math.round(frac * 100))); $('.bar', p).style.width = `${Math.round(frac * 100)}%`; $('.label', p).textContent = `${label} · ${Math.round(frac * 100)} %`; }
}

// ---------- run a flow ----------
async function run() {
  const flow = state.cfg.flows[state.flow];
  if (!filesReady()) return log('Check the files first.', 'bad');
  state.running = true; updateStart();
  let wake = null; try { wake = await navigator.wakeLock?.request('screen'); } catch {}
  log(`Starting: ${flow.title}`, 'ok');
  // the runner keeps this object for the whole run: when the phone starts in Android there is none yet
  state.fb ||= new FastbootDevice();
  try {
    await runFlow({ fb: state.fb, cfg: state.cfg, flow, files: state.files, opts: state.opts, log,
      progress: (label, frac) => progress(label, frac),
      ask: (text, button, cls) => prompt(text, button, cls),
      clearAsk: () => $('#inst-prompt').replaceChildren(),
      adb: state.adb, toFastboot, pollFastboot,
      reconnect: async () => { if (!state.fb?.isConnected) await connect(); } });
  } catch (e) {
    log(`STOPPED: ${e.message}${e.bootloaderMessage ? ` (${e.bootloaderMessage})` : ''}`, 'bad');
    prompt(`Stopped: ${e.message}. Nothing after this step was done. Do not reboot into the system if a flash step failed: fix the problem and run again.`, null, 'bad');
  } finally {
    progress('', null); state.running = false; updateStart(); try { await wake?.release(); } catch {}
  }
}

// ---------- boot ----------
const issues = supportIssues();
root.replaceChildren(
  issues.length ? h('div', { class: 'inst-alert bad' }, issues.map((t) => h('p', {}, t))) : '',
  h('div', { class: 'inst-card' }, h('h2', {}, 'Your phone'),
    h('div', { class: 'filters', role: 'group', 'aria-label': 'Choose your phone' }, devices.map((d) => h('button', { class: 'chip-btn', type: 'button', 'aria-pressed': 'false',
      onclick: (e) => { root.querySelectorAll('.inst-dev').forEach((b) => b.setAttribute('aria-pressed', 'false')); e.target.setAttribute('aria-pressed', 'true'); loadDevice(d.codename); }, }, d.name)).map((b) => { b.classList.add('inst-dev'); return b; }))),
  h('div', { class: 'inst-card' }, h('h2', {}, 'What to do'), h('div', { class: 'filters', id: 'inst-flows', role: 'group', 'aria-label': 'What to do' })),
  h('div', { id: 'inst-flow' }),
  h('details', { class: 'inst-card', open: true }, h('summary', {}, 'Log'), logBox,
    h('button', { class: 'btn btn-ghost btn-sm', type: 'button', onclick: () => navigator.clipboard.writeText(logBox.textContent) }, 'Copy log')),
);
if (devices.length === 1) root.querySelector('.inst-dev').click();
