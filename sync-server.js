/* 心事花园 · 本地自动同步服务（零依赖，只用 Node 自带模块）
 * 双击「启动心事花园.bat」即可运行。
 * 作用：把网站记录自动写到 D:\人工智能基础与应用\心事花园-记录.json
 *      以及一份人类可读的 心事花园-记录.txt；下次打开网站时自动读回。
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;                    // ...\人工智能基础与应用\心事花园
const TARGET = path.dirname(ROOT);         // ...\人工智能基础与应用
const DATA = path.join(TARGET, '心事花园-记录.json');
const TEXT = path.join(TARGET, '心事花园-记录.txt');
const SNAPDIR = path.join(TARGET, '心事花园-记录备份');   // 每天一份快照，多一层保险
const PORT = 8787;
const MOODS = ['sunny', 'cloudy', 'rain', 'storm'];
const MOOD_LABEL = { sunny: '☀️ 晴', cloudy: '☁️ 多云', rain: '🌧️ 小雨', storm: '⛈️ 雷阵雨' };
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml',
  /* 心情曲库：浏览器 <audio> 需要正确的 MIME */
  '.ogg': 'audio/ogg', '.oga': 'audio/ogg', '.flac': 'audio/flac',
  '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.opus': 'audio/ogg'
};

function empty() {
  return { app: 'xinhua-garden', version: 2, updatedAt: new Date().toISOString(),
    entries: [], mood: 'sunny', lastVisit: '' };
}
function read() {
  try {
    const d = JSON.parse(fs.readFileSync(DATA, 'utf8'));
    if (d && Array.isArray(d.entries)) return d;
  } catch (e) { }
  return empty();
}
function keyOf(e) { return e.id || 'd-' + e.date; }
function clean(e) {
  if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e.date) || typeof e.text !== 'string') return null;
  return { id: typeof e.id === 'string' && e.id ? e.id : 'd-' + e.date,
    date: e.date, text: e.text.slice(0, 140),
    mood: MOODS.includes(e.mood) ? e.mood : 'sunny', createdAt: Number(e.createdAt) || Date.now() };
}
/* 按记录 id 合并（同一天可有多条不同心情），同一条保留较新的，永不丢记录 */
function merge(cur, incoming) {
  const map = new Map(cur.entries.map((e) => { const c = clean(e) || e; return [keyOf(c), c]; }));
  (incoming.entries || []).forEach((e) => {
    const c = clean(e); if (!c) return;
    const old = map.get(c.id);
    if (!old || c.createdAt >= (old.createdAt || 0)) map.set(c.id, c);
  });
  return {
    app: 'xinhua-garden', version: 2, updatedAt: new Date().toISOString(),
    entries: [...map.values()].sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt),
    mood: MOODS.includes(incoming.mood) ? incoming.mood : (cur.mood || 'sunny'),
    lastVisit: incoming.lastVisit && incoming.lastVisit > (cur.lastVisit || '') ? incoming.lastVisit : (cur.lastVisit || '')
  };
}
function textOf(d) {
  const lines = [
    '心事花园 · 记录（自动保存）',
    '最后更新：' + new Date(d.updatedAt).toLocaleString('zh-CN'),
    '记录条数：' + d.entries.length + ' 条　｜　当前心情：' + (MOOD_LABEL[d.mood] || d.mood),
    '', '────────────────────────────────'
  ];
  let lastDate = '';
  d.entries.forEach((e) => {
    const time = new Date(e.createdAt || Date.now()).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    lines.push(e.date + (e.date === lastDate ? ' · ' + time : '') + ' · ' + (MOOD_LABEL[e.mood] || e.mood));
    lastDate = e.date;
    lines.push('「' + e.text + '」'); lines.push('');
  });
  lines.push('────────────────────────────────');
  lines.push('本文件由「心事花园」自动保存，请勿手动修改。');
  lines.push('恢复方法：打开网站 → 页脚「导入备份」→ 选择同目录的「心事花园-记录.json」。');
  return lines.join('\r\n');
}
function write(d) {
  fs.writeFileSync(DATA, JSON.stringify(d, null, 2), 'utf8');
  fs.writeFileSync(TEXT, '\ufeff' + textOf(d), 'utf8');   // BOM 让记事本正确显示中文
}
/* 每次成功保存后再留一份当日快照：主文件万一被误删/误改，还能从这里恢复 */
function snapshot(d) {
  try {
    if (!fs.existsSync(SNAPDIR)) fs.mkdirSync(SNAPDIR, { recursive: true });
    const localDay = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const p = path.join(SNAPDIR, '记录-' + localDay + '.json');
    const body = JSON.stringify(d, null, 2);
    if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== body) fs.writeFileSync(p, body, 'utf8');
  } catch (e) { console.error('写每日快照失败：' + e.message); }
}
if (!fs.existsSync(DATA)) write(empty());
else { try { write(read()); } catch (e) { console.error('初始化文本失败', e.message); } }

