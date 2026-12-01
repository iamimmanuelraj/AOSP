// GET /<tag>/<file>  ->  github.com/iamimmanuelraj/AOSP/releases/download/<tag>/<file>, streamed with CORS.
// Only this repo's release assets, only GET/HEAD/OPTIONS, Range passed through (resumable downloads).
const REPO = 'iamimmanuelraj/AOSP';
const ORIGINS = ['https://aosp.immanuelraj.dev'];
const NAME = /^[A-Za-z0-9._+-]{1,200}$/;

function cors(req) {
  const o = req.headers.get('Origin');
  const h = new Headers({ 'Vary': 'Origin' });
  if (o && ORIGINS.includes(o)) {
    h.set('Access-Control-Allow-Origin', o);
    h.set('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    h.set('Access-Control-Allow-Headers', 'Range');
    h.set('Access-Control-Expose-Headers', 'Content-Length, Content-Range, Accept-Ranges, ETag');
    h.set('Access-Control-Max-Age', '86400');
  }
  return h;
}

export default {
  async fetch(req) {
    const h = cors(req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('method not allowed\n', { status: 405, headers: h });
    const parts = new URL(req.url).pathname.split('/').filter(Boolean).map(decodeURIComponent);
    if (parts.length !== 2 || !parts.every((p) => NAME.test(p) && p !== '.' && p !== '..')) {
      return new Response('usage: /<release tag>/<file name>\n', { status: 404, headers: h });
    }
    const [tag, file] = parts;
    const up = await fetch(`https://github.com/${REPO}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(file)}`, {
      method: req.method,
      headers: req.headers.get('Range') ? { Range: req.headers.get('Range') } : {},
      redirect: 'follow',
    });
    if (!up.ok) {
      up.body?.cancel();
      return new Response(up.status === 404 ? 'not found\n' : `upstream error ${up.status}\n`, { status: up.status === 404 ? 404 : 502, headers: h });
    }
    for (const k of ['Content-Length', 'Content-Range', 'Accept-Ranges', 'ETag', 'Last-Modified']) {
      const v = up.headers.get(k); if (v) h.set(k, v);
    }
    h.set('Content-Type', 'application/octet-stream');
    h.set('Cache-Control', 'no-store');
    // pass the body straight through: no buffering, almost no CPU
    return new Response(up.body, { status: up.status, headers: h });
  },
};