function send(res, code, body, type) {
  res.writeHead(code, {
    'Content-Type': type || 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(body);
}
const server = http.createServer((req, res) => {
  let u;
  try { u = new URL(req.url, 'http://127.0.0.1'); } catch (e) { return send(res, 400, '{}'); }
  if (u.pathname === '/api/records') {
    if (req.method === 'OPTIONS') return send(res, 204, '');
    if (req.method === 'GET') return send(res, 200, JSON.stringify(read()));
    if (req.method === 'POST') {
      let raw = '';
      req.on('data', (c) => { raw += c; if (raw.length > 2e6) req.destroy(); });
      req.on('end', () => {
        try {
          const d = merge(read(), JSON.parse(raw));
          write(d); snapshot(d);
          console.log('[' + new Date().toLocaleTimeString('zh-CN') + '] 已保存 ' + d.entries.length + ' 条记录 → ' + DATA);
          send(res, 200, JSON.stringify(d));
        } catch (e) { send(res, 400, JSON.stringify({ error: e.message })); }
      });
      return;
    }
    return send(res, 405, '{}');
  }
  // 静态托管网站文件（仅本目录，防目录穿越）
  const rel = u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname).replace(/^\/+/, '');
  const file = path.resolve(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    return send(res, 404, '找不到：' + rel, 'text/plain; charset=utf-8');
  }
  const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
  const size = fs.statSync(file).size;
  const head = { 'Content-Type': type, 'Cache-Control': 'no-cache',
    'Access-Control-Allow-Origin': '*', 'Accept-Ranges': 'bytes' };
  /* 音频播放器会用 Range 请求做缓冲 / 循环，支持 206 分段 */
  const range = req.headers.range;
  if (range && /^bytes=\d*-\d*$/.test(range)) {
    const parts = range.replace('bytes=', '').split('-');
    let start = parts[0] ? parseInt(parts[0], 10) : 0;
    let end = parts[1] ? parseInt(parts[1], 10) : size - 1;
    if (isNaN(start) || start >= size) {
      res.writeHead(416, { ...head, 'Content-Range': 'bytes */' + size }); return res.end();
    }
    end = Math.min(isNaN(end) ? size - 1 : end, size - 1);
    res.writeHead(206, { ...head, 'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': end - start + 1 });
    fs.createReadStream(file, { start, end }).pipe(res);
  } else {
    res.writeHead(200, { ...head, 'Content-Length': size });
    fs.createReadStream(file).pipe(res);
  }
});
server.listen(PORT, '127.0.0.1', () => {
  console.log('心事花园同步服务已启动：http://127.0.0.1:' + PORT + '/');
  console.log('记录自动保存到：' + DATA);
  console.log('这个窗口保持开着即可，关闭后网站仍可用（只是不再同步到 D 盘）。');
});
server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.error('端口 ' + PORT + ' 已被占用，服务已经在运行，直接打开 http://127.0.0.1:' + PORT + '/ 即可。');
    process.exit(0);   // 开机自启重复触发时不要留下多余进程
  } else console.error(e.message);
});
