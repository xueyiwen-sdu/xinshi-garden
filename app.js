/* 心事花园 · 纯前端 / localStorage / 程序生成的花 */
(function () {
  'use strict';

  const KEY = 'xinhua-garden-v1';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const MOODS = {
    sunny: {
      label: '晴', icon: '☀️', wx: 'wx-sunny', caption: '今天适合晒太阳',
      color: '#e9b96a',
      palette: [['#f2a0b5', '#fbd0d8'], ['#f4b184', '#fbd9b6'], ['#ec9689', '#f8c7b5'], ['#e7bf6c', '#f6e2a6'], ['#df8fab', '#f3bfd0']],
      center: '#f6df95', centerDot: '#c99b4c', stem: '#7fa87b'
    },
    cloudy: {
      label: '多云', icon: '☁️', wx: 'wx-cloudy', caption: '云慢慢走，你也慢慢来',
      color: '#a99bc9',
      palette: [['#ae9fd4', '#d8cfeb'], ['#9db4d3', '#cbdcec'], ['#c3a2c2', '#e4cddd'], ['#9cb8b0', '#cbdcd3'], ['#b3a6c6', '#dcd3e5']],
      center: '#f0e3c0', centerDot: '#a79572', stem: '#83a287'
    },
    rain: {
      label: '小雨', icon: '🌧️', wx: 'wx-rain', caption: '小雨里，花会低头躲一躲',
      color: '#86a9d0',
      palette: [['#8ba8d3', '#c1d3ec'], ['#9f9bcf', '#cec9e9'], ['#7fb2bd', '#b9dadd'], ['#ad96cc', '#d5c4e8'], ['#8aa9c0', '#c3d7e2']],
      center: '#e8dfae', centerDot: '#8f9266', stem: '#6f9b8d'
    },
    storm: {
      label: '雷阵雨', icon: '⛈️', wx: 'wx-storm', caption: '雷声会过去，花还在这里',
      color: '#8577b8',
      palette: [['#8774b7', '#bca9d9'], ['#6d78af', '#a5ade0'], ['#9a6f9c', '#cba7c6'], ['#6d8fa6', '#a6c2cd'], ['#7b6ba8', '#b4a3d4']],
      center: '#e3cfa0', centerDot: '#8b7350', stem: '#6b8f80'
    }
  };
  const MOOD_KEYS = Object.keys(MOODS);
  const TONES = { sunny: '暖粉', cloudy: '雾紫', rain: '水蓝', storm: '靛紫' };
  const SHAPES = [
    { max: 8, name: '五瓣小雏菊', petals: 5, len: 31, wid: 25, layers: 1 },
    { max: 20, name: '八瓣尖瓣花', petals: 8, len: 36, wid: 20, layers: 1 },
    { max: 40, name: '十二瓣双层花', petals: 12, len: 34, wid: 16, layers: 2 },
    { max: Infinity, name: '十六瓣重瓣花', petals: 16, len: 32, wid: 14, layers: 2 }
  ];

  const COMFORTS = [
    '今天没做到也没关系。你已经在很难的一天里，把自己带到了这里，这件事本身就值得被记一笔。',
    '你不需要立刻变好。花也不是一夜开的，它只是每天多晒到一点太阳。',
    '如果现在只想发呆，那就发呆吧。花园不会催你，它替你把位置留着。',
    '难过的时候不用讲道理给自己听。先喝口热的，剩下的交给时间。',
    '你今天已经很努力了，努力到连自己都忘了夸一句。那我替你说：做得好。',
    '别把「休息」也算成浪费。土地也有休耕的季节，那是为了下一次认真开花。',
    '有些日子只是阴天，不是坏事的前兆。阴天也会过去，云走得很慢，但一直在走。',
    '你不必让所有人满意。有一朵花只为你自己开，就够了。',
    '允许自己今天只完成一件很小的事，比如把杯子洗干净，比如抬头看了眼天。',
    '你没有被落下。别人的日历和你的日历，本来就不必翻到同一页。',
    '照顾好自己永远不晚。哪怕隔了很久才回来，花园里也没有一朵花怪你。',
    '心里下雷阵雨的时候，先找个屋檐。等雨小一点，我们再去看看花。',
    '你值得被认真对待，包括被你自己。今天请对自己客气一点。',
    '难受就难受吧，不用给它找一个体面的理由。情绪不需要请假条。',
    '写不出开心的事也没关系。今天来过，本身就是一个值得开心的瞬间。',
    '慢慢来。你不是待办清单，是一座需要晴雨和时间的花园。'
  ];

  const DEMO_TEXTS = [
    '楼下那只橘猫终于让我摸了摸下巴', '奶茶三分糖刚刚好', '下班时天还亮着，风也是暖的',
    '把攒了三天的碗一次洗掉了', '妈妈发来一张她养的月季，开得特别好',
    '地铁上有人给我让了座', '今天开会没被点名，偷偷松了口气',
    '路过花店，老板送了我一支快谢的小雏菊', '午睡醒来看见阳光刚好落在被子上',
    '和朋友聊了很久没聊的天', '自己煮的面意外地好吃', '走了一条从没走过的小路回家',
    '把一直拖着的那封邮件发出去了', '傍晚的云是粉色的，我停下来看了两分钟'
  ];

  const PROMPTS = [
    '今天有什么，让你不自觉地慢下来了？',
    '最近一次觉得「还好我来了」，是在什么时候？',
    '今天有谁说了一句让你松一口气的话？',
    '如果给今天配一种天气，会是什么？为什么？',
    '有什么很小的东西，今天让你多看了一眼？',
    '今天身体哪个部位最舒服？在心里谢谢它一下。',
    '有没有一件事本想拖到明天，结果今天做掉了？',
    '最近吃到最好吃的一口，是什么？',
    '今天有没有一个瞬间，觉得自己被好好对待了？',
    '如果给三年后的自己寄一张明信片，会写哪一句？',
    '今天最安静的一分钟，是在哪里度过的？',
    '有哪件小事想记下来，却一直没找到地方写？'
  ];

  /* ── 工具 ── */
  function dateKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseKey(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
  function today() { return dateKey(new Date()); }
  function diffDays(a, b) { return Math.round((parseKey(a) - parseKey(b)) / 86400000); }
  function shiftDay(key, n) { const d = parseKey(key); d.setDate(d.getDate() + n); return dateKey(d); }
  function niceDate(key) { const d = parseKey(key); return (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
  function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let a = seed >>> 0;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ── 数据 ──
   * 老版本按 date 一天一条；现在每条记录有唯一 id，同一天可以记录好几种心情。
   * 老数据迁成 id = 'd-' + date，跨设备合并时不会重复。
   */
  function normEntry(e) {
    if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e.date) || typeof e.text !== 'string') return null;
    return {
      id: typeof e.id === 'string' && e.id ? e.id : 'd-' + e.date,
      date: e.date, text: e.text.slice(0, 140),
      mood: MOOD_KEYS.includes(e.mood) ? e.mood : 'sunny',
      createdAt: Number(e.createdAt) || Date.now()
    };
  }
  function eid(e) { return e.id || 'd-' + e.date; }
  function newId() { return 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function mergeEntries(base, incoming) {
    const map = new Map(base.map((e) => [eid(e), e]));
    let changed = false;
    (incoming || []).forEach((raw) => {
      const e = normEntry(raw); if (!e) return;
      const old = map.get(eid(e));
      if (!old || e.createdAt >= (old.createdAt || 0)) { map.set(eid(e), e); changed = true; }
    });
    return { list: [...map.values()].sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt), changed };
  }
  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      return {
        entries: Array.isArray(raw.entries) ? raw.entries.map(normEntry).filter(Boolean) : [],
        lastVisit: raw.lastVisit || today(),
        previewWither: !!raw.previewWither,
        mood: MOOD_KEYS.includes(raw.mood) ? raw.mood : 'sunny'
      };
    } catch (e) { return { entries: [], lastVisit: today(), previewWither: false, mood: 'sunny' }; }
  }
  let state = load();

  /* ── 自动同步到 D 盘 ──
   * 优先连本机同步服务（双击「启动心事花园.bat」后常驻，完全无需授权）；
   * 没有服务时可用 File System Access 授权一个文件夹，句柄存 IndexedDB 长期复用；
   * 两者都不可用时仍退回 localStorage，不影响使用。
   * 启动会把远端记录按日期合并进来，实现「下次点开就有前几天的记录」。
   */
  const AutoSync = (() => {
    const API = 'http://127.0.0.1:8787/api/records';
    const FILE = '心事花园-记录.json';
    /* GitHub Pages 等线上部署没有本地同步服务：安静退回浏览器存储，
     * 不探测 127.0.0.1（https 页面也会被浏览器拦成混合内容），也不弹离线警告。 */
    const LOCAL_MODE = location.protocol === 'file:' ||
      ['localhost', '127.0.0.1', '::1'].includes(location.hostname);
    let backend = 'local', dirHandle = null, pushTimer = null, busy = false;
    let retryTimer = null, probing = false, retryHooks = false;

    const payload = () => ({ app: 'xinhua-garden', version: 1, updatedAt: new Date().toISOString(),
      entries: state.entries, mood: state.mood, lastVisit: state.lastVisit });

    function setWarn(on) {
      const bar = $('#syncWarn'); if (!bar) return;
      bar.classList.toggle('hidden', !on);
      document.body.classList.toggle('sync-offline', !!on);
    }
    function status() {
      const chip = $('#saveChip'); if (!chip) return;
      const n = state.entries.length;
      const m = {
        server: ['已自动保存到 D 盘 · ' + n + ' 条', '记录实时写入 D:\\人工智能基础与应用\\心事花园-记录.json，下次打开自动读回'],
        folder: ['已连接文件夹 · ' + n + ' 条', '已授权自动保存到你选的文件夹，每次写记录都会自动更新'],
        local:  LOCAL_MODE
          ? ['⚠️ 仅存浏览器 · ' + n + ' 条', '还没连上 D 盘，记录暂时只在这个浏览器里；服务一启动会自动补传']
          : ['记录保存在此浏览器 · ' + n + ' 条', '线上访问时记录保存在当前浏览器，可用页脚「导出备份 / 导入备份」迁移']
      }[backend];
      chip.innerHTML = '<i></i> ' + m[0];
      chip.title = m[1];
      chip.classList.toggle('warn', LOCAL_MODE && backend === 'local');
      setWarn(LOCAL_MODE && backend === 'local');
      const btn = $('#autoSyncBtn');
      if (btn) btn.textContent = backend === 'server' ? '立即同步' : (backend === 'folder' ? '更换文件夹' : '连接 D 盘');
    }
    /* 服务是后来才启动的（比如刚双击 bat / 开机自启刚就绪）时，
     * 每隔几秒轻探一次；连上后把浏览器里暂存的记录整包补传，服务端按 id 只增不减。 */
    async function probe(quiet) {
      if (!LOCAL_MODE || probing) return false;
      probing = true;
      try {
        const ctrl = new AbortController(), to = setTimeout(() => ctrl.abort(), 1200);
        const r = await fetch(API, { signal: ctrl.signal, cache: 'no-store' });
        clearTimeout(to);
        if (!r.ok) throw new Error('bad status');
        const d = await r.json();
        clearInterval(retryTimer); retryTimer = null;
        backend = 'server';
        const got = absorb(d);
        if (got) { save(); syncFromState(); }
        doPush();                       // 本地暂存 → D 盘补传
        status();
        if (!quiet) toast('已连上 D 盘，记录自动同步好啦');
        return true;
      } catch (e) { return false; }
      finally { probing = false; }
    }
    function beginRetry() {
      if (!LOCAL_MODE || retryTimer) return;
      retryTimer = setInterval(() => { if (!document.hidden) probe(false); }, 6000);
      if (!retryHooks) {
        retryHooks = true;
        document.addEventListener('visibilitychange', () => { if (!document.hidden && retryTimer) probe(false); });
        window.addEventListener('online', () => { if (retryTimer) probe(false); });
      }
    }
    async function retry() {
      toast('正在重新连接 D 盘…');
      if (await probe(false)) return;
      beginRetry();
      toast('还没连上，请双击 D 盘「启动心事花园.bat」；连上后会自动同步');
    }
    /* 远端 → 本地：按记录 id 合并，同一条保留较新的，永不覆盖已有记录 */
    function absorb(d) {
      if (!d || !Array.isArray(d.entries)) return false;
      const m = mergeEntries(state.entries, d.entries);
      if (d.lastVisit && d.lastVisit > state.lastVisit) { state.lastVisit = d.lastVisit; m.changed = true; }
      if (!m.changed) return false;
      state.entries = m.list;
      return true;
    }
    function push() { clearTimeout(pushTimer); pushTimer = setTimeout(doPush, 400); }
    async function doPush() {
      if (busy) return;
      busy = true;
      try {
        if (backend === 'server') {
          const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload()) });
          if (!r.ok) throw new Error('sync failed');
        } else if (backend === 'folder' && dirHandle) {
          const p = payload();
          // 和本地服务一样按 id 合并，只增不减，避免误清空丢记录
          try {
            const old = await dirHandle.getFileHandle(FILE, { create: false });
            const d = JSON.parse(await (await old.getFile()).text());
            if (d && Array.isArray(d.entries)) p.entries = mergeEntries(p.entries, d.entries).list;
          } catch (e) { /* 还没有记录文件 */ }
          const fh = await dirHandle.getFileHandle(FILE, { create: true });
          const w = await fh.createWritable();
          await w.write(JSON.stringify(p, null, 2));
          await w.close();
        }
        status();
      } catch (e) { /* 同步失败不影响使用，localStorage 已存好 */
        if (backend !== 'local') {
          backend = 'local'; status(); beginRetry();
          toast('自动保存断开了，记录暂存在浏览器里，服务恢复后会自动补传');
        }
      }
      busy = false;
    }
    function idbOpen() {
      return new Promise((res, rej) => {
        const q = indexedDB.open('xinhua-garden-fs', 1);
        q.onupgradeneeded = () => { if (!q.result.objectStoreNames.contains('kv')) q.result.createObjectStore('kv'); };
        q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
      });
    }
    async function idbGet(k) {
      const db = await idbOpen();
      return new Promise((res, rej) => { const r = db.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    }
    async function idbSet(k, v) {
      const db = await idbOpen();
      return new Promise((res, rej) => { const r = db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); r.onsuccess = () => res(); r.onerror = () => rej(r.error); });
    }
    async function pullFolder() {
      try {
        const fh = await dirHandle.getFileHandle(FILE, { create: false });
        const d = JSON.parse(await (await fh.getFile()).text());
        if (absorb(d)) save();
      } catch (e) { /* 文件夹里还没有记录文件 */ }
    }
    async function start() {
      status();
      if (await probe(true)) return;   // 服务在线：读回 + 补传，一步到位
      try {
        const h = await idbGet('dir');
        if (h && typeof h.queryPermission === 'function' && await h.queryPermission({ mode: 'readwrite' }) === 'granted') {
          dirHandle = h; backend = 'folder';
          await pullFolder(); syncFromState(); doPush(); status();
          beginRetry();                // 文件夹模式也持续找服务，优先用更稳的 D 盘通道
          return;
        }
      } catch (e) { }
      status(); beginRetry();
    }
    async function connect() {
      if (backend === 'server') { doPush(); toast('已同步到 D 盘'); return; }
      if (!window.showDirectoryPicker) { toast('当前浏览器不支持文件夹授权，请双击 D 盘「启动心事花园.bat」'); return; }
      try {
        const h = await window.showDirectoryPicker({ mode: 'readwrite', id: 'xinhua-garden' });
        dirHandle = h; backend = 'folder';
        await idbSet('dir', h);
        await pullFolder(); syncFromState(); doPush(); status();
        toast('已连接，以后每次写记录都会自动保存到这个文件夹');
      } catch (e) {
        if (e.name !== 'AbortError') toast('连接失败，可改用 D 盘「启动心事花园.bat」自动同步');
      }
    }
    return { start, push, connect, retry, status };
  })();

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      flashSaved();
      AutoSync.push();
    } catch (e) {
      toast('当前浏览器不允许本地存储，请先「导出备份」保存记录');
      const chip = $('#saveChip'); if (chip) chip.innerHTML = '<i></i> 存储不可用';
    }
  }
  function renderSaveChip() { AutoSync.status(); }
  function flashSaved() {
    const chip = $('#saveChip'); if (!chip) return;
    renderSaveChip();
    chip.classList.remove('just'); void chip.offsetWidth; chip.classList.add('just');
    setTimeout(() => chip.classList.remove('just'), 950);
  }
  function entriesOf(key) {
    return state.entries.filter((e) => e.date === key).sort((a, b) => a.createdAt - b.createdAt);
  }
  function entryOf(key) { const a = entriesOf(key); return a.length ? a[a.length - 1] : null; }
  function byId(id) { return state.entries.find((e) => eid(e) === id); }
  function sortedEntries() {
    return state.entries.slice().sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt);
  }
  function grayLevel() {
    if (state.previewWither) return .72;
    const idle = Math.max(0, diffDays(today(), state.lastVisit));
    return clamp((idle - 1) * .19, 0, .8);
  }

  /* ── 花朵参数（SVG / Canvas 共用，保证同一朵花长得一样） ── */
  function flowerSpec(entry) {
    const len = Array.from(entry.text.trim()).length;
    const shape = SHAPES.find((s) => len <= s.max);
    const seed = hash(entry.date + '|' + entry.text + '|' + entry.mood);
    const r = rng(seed);
    const mood = MOODS[entry.mood] || MOODS.sunny;
    const pair = pick(r, mood.palette);
    return {
      uid: seed.toString(36),
      shape: shape.name, petals: shape.petals, layers: shape.layers,
      len: shape.len + r() * 5, wid: shape.wid + r() * 3,
      outer: pair[0], inner: pair[1],
      center: mood.center, centerDot: mood.centerDot, stem: mood.stem,
      tilt: (r() - .5) * 13,
      stemBend: (r() - .5) * 22,
      stemH: 146 + r() * 8,
      leaves: 2 + Math.floor(r() * 2),
      dots: 5 + Math.floor(r() * 5),
      sway: (3.1 + r() * 2.4).toFixed(2),
      delay: (-r() * 4).toFixed(2),
      jitter: Array.from({ length: 12 }, () => (r() - .5))
    };
  }

  function flowerSVG(spec) {
    const J = spec.jitter;
    let petals = '';
    for (let i = 0; i < spec.petals; i++) {
      const a = (360 / spec.petals) * i + J[i % 12] * 3;
      const l = spec.len * (1 + J[(i + 3) % 12] * .1);
      const w = spec.wid * (1 + J[(i + 6) % 12] * .1);
      petals += `<ellipse cx="0" cy="${(-l / 2).toFixed(1)}" rx="${(w / 2).toFixed(1)}" ry="${(l / 2).toFixed(1)}" transform="rotate(${a.toFixed(1)})" fill="url(#pg-${spec.uid})" stroke="rgba(255,255,255,.5)" stroke-width=".8"/>`;
    }
    let inner = '';
    if (spec.layers > 1) {
      const count = Math.round(spec.petals * .75);
      for (let i = 0; i < count; i++) {
        const a = (360 / count) * i + 180 / spec.petals;
        inner += `<ellipse cx="0" cy="${(-spec.len * .36).toFixed(1)}" rx="${(spec.wid * .32).toFixed(1)}" ry="${(spec.len * .36).toFixed(1)}" transform="rotate(${a.toFixed(1)})" fill="${spec.inner}" opacity=".92"/>`;
      }
    }
    let dots = '';
    for (let i = 0; i < spec.dots; i++) {
      const a = (2 * Math.PI / spec.dots) * i, rad = 4.4;
      dots += `<circle cx="${(Math.cos(a) * rad).toFixed(1)}" cy="${(Math.sin(a) * rad).toFixed(1)}" r="1.15" fill="${spec.centerDot}" opacity=".7"/>`;
    }
    let leaves = '';
    for (let i = 0; i < spec.leaves; i++) {
      const y = 62 + i * (72 / spec.leaves), dir = i % 2 ? 1 : -1;
      leaves += `<path d="M0,${y.toFixed(0)} C ${dir * 12},${y - 10} ${dir * 26},${y - 5} ${dir * 30},${y - 18} C ${dir * 18},${y - 20} ${dir * 5},${y - 10} 0,${y}Z" fill="${spec.stem}" opacity="${(0.72 + i * .06).toFixed(2)}"/>`;
    }
    return `<svg viewBox="-70 -70 140 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><radialGradient id="pg-${spec.uid}" cx="50%" cy="82%" r="78%">
        <stop offset="0%" stop-color="${spec.inner}"/><stop offset="100%" stop-color="${spec.outer}"/>
      </radialGradient></defs>
      <g class="flower-body" style="--sway-dur:${spec.sway}s;--sway-delay:${spec.delay}s">
        <path d="M0,4 C ${spec.stemBend.toFixed(1)},50 ${(-spec.stemBend).toFixed(1)},105 0,${spec.stemH.toFixed(0)}" fill="none" stroke="${spec.stem}" stroke-width="3.6" stroke-linecap="round"/>
        ${leaves}
        <g class="bloom"><g transform="rotate(${spec.tilt.toFixed(1)})">
          ${petals}${inner}
          <circle r="9.4" fill="${spec.center}"/><circle r="9.4" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="1"/>${dots}
        </g></g>
      </g>
    </svg>`;
  }

  function drawFlower(ctx, spec, x, y, scale, angle) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle || 0); ctx.scale(scale, scale);
    const J = spec.jitter;
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(spec.stemBend, 50, -spec.stemBend, 105, 0, spec.stemH);
    ctx.strokeStyle = spec.stem; ctx.lineWidth = 3.6; ctx.lineCap = 'round'; ctx.stroke();
    for (let i = 0; i < spec.leaves; i++) {
      const ly = 62 + i * (72 / spec.leaves), dir = i % 2 ? 1 : -1;
      ctx.beginPath(); ctx.moveTo(0, ly); ctx.bezierCurveTo(dir * 12, ly - 10, dir * 26, ly - 5, dir * 30, ly - 18);
      ctx.bezierCurveTo(dir * 18, ly - 20, dir * 5, ly - 10, 0, ly);
      ctx.fillStyle = spec.stem; ctx.globalAlpha = .78; ctx.fill(); ctx.globalAlpha = 1;
    }
    ctx.rotate(spec.tilt * Math.PI / 180);
    if (spec.layers > 1) {
      const count = Math.round(spec.petals * .75);
      for (let i = 0; i < count; i++) {
        ctx.save(); ctx.rotate((2 * Math.PI / count) * i + Math.PI / spec.petals);
        ctx.beginPath(); ctx.ellipse(0, -spec.len * .36, spec.wid * .32, spec.len * .36, 0, 0, Math.PI * 2);
        ctx.fillStyle = spec.inner; ctx.fill(); ctx.restore();
      }
    }
    for (let i = 0; i < spec.petals; i++) {
      const a = (2 * Math.PI / spec.petals) * i + J[i % 12] * .05;
      const l = spec.len * (1 + J[(i + 3) % 12] * .1), w = spec.wid * (1 + J[(i + 6) % 12] * .1);
      ctx.save(); ctx.rotate(a);
      const g = ctx.createRadialGradient(0, -l * .18, 1, 0, -l * .5, l * .8);
      g.addColorStop(0, spec.inner); g.addColorStop(1, spec.outer);
      ctx.beginPath(); ctx.ellipse(0, -l / 2, w / 2, l / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = .8; ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, 9.4, 0, Math.PI * 2); ctx.fillStyle = spec.center; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = spec.centerDot; ctx.globalAlpha = .7;
    for (let i = 0; i < spec.dots; i++) {
      const a = (2 * Math.PI / spec.dots) * i;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 4.4, Math.sin(a) * 4.4, 1.15, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  /* ── 渲染：天气 / 花园 ── */
  let selectedMood = 'sunny';
  let editingId = null;          // 正在改写哪一朵花；null = 新写一朵
  let toastTimer;

  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden');
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = 'toast-pop .45s ease-out, card-in .3s ease-out';
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.add('hidden'), 2900);
  }

  function buildRain(mood) {
    const layer = $('#rainLayer');
    if (mood !== 'rain' && mood !== 'storm') { layer.innerHTML = ''; return; }
    const r = rng(20261205), n = mood === 'storm' ? 110 : 68;
    let html = '';
    for (let i = 0; i < n; i++) {
      html += `<i class="raindrop" style="left:${(r() * 100).toFixed(2)}%;--h:${(12 + r() * 20).toFixed(0)}px;--d:${(.6 + r() * .7).toFixed(2)}s;--delay:${(-r() * 2).toFixed(2)}s;opacity:${(.35 + r() * .55).toFixed(2)}"></i>`;
    }
    layer.innerHTML = html;
  }
  /* ── 闪电：视觉与雷声同步，不开音乐时也会偶尔亮一下 ── */
  let flashTimer = null, lastFlashAt = 0;
  function flashLightning() {
    const now = Date.now();
    if (now - lastFlashAt < 900 || $('#sky').className.indexOf('wx-storm') < 0) return;
    lastFlashAt = now;
    const l = $('#lightning'), b = $('#bolt');
    l.classList.remove('flash'); b.classList.remove('flash');
    b.style.setProperty('--bolt-x', (18 + Math.random() * 64).toFixed(1) + '%');
    void l.offsetWidth;
    l.classList.add('flash'); b.classList.add('flash');
    setTimeout(() => { l.classList.remove('flash'); b.classList.remove('flash'); }, 720);
  }
  function startStormFlashes() {
    clearTimeout(flashTimer);
    const loop = () => { flashLightning(); flashTimer = setTimeout(loop, 3400 + Math.random() * 2600); };
    flashTimer = setTimeout(loop, 1200);
  }
  function buildMotes() {
    const r = rng(777); let html = '';
    for (let i = 0; i < 14; i++) html += `<i class="mote" style="left:${(r() * 100).toFixed(1)}%;top:${(30 + r() * 60).toFixed(1)}%;--d:${(7 + r() * 7).toFixed(1)}s;--delay:${(-r() * 12).toFixed(1)}s"></i>`;
    $('#motes').innerHTML = html;
  }

  function setWeather(mood) {
    const m = MOODS[mood], sky = $('#sky');
    sky.className = 'sky ' + m.wx + (sky.classList.contains('reviving') ? ' reviving' : '');
    sky.style.setProperty('--gray', grayLevel().toFixed(2));
    // 心情同时驱动整站主题：背景、卡片、边框、按钮、强调色一起换
    document.body.dataset.mood = mood;
    BGM.setMood(mood);
    $('#moodIndicator').innerHTML = '<i></i> 当前色调 · ' + TONES[mood];
    $('#weatherIcon').textContent = m.icon;
    $('#weatherText').textContent = m.label + '天';
    $('#skyCaption').textContent = m.caption;
    buildRain(mood);
    clearTimeout(flashTimer);
    if (mood === 'storm') startStormFlashes();
  }

  function renderGarden() {
    const entries = sortedEntries();
    const shown = entries.slice(-22);
    const ground = $('#ground');
    ground.querySelectorAll('.flower').forEach((el) => el.remove());
    $('#gardenCount').textContent = state.entries.length + ' 朵花';
    $('#emptyGarden').classList.toggle('hidden', entries.length > 0);

    shown.forEach((entry, i) => {
      const spec = flowerSpec(entry);
      const r = rng(spec.uid.length + i * 977 + hash(entry.date));
      const back = i % 2 === 0;
      const rowTotal = Math.ceil((shown.length - (back ? 0 : 1)) / 2) || 1;
      const idx = Math.floor(i / 2);
      const step = 90 / rowTotal;
      const left = clamp(5 + (idx + .5) * step + (back ? 0 : step * .5) + (r() - .5) * 5, 2, 96);
      const scale = back ? .62 + r() * .16 : .9 + r() * .22;
      const bottom = back ? 28 + r() * 10 : 2 + r() * 7;
      const el = document.createElement('div');
      el.className = 'flower';
      el.style.cssText = `--left:${left.toFixed(2)}%;--bottom:${bottom.toFixed(1)}px;--scale:${scale.toFixed(2)};--z:${back ? 2 : 4};--sway:${spec.sway}s;--delay:${spec.delay}s`;
      el.tabIndex = 0;
      el.dataset.eid = eid(entry);
      el.dataset.date = entry.date;
      el.innerHTML = flowerSVG(spec) +
        `<div class="flower-tag"><b>${niceDate(entry.date)} · ${MOODS[entry.mood] ? MOODS[entry.mood].label : '晴'}</b>${esc(entry.text)}<br><span style="color:#a99e90">${spec.shape}</span></div>`;
      ground.appendChild(el);
    });

    const gray = grayLevel();
    $('#sky').style.setProperty('--gray', gray.toFixed(2));
    const notice = $('#witherNotice');
    const show = gray > .11 || state.previewWither;
    notice.classList.toggle('hidden', !show);
    if (show) {
      const idle = state.previewWither ? 5 : Math.max(2, diffDays(today(), state.lastVisit));
      $('#witherTitle').textContent = `花园有点想你了（离开 ${idle} 天）`;
      $('#witherDesc').textContent = '它慢慢变灰了，但一朵也没死。写一句「我回来了」，整个花园会瞬间重新亮起来。';
    }

    const todayEntry = entryOf(today());
    const activeMood = todayEntry ? todayEntry.mood : selectedMood;
    setWeather(activeMood);
    $('#gardenTip').textContent = state.entries.length
      ? '把鼠标放到花上，可以读回那天写下的小确幸。'
      : '☀️ 晴天小花会轻轻摇晃，雨天它们会低头躲一躲。';
    renderJournal();
    renderWaterCard();
    renderDiscover();
    renderBottles();
  }

  /* ── 花园拾光：今日一问 / 一周天气 / 花朵图鉴 ── */
  let promptIdx = hash(today()) % PROMPTS.length;
  function renderPrompt() { $('#promptQ').textContent = PROMPTS[promptIdx % PROMPTS.length]; }
  function streakDays() {
    const set = new Set(state.entries.map((e) => e.date));
    let n = 0, k = today();
    if (!set.has(k)) k = shiftDay(k, -1); // 今天还没写，就从昨天算起
    while (set.has(k)) { n++; k = shiftDay(k, -1); }
    return n;
  }
  function renderWeek() {
    const map = new Map();
    state.entries.forEach((e) => { if (!map.has(e.date)) map.set(e.date, []); map.get(e.date).push(e); });
    const cells = [];
    for (let i = 6; i >= 0; i--) {
      const k = shiftDay(today(), -i), list = map.get(k) || [], e = list[list.length - 1];
      cells.push(`<div class="week-day${list.length ? '' : ' empty'}${i === 0 ? ' today' : ''}" title="${list.length ? esc(list.map((x) => x.text).join(' / ')) : '这天还没有记录'}">
        <i>${e ? (MOODS[e.mood] || MOODS.sunny).icon : '·'}</i><b>${parseKey(k).getDate()}</b>${list.length > 1 ? `<small>×${list.length}</small>` : ''}</div>`);
    }
    $('#weekStrip').innerHTML = cells.join('');
    const week = state.entries.filter((e) => { const d = diffDays(today(), e.date); return d >= 0 && d < 7; });
    if (!week.length) {
      $('#weekSummary').textContent = '这一周还是空白的，不急。写下一件小确幸，这里就会亮起第一格。';
    } else {
      const counts = {}; MOOD_KEYS.forEach((k) => { counts[k] = 0; });
      week.forEach((e) => { if (counts[e.mood] !== undefined) counts[e.mood]++; });
      const top = MOOD_KEYS.slice().sort((a, b) => counts[b] - counts[a])[0];
      const days = new Set(week.map((e) => e.date)).size;
      const tail = week.length > days ? `有 ${week.length - days} 天你记录了不止一种心情，它们都算数。` : week.length >= 5 ? '几乎天天都来浇了水，很了不起。' : week.length >= 3 ? '有晴也有雨，都是你认真过过的日子。' : '来过就好，花园一直给你留着位置。';
      $('#weekSummary').textContent = `这 ${days} 天里开了 ${week.length} 朵花，${MOODS[top].label}最多。${tail}`;
    }
    const chars = state.entries.reduce((s, e) => s + Array.from(e.text).length, 0);
    $('#weekStats').innerHTML = `<span><b>${streakDays()}</b> 天连续</span><span><b>${state.entries.length}</b> 朵花</span><span><b>${chars}</b> 个字</span>`;
  }
  function renderAtlas() {
    const shapeCount = SHAPES.map(() => 0), moodCount = {};
    MOOD_KEYS.forEach((k) => { moodCount[k] = 0; });
    state.entries.forEach((e) => {
      const len = Array.from(e.text).length, si = SHAPES.findIndex((s) => len <= s.max);
      if (si >= 0) shapeCount[si]++;
      if (moodCount[e.mood] !== undefined) moodCount[e.mood]++;
    });
    const icons = ['🌼', '✿', '❀', '🌸'];
    $('#atlasShapes').innerHTML = SHAPES.map((s, i) => {
      const range = i === 0 ? '≤8 字' : (s.max === Infinity ? '>40 字' : (SHAPES[i - 1].max + 1) + '–' + s.max + ' 字');
      return `<span class="atlas-chip${shapeCount[i] ? ' got' : ''}" title="${s.name} · 写 ${range} 会长出它"><i>${icons[i]}</i>${s.name}${shapeCount[i] ? `<small>×${shapeCount[i]}</small>` : ''}</span>`;
    }).join('');
    $('#atlasColors').innerHTML = MOOD_KEYS.map((k) => {
      const m = MOODS[k];
      return `<span class="atlas-chip${moodCount[k] ? ' got' : ''}" title="${m.label} · ${m.caption}"><i style="color:${m.palette[0][0]}">●</i>${TONES[k]}色${moodCount[k] ? `<small>×${moodCount[k]}</small>` : ''}</span>`;
    }).join('');
    const got = shapeCount.filter(Boolean).length + MOOD_KEYS.filter((k) => moodCount[k]).length;
    $('#atlasProgress').textContent = `已解锁 ${got} / 8`;
    $('#atlasNote').textContent = got === 8 ? '八种都见过了，你的花园比想象中丰富。' : `还有 ${8 - got} 种没见过，不用刻意凑，慢慢开就好。`;
  }
  function renderDiscover() { renderPrompt(); renderWeek(); renderAtlas(); }

  function renderWaterCard() {
    const list = entriesOf(today());
    const editing = editingId ? byId(editingId) : null;
    $('#waterBadge').textContent = list.length ? '今日 ' + list.length + ' 朵' : '待浇灌';
    $('#waterBadge').classList.toggle('done', !!list.length);
    $('#plantBtn').innerHTML = (editing ? '更新这朵花' : (list.length ? '再种一朵花' : '种下今天这朵花')) + ' <span aria-hidden="true">↗</span>';
    $('#todayStatus').textContent = editing ? '正在改写这一朵，改完点上面的按钮就好'
      : list.length ? '一朵花一种心情，今天还可以再开几朵'
        : '一天可以有很多种心情，每写一句就多开一朵花';
    const hint = document.querySelector('.mood-label em');
    if (hint) hint.textContent = '选心情，换配色，也换一首属于它的歌 · 一天不限一种';
    const wrap = $('#todayFlowers');
    if (wrap) {
      wrap.classList.toggle('hidden', !list.length);
      wrap.innerHTML = `<span class="today-flowers-label">今天开的花</span>` + list.map((e) => {
        const m = MOODS[e.mood] || MOODS.sunny;
        return `<span class="today-pill${editingId === eid(e) ? ' editing' : ''}" title="${esc(e.text)}">
          <button class="pill-main" data-eid="${eid(e)}" type="button">${m.icon} ${m.label} · ${esc(Array.from(e.text).slice(0, 7).join('') + (Array.from(e.text).length > 7 ? '…' : ''))}</button>
          <button class="pill-del" data-del="${eid(e)}" type="button" aria-label="删掉这朵花">×</button></span>`;
      }).join('') + `<button class="pill-add${editing ? '' : ' hidden'}" id="newFlowerBtn" type="button">＋ 另写一朵</button>`;
      $$('#todayFlowers .pill-main').forEach((b) => b.addEventListener('click', () => loadIntoEditor(b.dataset.eid)));
      $$('#todayFlowers .pill-del').forEach((b) => b.addEventListener('click', () => removeEntry(b.dataset.del)));
      const add = $('#newFlowerBtn'); if (add) add.addEventListener('click', newFlower);
    }
  }
  function loadIntoEditor(id) {
    const e = byId(id); if (!e) return;
    editingId = eid(e); selectedMood = e.mood;
    selectMood(e.mood, true); setWeather(e.mood);
    $('#entryText').value = e.text; updateShapeHint();
    renderWaterCard();
    $('#entryText').focus();
  }
  function newFlower() {
    editingId = null; $('#entryText').value = ''; updateShapeHint();
    renderWaterCard(); $('#entryText').focus();
  }
  function removeEntry(id) {
    const e = byId(id); if (!e) return;
    if (!confirm('删掉这朵「' + e.text.slice(0, 12) + (e.text.length > 12 ? '…' : '') + '」吗？删掉就找不回来了。')) return;
    state.entries.splice(state.entries.indexOf(e), 1);
    if (editingId === eid(e)) newFlower();
    save(); renderGarden(); toast('这朵花已经收起来了');
  }

  function updateShapeHint() {
    const len = Array.from($('#entryText').value.trim()).length;
    $('#charCount').textContent = $('#entryText').value.length + ' / 140';
    if (!len) { $('#shapeHint').textContent = '形状由文字长度决定'; return; }
    const s = SHAPES.find((x) => len <= x.max);
    $('#shapeHint').textContent = len + ' 字 → ' + s.name;
  }

  function renderJournal() {
    const list = $('#journalList');
    const items = sortedEntries().slice(-9).reverse();
    if (!items.length) { list.innerHTML = '<div class="journal-empty">还没有记录，第一朵花等你来种 🌱</div>'; return; }
    list.innerHTML = items.map((e) => {
      const m = MOODS[e.mood] || MOODS.sunny;
      return `<div class="journal-item" data-eid="${eid(e)}" data-today="${e.date === today() ? 1 : 0}"><span class="ji-dot" style="background:${MOODS[e.mood] ? MOODS[e.mood].palette[0][0] : '#e58fa6'}"></span>
        <div class="ji-body"><div class="ji-text">${esc(e.text)}</div><div class="ji-meta">${niceDate(e.date)} · ${m.icon} ${m.label} · ${flowerSpec(e).shape}</div></div></div>`;
    }).join('');
    $$('.journal-item').forEach((el) => el.addEventListener('click', () => {
      const f = document.querySelector(`.flower[data-eid="${CSS.escape(el.dataset.eid)}"]`);
      if (f) { f.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); f.focus(); }
      const e = byId(el.dataset.eid);
      if (!e) return;
      if (el.dataset.today === '1') loadIntoEditor(el.dataset.eid);
      else toast(niceDate(e.date) + '：' + e.text);
    }));
  }

  function selectMood(mood, silent) {
    selectedMood = mood;
    $$('.mood').forEach((b) => { const on = b.dataset.mood === mood; b.classList.toggle('active', on); b.setAttribute('aria-checked', String(on)); });
    // 选中的心情本身也要存下来，刷新后色调与天气都还在
    if (!silent) { state.mood = mood; save(); setWeather(mood); }
  }

  /* ── 交互：浇灌 ── */
  function plant() {
    const text = $('#entryText').value.trim();
    if (!text) { toast('写一句就算，哪怕只有四个字 🌱'); $('#entryText').focus(); return; }
    const date = today(), prev = editingId ? byId(editingId) : null;
    // 改写某一朵也刷新时间戳，自动同步时才知道这是较新的一版；不写 editingId 就是新开一朵
    const entry = { id: prev ? eid(prev) : newId(), date, text, mood: selectedMood, createdAt: Date.now() };
    if (prev) state.entries[state.entries.indexOf(prev)] = entry; else state.entries.push(entry);
    editingId = eid(entry);
    const isBack = /我回来了|回来啦|回来了/.test(text);
    state.lastVisit = date; state.previewWither = false; state.mood = selectedMood;
    save();
    $('#sky').style.setProperty('--gray', '0');
    if (isBack) {
      const sky = $('#sky');
      sky.classList.remove('reviving'); void sky.offsetWidth; sky.classList.add('reviving');
      setTimeout(() => sky.classList.remove('reviving'), 1700);
      petalRain(24);
      setTimeout(() => toast('欢迎回来，整个花园都亮起来了 ✨'), 260);
    } else {
      petalRain(10);
      toast(prev ? '这朵花长成了新的样子 🌷' : `今天又开了一朵 · ${flowerSpec(entry).shape}`);
    }
    renderGarden();
    dropBottleFor(entry);   // 刚写下的这句话，会有一只瓶子替它漂回来
  }

  function revive() {
    $('#entryText').value = '我回来了';
    updateShapeHint();
    $('#entryText').focus();
    $('#entryText').setSelectionRange(5, 5);
    toast('写下这句，花园就会重新亮起来');
  }

  function demo() {
    const existing = new Set(state.entries.map((e) => e.date));
    const r = rng(hash(today()) ^ 4242);
    let added = 0;
    for (let i = 14; i >= 1; i--) {
      if (i === 6 || i === 7) continue; // 留出两天「没来」
      const date = shiftDay(today(), -i);
      if (existing.has(date)) continue;
      state.entries.push({ id: newId(), date, text: DEMO_TEXTS[Math.floor(r() * DEMO_TEXTS.length)], mood: pick(r, MOOD_KEYS), createdAt: Date.now() });
      added++;
      // 偶尔同一天再开一朵不同的心情，让「一天不止一种天气」看得见
      if (i % 4 === 0) {
        state.entries.push({ id: newId(), date, text: DEMO_TEXTS[Math.floor(r() * DEMO_TEXTS.length)], mood: pick(r, MOOD_KEYS), createdAt: Date.now() + 1 });
        added++;
      }
    }
    state.lastVisit = today(); state.previewWither = false; save();
    renderGarden();
    toast(added ? `落下 ${added} 颗回忆种子，花园开了一片 🌷` : '回忆种子已经都种下啦');
  }

  /* ── 花瓣雨 / 铃铛 ── */
  function petalRain(n) {
    const layer = $('#petalLayer'), r = rng(Date.now() & 0xffff);
    const accent = getComputedStyle(document.body).getPropertyValue('--pink').trim();
    const colors = ['#f6b8c8', '#f9d2c6', accent || '#e7c1e2', '#f7e0ab', '#ef9fb2', accent || '#d9c6ea'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.className = 'petal';
      p.style.cssText = `left:${(r() * 100).toFixed(1)}%;--w:${(9 + r() * 9).toFixed(0)}px;--c:${pick(r, colors)};--d:${(4.2 + r() * 3.6).toFixed(1)}s;--delay:${(r() * 1.8).toFixed(2)}s;--dx:${((r() - .5) * 260).toFixed(0)}px;--rot:${(360 + r() * 900).toFixed(0)}deg`;
      layer.appendChild(p);
      setTimeout(() => p.remove(), 9500);
    }
  }
  let comfortIndex = -1;
  function comfort() {
    const bell = $('#bellBtn');
    bell.classList.remove('ringing'); void bell.offsetWidth; bell.classList.add('ringing');
    setTimeout(() => bell.classList.remove('ringing'), 1000);
    comfortIndex = (comfortIndex + 1 + Math.floor(Math.random() * 3)) % COMFORTS.length;
    $('#comfortText').textContent = COMFORTS[comfortIndex];
    $('#comfortCard').classList.remove('hidden');
    petalRain(38);
  }

  /* ── 心事漂流瓶 ──
   * 瓶子只读「今天」写下的话：一句你自己的原话 + 一句按当天心情挑的安慰 / 鼓励。
   * 每天用日期做随机种子，所以刷新不会重抽；写下新的一句会当场再落一只。
   */
  const BKEY = 'xinhua-bottles-v1';
  const BOTTLE_TONE = {
    sunny: {
      cheer: [
        '你把这样一件小事认真记下来了，说明今天有好好看着生活，这真的很了不起。',
        '开心被写下来的那一刻，就等于又发生了一次。你替自己留住了它。',
        '能注意到这么小的一点好，是因为你心里还留着很柔软的地方。',
        '今天这份亮，是你自己找来的，不是运气白送的。请替我夸夸你。'
      ],
      comfort: [
        '晴天里也可以有一点点累，你不必一直亮着才算过好这一天。',
        '就算今天不完全轻松，你还是停下来的、看见了、记住了，这就够了。'
      ],
      wish: ['愿你明天还遇见一点这样的光。', '慢慢来，这样的日子会越来越多的。', '带着这点暖，去睡个好觉吧。', '你已经做得很好了，真的。']
    },
    cloudy: {
      cheer: [
        '不赶时间的下午也是被好好过过的下午，你不需要向谁交代效率。',
        '云慢慢走，你也慢慢来。今天记下的这句，就是生活没被忽略的证据。',
        '有点朦胧也没关系，你依然把日子接住了，稳稳的。'
      ],
      comfort: [
        '没那么有劲的日子，也可以算数。你今天来过、写过，就已经很好了。',
        '不必逼自己立刻放晴。阴天只是天气，不是你的错，也不是什么预兆。',
        '如果心里有点闷，就先歇一会儿，花园不会催你，位置一直留着。'
      ],
      wish: ['云会走的，你不用去推它。', '今天这样过，也完全没问题。', '先照顾好自己，别的明天再说。', '慢慢来，我一直在这里。']
    },
    rain: {
      cheer: [
        '雨里还愿意停下来记一句，你把日子过得比天气更温柔。',
        '能把下雨天写成不讨厌，是你自己给自己的本事。',
        '湿漉漉的一天里，你也替自己找到了一点可以握住的东西。'
      ],
      comfort: [
        '下雨的时候不用讲道理给自己听，先喝口热的，剩下的交给时间。',
        '心里潮一点也没关系，花也不是天天都抬头，低一会儿是在躲雨。',
        '今天如果有点难过，那就难过吧，情绪不需要请假条。你不用马上变好。'
      ],
      wish: ['雨会停的，花还在这里。', '愿你今晚有个干燥暖和的被窝。', '你不是待办清单，慢一点没关系。', '雨声替你盖住吵闹，安心歇会儿。']
    },
    storm: {
      cheer: [
        '雷声这么大的一天，你还是写下了一句。这是很结实的勇敢。',
        '能把这样的一天记下来，说明你没有把自己丢下。',
        '风大雨急也挡不住你停下来看一眼生活，这一点很了不起。'
      ],
      comfort: [
        '心里下雷阵雨的时候，先找个屋檐。等雨小一点，我们再一起去看花。',
        '难受就难受吧，不用给它找一个体面的理由。你已经把自己带到今天了。',
        '再大的雷也会过去，花不会因为一场雨就死掉，你也是。',
        '今天没做到什么也没关系，你已经在很难的一天里把自己照顾到了这里。',
        '舍不得、放不下，都不用急着改。你愿意把话说出来，就已经在好好照顾自己了。',
        '你写下来的这些，花园都替你收着，不需要向谁解释，也没有人会催你走出来。'
      ],
      wish: ['先深呼吸，屋檐就在旁边。', '你很安全，雷声只是天气。', '今晚允许自己什么都不做。', '我替你把位置留着，随时回来。', '慢一点也没关系，你会好起来的。']
    }
  };
  /* 按记录里的关键词，补一句更贴合的回应 */
  const BOTTLE_THEMES = [
    { re: /猫|狗|橘猫|小鸟|动物|摸了摸|喂/, line: '能被小动物信任，说明你身上有让人安心的温度。' },
    { re: /奶茶|咖啡|吃|面|饭|糖|煮|味道|蛋糕/, line: '好好吃一口、认真尝到味道，是很实在的照顾自己。' },
    { re: /朋友|妈妈|爸爸|家人|同事|有人|一起|聊天|发来/, line: '有人惦记你，或者你惦记着谁，都是很值得留住的连接。' },
    { re: /阳光|天还亮|云|风|傍晚|日落|路上|小路|散步|抬头|看/, line: '你愿意为一片天光停两分钟，这份心思比风景还珍贵。' },
    { re: /洗|整理|收拾|发邮件|做完|终于|完成|拖/, line: '把一直拖着的事放下，那种松一口气，值得被认真记一笔。' },
    { re: /睡|休息|午睡|发呆|慢下来|躺/, line: '休息从来不是浪费，土地也有休耕的季节。' },
    { re: /雨|雷|阴|冷|湿/, line: '天气不总是配合，但你还是给自己找到了一点可以落脚的地方。' },
    { re: /花|草|种子|月季|雏菊|树|绿/, line: '你会注意到一株植物长得怎么样，说明心里有块地方一直很软。' },
    { re: /想|放不下|纠结|结束|打扰|舍不得|消息|联系|遗憾|以前|回忆/, line: '还惦记着谁、还在意过什么，不说明你不够好，只说明你认真过。这份心意值得被温柔对待。' }
  ];
  /* 只要今天的字里有一点难过，就一律回安慰，不再给「加油式」的鼓励 */
  const NEG_WORDS = /累|烦|难过|难受|焦虑|压力|哭|疼|失眠|失败|不想|讨厌|吵|一个人|委屈|撑不住|没做到|搞砸|孤独|害怕|闷|放不下|纠结|结束|打扰|舍不得|想念|遗憾|低落|崩溃|偷偷/;
  function readBottleState() {
    const fresh = { date: today(), opened: [], extra: [] };
    try {
      const d = JSON.parse(localStorage.getItem(BKEY) || '{}');
      if (d.date !== fresh.date) return fresh;
      return { date: fresh.date, opened: Array.isArray(d.opened) ? d.opened : [], extra: Array.isArray(d.extra) ? d.extra : [] };
    } catch (e) { return fresh; }
  }
  let bottleState = readBottleState();
  let lastBottleIds = [], activeBottle = null;
  function saveBottleState() { try { localStorage.setItem(BKEY, JSON.stringify(bottleState)); } catch (e) { } }
  function todayBottleMood() { return MOOD_KEYS.includes(state.mood) ? state.mood : selectedMood; }
  function bottleSet() {
    const day = today(), list = entriesOf(day), out = [];
    list.slice(-4).forEach((e) => out.push({ id: 'echo-' + eid(e), entry: e, mood: e.mood }));
    const r = rng(hash(day + '|daily'));
    const moods = [...new Set(list.map((e) => e.mood))];
    const n = list.length ? 1 + (r() > .5 ? 1 : 0) : 2 + (r() > .6 ? 1 : 0);
    const ids = [];
    for (let i = 0; i < n; i++) ids.push('wish-' + day + '-' + i);
    bottleState.extra.forEach((id) => { if (ids.indexOf(id) < 0) ids.push(id); });
    ids.slice(0, Math.max(0, 6 - out.length)).forEach((id) => {
      const rr = rng(hash(day + '|' + id));
      out.push({ id, entry: null, mood: moods.length ? pick(rr, moods) : todayBottleMood() });
    });
    return out;
  }
  function letterOf(id, entry, mood) {
    const m = MOODS[mood] ? mood : 'sunny', tone = BOTTLE_TONE[m];
    const text = entry ? entry.text : '';
    const r = rng(hash(today() + '|' + id + '|' + text));
    const pool = NEG_WORDS.test(text) ? tone.comfort : tone.cheer;
    const theme = BOTTLE_THEMES.find((t) => t.re.test(text));
    return {
      tag: MOODS[m].icon + (entry ? ' 读你今天写下的这句' : ' 今天的水面送来'),
      quote: text ? '「' + text + '」' : '',
      body: (theme ? theme.line : '') + pick(r, pool) + ' ' + pick(r, tone.wish),
      from: entry ? '来自你 ' + niceDate(entry.date) + ' 的' + MOODS[m].label + '天' : '给 ' + niceDate(today()) + ' 的你 · 还没写也没关系'
    };
  }
  function bottleSVG(color) {
    return `<svg viewBox="0 0 100 46" aria-hidden="true"><g transform="rotate(-8 50 23)">
      <rect x="8" y="9" width="62" height="28" rx="13" fill="rgba(255,255,255,.55)" stroke="${color}" stroke-opacity=".7" stroke-width="1.6"/>
      <rect x="68" y="15" width="10" height="16" rx="2" fill="rgba(255,255,255,.62)" stroke="${color}" stroke-opacity=".6" stroke-width="1.3"/>
      <rect x="77" y="12.5" width="10" height="21" rx="3" fill="#c8a074" stroke="#a98455" stroke-width="1"/>
      <rect x="16" y="14" width="44" height="18" rx="3" fill="#fdf5e0" stroke="#e2d1a9" stroke-width=".9"/>
      <path d="M21 20h33M21 25h25" stroke="#c9b68e" stroke-width="1.3" stroke-linecap="round"/>
      <circle cx="60" cy="31" r="4.6" fill="${color}" opacity=".9"/>
      <path d="M14 15q5-5 13-5M12 19v5" stroke="#fff" stroke-opacity=".9" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g></svg>`;
  }
  function renderBottles() {
    if (bottleState.date !== today()) {
      bottleState = { date: today(), opened: [], extra: [] }; lastBottleIds = []; activeBottle = null;
      $('#bottleLetter').classList.add('hidden'); saveBottleState();
    }
    const set = bottleSet(), layer = $('#bottleLayer'); if (!layer) return;
    const ids = set.map((b) => b.id);
    const fresh = ids.filter((id) => lastBottleIds.indexOf(id) < 0);
    lastBottleIds = ids;
    layer.innerHTML = set.map((b, i) => {
      const r = rng(hash(today() + '|geo|' + b.id));
      const x = clamp(5 + (i + .5) * (88 / set.length) + (r() - .5) * 5, 4, 84);
      const y = 42 + r() * 92;
      const m = MOODS[b.mood] || MOODS.sunny;
      const opened = bottleState.opened.indexOf(b.id) >= 0;
      return `<div class="db${fresh.indexOf(b.id) >= 0 ? ' dropping' : ''}${opened ? ' opened' : ''}${activeBottle === b.id ? ' on' : ''}" data-bid="${b.id}"
        style="--x:${x.toFixed(1)}%;--y:${y.toFixed(0)}px;--delay:${(i * .26).toFixed(2)}s;--dur:${(7 + r() * 6).toFixed(1)}s;--bob:${(2.8 + r() * 2).toFixed(1)}s;--drift:${(9 + r() * 16).toFixed(0)}px">
        <div class="db-drift"><div class="db-bob">
          <button class="db-btn" type="button" aria-label="打开漂流瓶：${esc(m.label)}天写给你的话">${bottleSVG(m.palette[0][0])}</button>
          <span class="db-label">${m.icon} ${opened ? '已读 · 再读' : '点开读'}</span>
        </div></div></div>`;
    }).join('');
    $$('#bottleLayer .db-btn').forEach((btn) => btn.addEventListener('click', () => openBottle(btn.closest('.db').dataset.bid)));
    $('#bottleCount').textContent = '今天漂来 ' + set.length + ' 只';
    $('#bottleEmpty').classList.toggle('hidden', set.length > 0);
    const n = entriesOf(today()).length;
    $('#bayFoot').textContent = n
      ? `今天的 ${n} 句话，都收到了回应 · 明天会换上新的一批瓶子`
      : '今天还没写下一句，这些话先替你留着 · 写完会再漂来一只';
  }
  function openBottle(id) {
    const b = bottleSet().find((x) => x.id === id); if (!b) return;
    const l = letterOf(id, b.entry, b.mood);
    activeBottle = id;
    if (bottleState.opened.indexOf(id) < 0) { bottleState.opened.push(id); saveBottleState(); }
    $('#letterTag').textContent = l.tag;
    $('#letterQuote').textContent = l.quote;
    $('#letterText').textContent = l.body;
    $('#letterFrom').textContent = l.from;
    $('#bottleLetter').classList.remove('hidden');
    $$('#bottleLayer .db').forEach((el) => el.classList.toggle('on', el.dataset.bid === id));
    const label = document.querySelector(`.db[data-bid="${CSS.escape(id)}"] .db-label`);
    if (label) label.textContent = (MOODS[b.mood] || MOODS.sunny).icon + ' 已读 · 再读';
    $('#bottleLetter').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function dropBottleFor() {
    renderBottles();
    const last = entriesOf(today()).slice(-1)[0];
    if (last) {
      const el = document.querySelector(`.db[data-bid="${CSS.escape('echo-' + eid(last))}"]`);
      if (el) {
        el.classList.remove('dropping'); void el.offsetWidth; el.classList.add('dropping');
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    toast('你刚写下的这句，被装进一只瓶子漂回来了');
  }
  function addBottle() {
    if (bottleState.date !== today()) bottleState = { date: today(), opened: [], extra: [] };
    const id = 'more-' + Date.now().toString(36);
    bottleState.extra.push(id); saveBottleState(); renderBottles();
    toast('又有一只瓶子落进水里了，点开读读看');
    $('#bayWater').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /* ── 时光温室 ── */
  let gh = { y: new Date().getFullYear(), m: new Date().getMonth() + 1 };
  function monthEntries() {
    const p = String(gh.m).padStart(2, '0');
    return sortedEntries().filter((e) => e.date.startsWith(gh.y + '-' + p));
  }
  function streakOf(entries) {
    const set = new Set(entries.map((e) => e.date)); let best = 0, cur = 0, prev = null;
    [...set].sort().forEach((d) => { cur = (prev && diffDays(d, prev) === 1) ? cur + 1 : 1; best = Math.max(best, cur); prev = d; });
    return best;
  }
  function drawBouquet(entries) {
    const c = $('#bouquetCanvas'), ctx = c.getContext('2d'), W = c.width, H = c.height;
    const r = rng(gh.y * 100 + gh.m);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fdf9f1'; ctx.fillRect(0, 0, W, H);
    // 纸纹圆点
    ctx.fillStyle = 'rgba(170,150,120,.07)';
    for (let y = 18; y < H; y += 24) for (let x = 18; x < W; x += 24) { ctx.beginPath(); ctx.arc(x, y, 1, 0, 7); ctx.fill(); }
    // 边框
    ctx.strokeStyle = '#e9dfcd'; ctx.lineWidth = 2; ctx.strokeRect(26, 26, W - 52, H - 52);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#3c3833'; ctx.font = 'bold 38px "Songti SC","STSong",serif';
    ctx.fillText(`${gh.y} 年 ${gh.m} 月 · 月度花束`, W / 2, 96);
    ctx.fillStyle = '#a2957f'; ctx.font = '19px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText('心事花园 · 你记录的每一天，都会长成一朵花', W / 2, 132);
    ctx.strokeStyle = '#eadfcb'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(250, 154); ctx.lineTo(510, 154); ctx.stroke();
    ctx.fillStyle = '#e8a9b8'; ctx.font = '17px serif'; ctx.fillText('✿', W / 2, 158);

    const n = entries.length;
    const spots = [];
    // 拱形花束：中间高、两边低，茎向下汇聚到束口
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;
      const arch = 1 - t * t;
      spots.push({
        x: 380 + t * (188 + r() * 18) + (r() - .5) * 16,
        y: 420 - arch * 96 + (r() - .5) * 34 + (i % 3) * 9,
        scale: .82 + r() * .36,
        angle: (r() - .5) * .24,
        spec: flowerSpec(entries[i])
      });
    }
    spots.sort((a, b) => a.y - b.y);
    // 花茎（汇聚到束口）
    spots.forEach((s) => {
      ctx.beginPath(); ctx.moveTo(s.x, s.y + 8);
      ctx.bezierCurveTo(s.x + (380 - s.x) * .25, s.y + 120, 380 + (s.x - 380) * .2, 650, 380, 790);
      ctx.strokeStyle = 'rgba(112,150,110,.75)'; ctx.lineWidth = 2.6; ctx.stroke();
      ctx.beginPath(); ctx.ellipse((s.x + 380) / 2, (s.y + 600) / 2, 13, 27, (s.x - 380) / 900, 0, 7);
      ctx.fillStyle = 'rgba(127,168,123,.45)'; ctx.fill();
    });
    // 包装纸
    ctx.beginPath(); ctx.moveTo(178, 596); ctx.lineTo(582, 596); ctx.lineTo(478, 856); ctx.lineTo(282, 856); ctx.closePath();
    ctx.fillStyle = '#f3e7d3'; ctx.fill(); ctx.strokeStyle = '#ddcbb0'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(178, 596); ctx.lineTo(380, 660); ctx.lineTo(582, 596); ctx.lineTo(478, 856); ctx.lineTo(282, 856); ctx.closePath();
    ctx.fillStyle = 'rgba(255,252,244,.5)'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(178, 596); ctx.lineTo(380, 660); ctx.lineTo(582, 596); ctx.strokeStyle = '#e0ceb2'; ctx.stroke();
    // 丝带
    ctx.fillStyle = '#e8b6c3'; ctx.fillRect(292, 770, 176, 30);
    ctx.beginPath(); ctx.moveTo(380, 785); ctx.bezierCurveTo(330, 745, 306, 748, 312, 778); ctx.bezierCurveTo(316, 800, 350, 794, 380, 785);
    ctx.bezierCurveTo(410, 794, 444, 800, 448, 778); ctx.bezierCurveTo(454, 748, 430, 745, 380, 785);
    ctx.fillStyle = '#e5a3b5'; ctx.fill();
    ctx.beginPath(); ctx.arc(380, 785, 10, 0, 7); ctx.fillStyle = '#d98ea4'; ctx.fill();
    // 花
    spots.forEach((s) => drawFlower(ctx, s.spec, s.x, s.y, s.scale, s.angle));
    // 文案
    ctx.fillStyle = '#5f8459'; ctx.font = 'bold 27px "Songti SC","STSong",serif';
    ctx.fillText(n ? '这个月我有好好活着' : '这个月，随时可以开始', W / 2, 878);
    ctx.fillStyle = '#a2957f'; ctx.font = '17px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.fillText(n ? `共 ${n} 朵花 · ${n} 个值得开心的瞬间` : '写下一件小确幸，第一朵花就开了', W / 2, 906);
  }

  function renderGreenhouse() {
    const entries = monthEntries(), n = entries.length;
    $('#monthLabel').textContent = `${gh.y} 年 ${gh.m} 月`;
    const days = new Date(gh.y, gh.m, 0).getDate();
    const byDay = {}; entries.forEach((e) => { const d = Number(e.date.slice(8)); (byDay[d] = byDay[d] || []).push(e); });
    const uniqueDays = Object.keys(byDay).length;
    const counts = {}; MOOD_KEYS.forEach((k) => { counts[k] = entries.filter((e) => e.mood === k).length; });
    const shapeCounts = {};
    entries.forEach((e) => { const s = flowerSpec(e).shape; shapeCounts[s] = (shapeCounts[s] || 0) + 1; });
    const topShape = Object.keys(shapeCounts).sort((a, b) => shapeCounts[b] - shapeCounts[a])[0];
    const shortShape = { '五瓣小雏菊': '小雏菊', '八瓣尖瓣花': '尖瓣花', '十二瓣双层花': '双层花', '十六瓣重瓣花': '重瓣花' }[topShape] || '—';
    $('#ghStats').innerHTML = `
      <div class="stat"><b>${n}</b><span>${gh.m} 月开出的花</span></div>
      <div class="stat"><b>${Math.round(uniqueDays / days * 100)}%</b><span>这个月被记住的日子</span></div>
      <div class="stat"><b>${streakOf(entries)}</b><span>最长连续浇灌（天）</span></div>
      <div class="stat"><b style="font-size:19px">${shortShape}</b><span>常开的花形</span></div>
      <div class="mood-bars" style="grid-column:1/-1">${MOOD_KEYS.map((k) => `<div class="mood-bar"><span class="bar-name">${MOODS[k].icon} ${MOODS[k].label}</span><span class="bar-track"><span class="bar-fill" style="width:${n ? counts[k] / n * 100 : 0}%;background:${MOODS[k].color}"></span></span><span class="bar-num">${counts[k]}</span></div>`).join('')}</div>`;
    let html = '';
    for (let d = 1; d <= days; d++) {
      const list = byDay[d] || [], e = list[list.length - 1];
      const isToday = gh.y === new Date().getFullYear() && gh.m === new Date().getMonth() + 1 && d === new Date().getDate();
      html += `<div class="gh-day ${list.length ? 'has' : ''} ${isToday ? 'today' : ''}" data-day="${d}" title="${list.length ? esc(list.map((x) => x.text).join(' / ')) : '还没有花'}">${e ? `<span class="day-flower" style="color:${MOODS[e.mood] ? MOODS[e.mood].palette[0][0] : '#e58fa6'}">✿</span>${list.length > 1 ? `<small class="day-multi">×${list.length}</small>` : ''}` : ''}<span class="day-num">${d}</span></div>`;
    }
    $('#ghDays').innerHTML = html;
    $$('.gh-day.has').forEach((el) => el.addEventListener('click', () => {
      const list = byDay[el.dataset.day] || []; if (list.length) toast(`${gh.m}月${el.dataset.day}日 · ${list.map((x) => x.text).join(' / ')}`);
    }));
    const note = $('#ghNote');
    note.classList.toggle('empty', !n);
    note.innerHTML = n
      ? `🌷 这就是你的生活证据：<b>这个月我有好好活着</b>。<br>点「导出这束花」，把这 ${n} 朵花存成一张图片。`
      : '这个月还没有花。别急，照顾好自己永远不晚，今天写一句就能开出第一朵。';
    drawBouquet(entries.slice(0, 48));
  }
  function openGH() { gh = { y: new Date().getFullYear(), m: new Date().getMonth() + 1 }; renderGreenhouse(); $('#greenhouse').classList.remove('hidden'); }
  function closeGH() { $('#greenhouse').classList.add('hidden'); }
  function exportBouquet() {
    const n = monthEntries().length;
    const a = document.createElement('a');
    a.download = `心事花园-${gh.y}年${gh.m}月花束.png`;
    a.href = $('#bouquetCanvas').toDataURL('image/png');
    document.body.appendChild(a); a.click(); a.remove();
    toast(n ? '月度花束已经存成图片啦 🌷' : '空花束也存下来了，等第一朵花开');
  }

  /* ── 备份与恢复：换浏览器、换预览地址也能带走整座花园 ── */
  function syncFromState() {
    const t = entryOf(today());
    selectedMood = t ? t.mood : (MOOD_KEYS.includes(state.mood) ? state.mood : 'sunny');
    editingId = t ? eid(t) : null;
    $('#entryText').value = t ? t.text : '';
    selectMood(selectedMood, true);
    updateShapeHint();
    renderGarden();
    renderSaveChip();
  }
  function exportBackup() {
    const data = { app: 'xinhua-garden', version: 1, exportedAt: new Date().toISOString(),
      entries: state.entries, mood: state.mood, lastVisit: state.lastVisit };
    try {
      const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a');
      a.href = url; a.download = `心事花园-备份-${today()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      toast(`已备份 ${state.entries.length} 条记录，换浏览器也能带回来 🌷`);
    } catch (e) { toast('导出失败，可能是预览环境不允许下载'); }
  }
  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const d = JSON.parse(reader.result);
        if (!d || !Array.isArray(d.entries)) throw new Error('bad file');
        const had = state.entries.length === 0;
        const before = new Map(state.entries.map((e) => [eid(e), e]));
        const m = mergeEntries(state.entries, d.entries);
        let added = 0, updated = 0;
        m.list.forEach((e) => {
          const o = before.get(eid(e));
          if (!o) added++;
          else if (o.text !== e.text || o.mood !== e.mood) updated++;
        });
        state.entries = m.list;
        if (had && MOOD_KEYS.includes(d.mood)) state.mood = d.mood;
        if (d.lastVisit && d.lastVisit > state.lastVisit) state.lastVisit = d.lastVisit;
        state.previewWither = false;
        save(); syncFromState();
        toast(`导入完成：新增 ${added} 朵，更新 ${updated} 朵，现在共 ${state.entries.length} 朵 🌷`);
      } catch (e) { toast('这个文件读不出来，请选择「导出备份」生成的 .json 文件'); }
    };
    reader.readAsText(file);
  }

  /* ── 背景音乐：Web Audio 现场合成，调式跟着心情走 ── */
  const BGM = (function () {
    const PREF = 'xinhua-bgm-v1';
    /* 四套「编曲」而非四套和弦：音色、音区、拍号、律动、空间感、特色声部全都不一样 */
    const SCORES = {
      sunny: {
        label: '晴天 · 八音盒', desc: '欢快大调 · 116 BPM',
        icon: '☀️', form: 'I–V–vi–IV · 八音盒小品', scene: '阳光、微风、刚浇过水的花圃',
        tag: '雀跃八分音符 · 反拍拨弦 · 上行音阶 · 风铃',
        bpm: 116, beats: 4, root: 60, octave: 12,
        chords: [[0,4,7,11],[7,11,14,17],[9,12,16,19],[5,9,12,16],
                 [0,4,7,11],[7,11,14,18],[9,12,16,19],[5,9,12,17]],
        voice: { wave:'sine', partials:[[1,1],[2,.34],[4,.17],[6.01,.07]], attack:.002, decay:.4, cutoff:9000, q:.6, detune:3 },
        padWave:'triangle', padAmp:.009, padAttack:.25, padCut:3200, padNotes:3,
        wet:.1, filter:14000, noise:0, noiseCut:1100,
        amp:.06, pan:true,
        melodies: [
          [[0,0],[.5,1],[1,2],[1.5,3],[2,2],[2.5,3,12],[3,1],[3.5,2,12]],
          [[0,0,12],[.5,3],[1,2],[1.5,1],[2,3],[2.5,2,12],[3,3,12],[3.5,1]],
          [[0,2],[.5,1],[1,0],[1.5,2],[2,3,12],[2.5,2,12],[3,1],[3.5,3,12]]
        ],
        bass: { wave:'triangle', cutoff:1700, decay:.2, amp:.042,
                pattern: [[0,0],[.5,2],[1,0],[1.5,2],[2,0],[2.5,2],[3,0],[3.5,2]] },
        extra:'sunshine'
      },
      cloudy: {
        label: '多云 · 簧片电钢', desc: '摇摆三拍 · 72 BPM',
        icon: '☁️', form: 'Dorian · 慵懒圆舞曲', scene: '云层很厚，但今天不用赶时间',
        tag: '慢起音连奏 · 3/4 摇摆 · 气声',
        bpm: 72, beats: 3, root: 57, octave: 0,
        chords: [[0,3,7,10],[8,12,15,19],[3,7,10,14],[7,10,14,17],
                 [0,3,7,10],[5,9,12,15],[3,7,10,14],[7,10,14,19]],
        voice: { wave:'triangle', partials:[[1,1],[2,.18]], attack:.13, decay:1.55, cutoff:1500, q:.8, detune:11 },
        padWave:'sine', padAmp:.036, padAttack:1.1, padCut:620, padNotes:4,
        wet:.4, filter:2100, noise:0, noiseCut:1100,
        amp:.052, pan:false,
        melodies: [
          [[0,0],[.66,2],[1.5,1],[2,3],[2.66,2]],
          [[0,1],[.66,0],[1.5,3],[2,2],[2.66,1,12]],
          [[0,0],[.66,3],[1.5,2,12],[2,1],[2.66,0]]
        ],
        bass: { wave:'sine', cutoff:620, decay:1.4, amp:.03, pattern: [[0,0]] },
        extra:'breath'
      },
      rain: {
        label: '小雨 · 水滴琴', desc: '小调点滴 · 62 BPM',
        icon: '🌧️', form: '自然小调 · 点滴练习曲', scene: '窗边、凉空气、一滴一滴的节奏',
        tag: '柔和雨幕 · 稀疏雨滴 · 长回声',
        bpm: 62, beats: 4, root: 62, octave: 12,
        chords: [[0,3,7,10],[8,12,15,19],[5,9,12,15],[0,3,7,14],
                 [0,3,7,10],[10,14,17,21],[5,9,12,15],[3,7,10,14]],
        voice: { wave:'sine', partials:[[1,1],[2.76,.42],[5.4,.12]], attack:.002, decay:.36, cutoff:4300, q:1.3, glide:1.35, glideTime:.07 },
        padWave:'triangle', padAmp:.013, padAttack:.7, padCut:900, padNotes:3,
        wet:.55, filter:4400, noise:.016, noiseCut:2600,
        rain: { density: 42, heavy: .10, filter: 3400, bed: .055, bedCut: 2400, lfo: .011 },
        amp:.06, pan:true,
        melodies: [
          [[0,0],[1.5,2],[2.5,1],[3.5,3]],
          [[0,2],[1,1],[2.5,3],[3.5,0,12]],
          [[0,0],[1.5,1],[2,2],[3.5,3,12]]
        ],
        extra:'drips'
      },
      storm: {
        label: '雷雨 · 低音大提琴', desc: '低沉慢板 · 44 BPM',
        icon: '⛈️', form: '低音持续调 · 留白慢板', scene: '远处的闷雷，和自己待一会儿',
        tag: '雷雨声 · 闪电同步 · 低沉雨幕 · 远处闷雷',
        bpm: 44, beats: 4, root: 45, octave: 12,
        chords: [[0,3,7,14],[8,12,15,19],[5,9,12,17],[4,7,11,16],
                 [0,3,7,14],[10,14,17,21],[5,9,12,17],[2,7,11,14]],
        voice: { wave:'sawtooth', partials:[[1,1],[.5,.55]], attack:.06, decay:2.7, cutoff:340, q:1, detune:7 },
        padWave:'sawtooth', padAmp:.028, padAttack:1.9, padCut:240, padNotes:3,
        wet:.62, filter:850, noise:.026, noiseCut:430,
        rain: { density: 88, heavy: .24, filter: 2600, bed: .085, bedCut: 1500, lfo: .018 },
        amp:.062, pan:false,
        melodies: [
          [[0,0],[2.5,2]],
          [[0,2],[2.5,1]],
          [[0,0],[3,3]]
        ],
        extra:'thunder'
      }
    };

    /* ── 心情曲库：每种天气对应一首真实的本地音乐 ──
     * 文件放在网站同目录的 audio/ 下。若某个文件缺失（例如还是加密格式），
     * 会依次尝试同名的其它常见格式，最后回退到该心情的程序生成编曲。 */
    const EXTS = ['mp3', 'ogg', 'flac', 'm4a', 'wav'];
    function trackFiles(name, first) {
      return [first].concat(EXTS.map((x) => `audio/${name}.${x}`).filter((p) => p !== first));
    }
    const TRACKS = {
      sunny:  { name: 'sunny',  first: 'audio/sunny.ogg',  icon: '☀️', weather: '晴天',
                title: '書店ガール (Positive ver.)', artist: '横山克',
                note: '轻快的钢琴小品，像推开门那一下的阳光' },
      cloudy: { name: 'cloudy', first: 'audio/cloudy.ogg', icon: '☁️', weather: '多云',
                title: 'Run toward sunset (奔向落日)', artist: '王迪迪',
                note: '奔向落日的松弛感，适合不赶时间的下午' },
      rain:   { name: 'rain',   first: 'audio/rain.flac',  icon: '🌧️', weather: '小雨',
                title: 'Love Is Gone', artist: '柳轻颂',
                note: '安静的一版，配着窗边一滴一滴的雨' },
      storm:  { name: 'storm',  first: 'audio/storm.flac', icon: '⛈️', weather: '雷阵雨',
                title: '打雷声', artist: '刘智航',
                note: '真实的雷雨声，闪电会跟着一起亮' }
    };
    MOOD_KEYS.forEach((k) => { TRACKS[k].files = trackFiles(TRACKS[k].name, TRACKS[k].first); });

    let pref = { on: false, volume: 45 };
    try { Object.assign(pref, JSON.parse(localStorage.getItem(PREF) || '{}')); } catch (e) { }
    pref.volume = clamp(Number(pref.volume) || 0, 0, 100);
    let ctx, master, bus, wet, reverb, toneFilter, noiseGain, noiseFilter;
    let rainBus, rainFilter, dropBuf, rainBedGain, rainBedFilter, lfoDepth;
    let playing = false, mode = 'tracks', mood = 'sunny', bar = 0, nextBar = 0, timer = null;
    // generation 用于切歌时把上一套编曲还没放完的长音快速淡出
    let gen = 0, liveNodes = [];
    let fileAudio = null, fileName = '';
    let trackAudio = null, trackTry = 0, trackToken = 0, trackOK = false;
    let fallback = false, fadeTimer = null;   // 该心情没有可用音轨时用程序生成编曲顶上
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
    const vol = () => pref.volume / 100 * .42;
    const trackVol = () => pref.volume / 100 * .85;
    function reg(g) {
      g.gain.value = .0001;                 // 未开始的音符先静音，避免切歌时爆音
      liveNodes.push({ g, gen });
      return g;
    }
    function fadeOld() {
      if (!ctx) return;
      const now = ctx.currentTime;
      liveNodes = liveNodes.filter((x) => {
        if (x.gen === gen) return true;
        try {
          x.g.gain.cancelScheduledValues(now);
          x.g.gain.setValueAtTime(Math.max(.0001, x.g.gain.value), now);
          x.g.gain.linearRampToValueAtTime(.0001, now + .28);
        } catch (e) { }
        return false;
      });
    }

    function makeIR(c, dur, decay) {
      const len = Math.floor(c.sampleRate * dur), b = c.createBuffer(2, len, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = b.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return b;
    }
    // 粉噪：一阶积分压掉白噪的刺耳高频，接近真实雨声的「沙沙」而不是「嘶嘶」
    function pinkNoise(c, dur) {
      const len = Math.floor(c.sampleRate * dur), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { last = (last + .035 * (Math.random() * 2 - 1)) / 1.035; d[i] = last * 3.2; }
      // 循环接缝做短交叉淡化，避免可听见的「咔」
      const x = Math.min(Math.floor(c.sampleRate * .04), Math.floor(len / 8));
      for (let i = 0; i < x; i++) { const k = i / x; d[i] = d[i] * k + d[len - x + i] * (1 - k); }
      return b;
    }
    function ensure() {
      if (ctx) return true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { toast('浏览器不支持音频合成，可点「＋」用本地音乐'); return false; }
      try { ctx = new AC(); } catch (e) { toast('音频初始化失败，可点「＋」用本地音乐'); return false; }
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      // 全局音色滤波：四种心情的明暗差别主要靠它
      toneFilter = ctx.createBiquadFilter(); toneFilter.type = 'lowpass';
      toneFilter.frequency.value = SCORES[mood].filter; toneFilter.Q.value = .5;
      toneFilter.connect(master);
      bus = ctx.createGain(); bus.connect(toneFilter);
      reverb = ctx.createConvolver(); reverb.buffer = makeIR(ctx, 2.4, 2.6);
      wet = ctx.createGain(); wet.gain.value = SCORES[mood].wet;
      bus.connect(reverb); reverb.connect(wet); wet.connect(master);
      // 很轻的环境层：下雨 / 雷阵雨时才淡入，滤波截止也随心情变
      const src = ctx.createBufferSource(); src.buffer = pinkNoise(ctx, 4); src.loop = true;
      noiseFilter = ctx.createBiquadFilter(); noiseFilter.type = 'lowpass';
      noiseFilter.frequency.value = SCORES[mood].noiseCut;
      noiseGain = ctx.createGain(); noiseGain.gain.value = 0;
      src.connect(noiseFilter); noiseFilter.connect(noiseGain); noiseGain.connect(toneFilter); src.start();
      // 雨滴颗粒走独立通道，不被低沉的全局滤波闷掉
      rainFilter = ctx.createBiquadFilter(); rainFilter.type = 'lowpass';
      rainFilter.frequency.value = SCORES[mood].rain ? SCORES[mood].rain.filter : 12000;
      rainBus = ctx.createGain(); rainBus.gain.value = .85;
      rainBus.connect(rainFilter); rainFilter.connect(master);
      // 给雨声一点很轻的房间感，避免干噪「贴着耳朵」
      const rainSend = ctx.createGain(); rainSend.gain.value = .12;
      rainFilter.connect(rainSend); rainSend.connect(reverb);
      // 雨声的主体：一层连续柔和的雨幕，颗粒只是点缀
      const bed = ctx.createBufferSource(); bed.buffer = pinkNoise(ctx, 6); bed.loop = true;
      rainBedFilter = ctx.createBiquadFilter(); rainBedFilter.type = 'lowpass';
      rainBedFilter.frequency.value = SCORES[mood].rain ? SCORES[mood].rain.bedCut : 2400;
      rainBedFilter.Q.value = .4;
      rainBedGain = ctx.createGain(); rainBedGain.gain.value = 0;
      bed.connect(rainBedFilter); rainBedFilter.connect(rainBedGain); rainBedGain.connect(rainFilter);
      bed.start();
      // 很慢的起伏，让雨有「一阵一阵」的感觉，而不是一堵平直的噪声墙
      const lfo = ctx.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = .075;
      lfoDepth = ctx.createGain(); lfoDepth.gain.value = 0;
      lfo.connect(lfoDepth); lfoDepth.connect(rainBedGain.gain); lfo.start();
      // 雨滴样本同样用粉噪，更长且自带衰减，避免短脉冲的爆音
      dropBuf = pinkNoise(ctx, .22);
      const dd = dropBuf.getChannelData(0);
      for (let i = 0; i < dd.length; i++) dd[i] *= Math.pow(1 - i / dd.length, 1.4);
      return true;
    }
    /* 通用音色：波形、泛音、起音、衰减、滑音、声像都由当前心情的谱子决定 */
    function voice(note, t, S, amp, pan) {
      const V = S.voice, freq = hz(note), d = V.decay;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass';
      f.frequency.value = V.cutoff; f.Q.value = V.q || .7;
      const g = reg(ctx.createGain());
      let out = f;
      if (pan !== undefined && pan !== null && ctx.createStereoPanner) {
        const p = ctx.createStereoPanner(); p.pan.value = pan; f.connect(p); out = p;
      }
      out.connect(g); g.connect(bus);
      const oscs = [];
      (V.partials || [[1, 1]]).forEach(([mul, a]) => {
        const o = ctx.createOscillator(), og = ctx.createGain();
        o.type = V.wave;
        o.frequency.setValueAtTime(freq * mul * (V.glide || 1), t);
        if (V.glide) o.frequency.exponentialRampToValueAtTime(freq * mul, t + V.glideTime);
        if (V.detune) o.detune.value = (Math.random() - .5) * V.detune;
        og.gain.value = a;
        o.connect(og); og.connect(f); oscs.push(o);
      });
      g.gain.setValueAtTime(.0001, t);
      g.gain.linearRampToValueAtTime(Math.max(.0002, amp), t + V.attack);
      g.gain.exponentialRampToValueAtTime(.0001, t + d);
      oscs.forEach((o) => { o.start(t); o.stop(t + d + .05); });
    }
    function padChord(chord, t, dur, S) {
      chord.forEach((iv, i) => {
        const a = ctx.createOscillator(), b = ctx.createOscillator(), g = reg(ctx.createGain()), f = ctx.createBiquadFilter();
        a.type = S.padWave; b.type = S.padWave;
        const fr = hz(S.root + iv - 12);
        a.frequency.value = fr; b.frequency.value = fr; b.detune.value = 8 + i * 3;
        f.type = 'lowpass'; f.frequency.value = S.padCut;
        const amp = S.padAmp * (i === 0 ? 1.3 : .8);
        g.gain.setValueAtTime(.0001, t);
        g.gain.linearRampToValueAtTime(amp, t + S.padAttack);
        g.gain.setValueAtTime(amp, t + dur * .7);
        g.gain.linearRampToValueAtTime(.0001, t + dur + .6);
        a.connect(f); b.connect(f); f.connect(g); g.connect(bus);
        a.start(t); b.start(t); a.stop(t + dur + .7); b.stop(t + dur + .7);
      });
    }
    // 拨弦低音声部：让有节拍感的编曲和「飘着」的编曲拉开距离
    function pluck(note, t, B, amp) {
      const o = ctx.createOscillator(), g = reg(ctx.createGain()), f = ctx.createBiquadFilter();
      o.type = B.wave; o.frequency.value = hz(note);
      f.type = 'lowpass'; f.frequency.value = B.cutoff;
      g.gain.setValueAtTime(.0001, t);
      g.gain.linearRampToValueAtTime(amp, t + .006);
      g.gain.exponentialRampToValueAtTime(.0001, t + B.decay);
      o.connect(f); f.connect(g); g.connect(bus);
      o.start(t); o.stop(t + B.decay + .05);
    }
    // 晴天：高音风铃串 + 零星闪烁，像阳光落在玻璃上
    function chime(t, S) {
      [24, 28, 31, 36].forEach((iv, i) => voice(S.root + iv + 12, t + i * .075, S, .02, (i % 2 ? .6 : -.6)));
    }
    function sparkle(t, S) {
      const n = S.root + 24 + [0, 4, 7, 12, 16, 19][Math.floor(Math.random() * 6)];
      voice(n, t, S, .019, (Math.random() - .5) * 1.2);
    }
    // 晴天：一串上行大调音阶，像忍不住哼出来的那句
    function sunRun(t, S) {
      [0, 2, 4, 7, 9, 12].forEach((iv, i) =>
        voice(S.root + 24 + iv, t + i * .082, S, .028, (i % 2 ? .38 : -.38)));
    }
    // 雨滴：雨幕上少量柔和的低通噪声脉冲，不再是密集的高频「爆豆」
    function rainTick(t, heavy, boost) {
      if (!dropBuf) return;
      const s = ctx.createBufferSource(); s.buffer = dropBuf;
      s.playbackRate.value = .85 + Math.random() * .5;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass';
      f.frequency.value = heavy ? 420 + Math.random() * 900 : 900 + Math.random() * 1700;
      f.Q.value = .5;
      const g = reg(ctx.createGain());
      const amp = Math.min(.03, (heavy ? .009 : .0035) + Math.random() * (heavy ? .007 : .004) + (boost || 0));
      const d = .055 + Math.random() * (heavy ? .08 : .055);
      let out = f;
      if (ctx.createStereoPanner) {
        const p = ctx.createStereoPanner(); p.pan.value = (Math.random() - .5) * 1.1;
        f.connect(p); out = p;
      }
      out.connect(g); g.connect(rainBus);
      g.gain.setValueAtTime(.0001, t);
      g.gain.linearRampToValueAtTime(Math.max(.0002, amp), t + .006);
      g.gain.exponentialRampToValueAtTime(.0001, t + d);
      s.start(t); s.stop(t + d + .02);
    }
    // 多云：一层气声，让电钢听起来有呼吸
    function breath(t, S) {
      const len = Math.floor(ctx.sampleRate * .9), b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.5);
      const s = ctx.createBufferSource(); s.buffer = b;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass';
      f.frequency.value = hz(S.root + 12); f.Q.value = .8;
      const g = reg(ctx.createGain());
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.016, t + .3);
      g.gain.exponentialRampToValueAtTime(.0001, t + .9);
      s.connect(f); f.connect(g); g.connect(bus); s.start(t);
    }
    // 小雨：偶尔一颗离窗口近一点的雨滴，柔柔的「噗」，不用电子下滑音
    function drip(t) { rainTick(t, false, .012); }
    // 雷阵雨：近处一声裂响 + 远处滚滚闷雷，并在同一刻触发闪电
    function thunder(t) {
      const len = Math.floor(ctx.sampleRate * 2.2), b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
      const s = ctx.createBufferSource(); s.buffer = b;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 180;
      const g = reg(ctx.createGain());
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.085, t + .13);
      g.gain.exponentialRampToValueAtTime(.0001, t + 2.1);
      s.connect(f); f.connect(g); g.connect(bus); s.start(t);
      const s2 = ctx.createBufferSource(); s2.buffer = b;
      const f2 = ctx.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = 620; f2.Q.value = .8;
      const g2 = reg(ctx.createGain());
      g2.gain.setValueAtTime(.0001, t); g2.gain.linearRampToValueAtTime(.03, t + .02);
      g2.gain.exponentialRampToValueAtTime(.0001, t + .42);
      s2.connect(f2); f2.connect(g2); g2.connect(bus); s2.start(t);
      setTimeout(() => flashLightning(), Math.max(0, (t - ctx.currentTime) * 1000));
    }
    function scheduleBar(t) {
      const S = SCORES[mood], beat = 60 / S.bpm, dur = S.beats * beat;
      const chord = S.chords[bar % S.chords.length];
      const mel = S.melodies[bar % S.melodies.length];
      padChord(chord.slice(0, S.padNotes), t, dur, S);
      if (S.bass) S.bass.pattern.forEach(([b, ci]) => {
        pluck(S.root + chord[ci % chord.length] - 12, t + b * beat, S.bass, S.bass.amp);
      });
      mel.forEach(([b, ci, o], i) => {
        const n = S.root + chord[ci % chord.length] + S.octave + (o || 0);
        voice(n, t + b * beat, S,
          S.amp * (i === 0 ? 1.15 : .8 + (i % 3) * .07),
          S.pan ? ((i % 2) ? .3 : -.3) : undefined);
      });
      if (S.rain) {
        const n = S.rain.density;
        for (let i = 0; i < n; i++) {
          rainTick(t + (i + Math.random() * .85) * (dur / n), Math.random() < S.rain.heavy);
        }
      }
      if (S.extra === 'sunshine') {
        chime(t + dur * .52, S);
        if (bar % 2 === 0) sunRun(t + dur * .74, S);
        for (let i = 0; i < 4; i++) if (Math.random() < .85) sparkle(t + (.3 + i * .9) * beat, S);
      }
      if (S.extra === 'breath' && bar % 2 === 0) breath(t + dur * .4, S);
      if (S.extra === 'drips') {
        for (let i = 0; i < 4; i++) if (Math.random() < .5) drip(t + (i + Math.random() * .4) * beat);
      }
      if (S.extra === 'thunder' && bar % 2 === 1) thunder(t + dur * .62);
    }
    function tick() {
      if (!playing || mode === 'file' || (mode === 'tracks' && !fallback) || !ctx) return;
      if (liveNodes.length > 1600) liveNodes = liveNodes.slice(-800);
      while (nextBar < ctx.currentTime + .8) {
        scheduleBar(nextBar);
        nextBar += SCORES[mood].beats * (60 / SCORES[mood].bpm);
        bar++;
      }
    }
    function updateNoise() {
      if (!ctx) return;
      const S = SCORES[mood], on = playing && (mode === 'generated' || fallback);
      if (noiseGain) noiseGain.gain.setTargetAtTime(on ? (S.noise || 0) : 0, ctx.currentTime, .6);
      if (rainBedGain) rainBedGain.gain.setTargetAtTime(on && S.rain ? S.rain.bed : 0, ctx.currentTime, .7);
      if (lfoDepth) lfoDepth.gain.setTargetAtTime(on && S.rain ? S.rain.lfo : 0, ctx.currentTime, .8);
    }
    function applyScore(quick) {
      if (!ctx) return;
      const S = SCORES[mood], now = ctx.currentTime, k = quick ? .09 : .6;
      toneFilter.frequency.setTargetAtTime(S.filter, now, k);
      wet.gain.setTargetAtTime(S.wet, now, k);
      noiseFilter.frequency.setTargetAtTime(S.noiseCut, now, k);
      rainFilter.frequency.setTargetAtTime(S.rain ? S.rain.filter : 12000, now, k);
      if (rainBedFilter) rainBedFilter.frequency.setTargetAtTime(S.rain ? S.rain.bedCut : 2400, now, k);
      updateNoise();
    }
    function renderJuke() {
      const list = $('#jukeList'); if (!list) return;
      list.innerHTML = MOOD_KEYS.map((k) => {
        const T = TRACKS[k], on = k === mood && mode === 'tracks';
        const missing = k === mood && mode === 'tracks' && fallback && trackTry >= T.files.length;
        return `<button class="juke-row${on ? ' on' : ''}" data-m="${k}" type="button">
          <span class="juke-ico">${T.icon}</span>
          <span class="juke-main">
            <b>${esc(T.title)}<small> ${T.weather}</small></b>
            <em>${esc(T.artist)} · ${esc(T.note)}</em>
            <span class="juke-tag">${missing ? '加密文件暂不可用 · 已用生成式 BGM 代替' : (on ? '当前曲目' : '点一行试听')}</span>
          </span>
          <span class="juke-note">${on && playing ? '♫' : '›'}</span>
        </button>`;
      }).join('');
      $$('#jukeList .juke-row').forEach((b) => b.addEventListener('click', () => {
        if (mode !== 'tracks') resetToTracks();     // 临时本机音乐 → 回到心情曲库
        selectMood(b.dataset.m);
        if (!playing) start();
        renderJuke();
      }));
      const foot = $('#jukeFoot');
      if (foot) foot.textContent = '四首歌分别放在 audio/ 下，点心情即换曲；点 ＋ 可临时换成本机音乐';
    }
    function renderTitle() {
      const S = SCORES[mood], T = TRACKS[mood];
      if (mode === 'file') {
        $('#bgmTitle').textContent = fileName || '本地音乐';
        $('#bgmSource').textContent = '本机文件' + (playing ? ' · 播放中' : ' · 已暂停');
        $('#bgmDock').title = '当前播放的是你临时选的本机音乐文件';
      } else if (fallback && trackTry >= T.files.length) {
        $('#bgmTitle').textContent = '♫ ' + S.label;
        $('#bgmSource').textContent = '「' + T.title + '」暂不可用 · 已用生成式 BGM';
        $('#bgmDock').title = '这首歌的源文件是加密格式：把解密后的音频命名为 audio/' + T.name + '.mp3（或 .ogg/.flac）即可自动生效';
      } else {
        $('#bgmTitle').textContent = '♫ ' + T.title;
        $('#bgmSource').textContent = T.artist + ' · ' + T.weather + (playing ? ' · 播放中' : ' · 点 ♫ 播放');
        $('#bgmDock').title = '四种心情是四首不同的歌，点 ♬ 打开花园点唱机查看与试听';
      }
      $('#bgmReset').classList.toggle('hidden', mode !== 'file');
      renderJuke();
    }
    function setPlaying(on) {
      $('#bgmDock').classList.toggle('playing', on);
      $('#bgmIcon').textContent = on ? '❚❚' : '♫';
      renderTitle();
    }
    function savePref(on) { pref.on = !!on; try { localStorage.setItem(PREF, JSON.stringify(pref)); } catch (e) { } }
    /* ── 音轨音量渐变：切歌不生硬 ── */
    function fadeTo(a, target, dur, done) {
      clearInterval(fadeTimer); fadeTimer = null;
      const from = a.volume, steps = Math.max(1, Math.round(dur / .04));
      let i = 0;
      fadeTimer = setInterval(() => {
        i++;
        a.volume = Math.max(0, Math.min(1, from + (target - from) * i / steps));
        if (i >= steps) { clearInterval(fadeTimer); fadeTimer = null; if (done) done(); }
      }, dur * 1000 / steps);
    }
    function stopGenerated() {
      clearInterval(timer); timer = null;
      if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, .12); }
      updateNoise();
    }
    function ensureTrackEl() {
      if (trackAudio) return;
      const a = new Audio();
      a.loop = true; a.preload = 'auto'; a.volume = 0;
      a.addEventListener('canplay', () => {
        trackOK = true; fallback = false; stopGenerated();
        if (playing && mode === 'tracks') fadeTo(a, trackVol(), .55);
        renderTitle();
      });
      a.addEventListener('error', () => {
        if (mode !== 'tracks' || !trackAudio) return;
        const T = TRACKS[mood];
        trackOK = false; trackTry++;
        if (trackTry < T.files.length) {
          a.src = T.files[trackTry]; a.load();
          if (playing) { const p = a.play(); if (p && p.catch) p.catch(() => { }); }
        } else {
          fallback = true;
          renderTitle();
          if (playing) startGenerated();
          toast('「' + T.title + '」还不是浏览器能播的格式，已临时换上生成式 BGM');
        }
      });
      trackAudio = a;
    }
    /* 给当前心情装载曲目；autoplay 时先淡出旧曲再淡入新曲 */
    function prepareTrack(m, autoplay) {
      const T = TRACKS[m];
      trackTry = 0; trackOK = false; fallback = false;
      const swap = () => {
        ensureTrackEl();
        trackAudio.pause();
        trackAudio.volume = 0;
        trackAudio.src = T.files[0];
        trackAudio.load();
        if (autoplay) {
          const p = trackAudio.play();
          if (p && p.then) p.then(() => {
            if (playing && mode === 'tracks' && !fallback) fadeTo(trackAudio, trackVol(), .5);
          }).catch(() => toast('点一下页面再播放就好'));
        }
      };
      if (autoplay && trackAudio && trackAudio.volume > .001) fadeTo(trackAudio, 0, .3, swap);
      else swap();
    }
    /* 音轨缺失时的兜底：沿用原来的程序生成编曲 */
    function startGenerated() {
      if (!ensure()) return;
      const rp = ctx.resume(); if (rp && rp.catch) rp.catch(() => { });
      playing = true; bar = 0; nextBar = ctx.currentTime + .08;
      gen++; fadeOld(); applyScore(false);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(vol(), ctx.currentTime + .7);
      clearInterval(timer); timer = setInterval(tick, 60); tick();
      setPlaying(true); savePref(true);
    }
    function start() {
      if (mode === 'file') {
        if (!fileAudio) { toast('先点「＋」选一个本地音乐文件'); return; }
        fileAudio.play().then(() => { playing = true; setPlaying(true); savePref(true); }).catch(() => toast('点一下页面再播放就好'));
        return;
      }
      if (mode === 'tracks' && fallback && trackTry >= TRACKS[mood].files.length) return startGenerated();
      ensureTrackEl();
      if (!trackAudio.getAttribute('src')) prepareTrack(mood, false);
      playing = true; setPlaying(true); savePref(true);
      const p = trackAudio.play();
      if (p && p.then) p.then(() => {
        // 暂停再播放时 canplay 不会二次触发，这里主动把音量淡回来
        if (playing && mode === 'tracks' && !fallback && trackOK) fadeTo(trackAudio, trackVol(), .45);
      }).catch(() => toast('浏览器要求先点一下页面，再点 ♫ 就好'));
    }
    function pause() {
      playing = false; stopGenerated();
      if (ctx) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + .35);
      }
      if (fileAudio) fileAudio.pause();
      if (trackAudio) fadeTo(trackAudio, 0, .3, () => trackAudio.pause());
      setPlaying(false); savePref(false);
    }
    function setMood(m) {
      if (!SCORES[m] || mood === m) return;
      mood = m; gen++; fadeOld(); applyScore(true);
      if (mode === 'tracks') {
        stopGenerated();
        prepareTrack(m, playing);          // 换心情 = 换歌
      } else if (mode === 'generated' && playing && ctx) {
        bar = 0; nextBar = ctx.currentTime + .12;
        const S = SCORES[m];
        voice(S.root + S.chords[0][0] + S.octave, ctx.currentTime + .06, S, S.amp * .6);
        tick();
      }
      renderTitle();
      const dock = $('#bgmDock');
      dock.classList.remove('swapping'); void dock.offsetWidth; dock.classList.add('swapping');
      setTimeout(() => dock.classList.remove('swapping'), 750);
    }
    function setVolume(v) {
      pref.volume = clamp(Number(v) || 0, 0, 100);
      if (master && ctx) master.gain.setTargetAtTime(playing && (mode === 'generated' || fallback) ? vol() : 0, ctx.currentTime, .15);
      if (fileAudio) fileAudio.volume = pref.volume / 100 * .85;
      if (trackAudio && !fadeTimer) trackAudio.volume = trackVol();
      try { localStorage.setItem(PREF, JSON.stringify(pref)); } catch (e) { }
    }
    function useFile(file) {
      if (!/^audio\//.test(file.type) && !/\.(mp3|wav|ogg|m4a|flac|aac)$/i.test(file.name)) { toast('请选择音乐文件（mp3 / wav / m4a 等）'); return; }
      stopGenerated();
      if (trackAudio) { fadeTo(trackAudio, 0, .2, () => trackAudio.pause()); }
      if (fileAudio) { fileAudio.pause(); URL.revokeObjectURL(fileAudio.src); }
      playing = false;
      fileAudio = new Audio(); fileAudio.loop = true; fileAudio.volume = pref.volume / 100 * .85;
      fileAudio.src = URL.createObjectURL(file);
      fileName = file.name.replace(/\.[^.]+$/, '');
      mode = 'file'; renderTitle();
      fileAudio.play().then(() => { playing = true; setPlaying(true); savePref(true); })
        .catch(() => { setPlaying(false); toast('文件已选好，点 ♫ 开始播放'); });
    }
    function resetToTracks() {
      if (fileAudio) { fileAudio.pause(); fileAudio.src = ''; fileAudio = null; }
      mode = 'tracks'; fileName = ''; playing = false;
      setPlaying(false); prepareTrack(mood, false); renderTitle(); start();
    }
    function initBGM() {
      $('#bgmVolume').value = pref.volume;
      prepareTrack(mood, false);       // 先把当前心情的曲目准备好，不自动出声
      renderTitle();
      $('#bgmToggle').addEventListener('click', () => playing ? pause() : start());
      $('#bgmVolume').addEventListener('input', (e) => setVolume(e.target.value));
      $('#bgmFileBtn').addEventListener('click', () => $('#bgmFile').click());
      $('#bgmReset').addEventListener('click', resetToTracks);
      $('#bgmListBtn').addEventListener('click', () => {
        const box = $('#jukebox');
        box.classList.toggle('hidden');
        if (!box.classList.contains('hidden')) { $('#comfortCard').classList.add('hidden'); renderJuke(); }
      });
      $('#jukeClose').addEventListener('click', () => $('#jukebox').classList.add('hidden'));
      $('#bgmFile').addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0]; if (f) useFile(f); e.target.value = '';
      });
      // 上次在播放时，浏览器要求用户手势才能出声，首次交互自动续播
      if (pref.on) {
        const once = (e) => {
          const onToggle = e.target && e.target.closest && e.target.closest('#bgmToggle');
          document.removeEventListener('pointerdown', once); document.removeEventListener('keydown', once);
          if (!onToggle && !playing) start();
        };
        document.addEventListener('pointerdown', once); document.addEventListener('keydown', once);
      }
    }
    return { initBGM, setMood };
  })();

  /* ── 绑定 ── */
  function init() {
    const now = new Date();
    const week = ['日', '一', '二', '三', '四', '五', '六'][now.getDay()];
    $('#todayLabel').textContent = `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日 · 星期${week}`;
    buildMotes();
    BGM.initBGM();
    syncFromState();

    $$('.mood').forEach((b) => b.addEventListener('click', () => selectMood(b.dataset.mood)));
    $('#entryText').addEventListener('input', updateShapeHint);
    $('#entryText').addEventListener('keydown', (e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') plant(); });
    $('#plantBtn').addEventListener('click', plant);
    $('#promptShuffle').addEventListener('click', () => { promptIdx++; renderPrompt(); });
    $('#promptUse').addEventListener('click', () => {
      const ta = $('#entryText'), q = PROMPTS[promptIdx % PROMPTS.length];
      ta.placeholder = q + '\n顺着这个问题写一句就好……';
      ta.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => ta.focus(), 320);
      toast('问题已放进输入框，顺着写一句就好');
    });
    $('#backBtn').addEventListener('click', revive);
    $('#demoBtn').addEventListener('click', demo);
    $('#witherDemoBtn').addEventListener('click', () => {
      state.previewWither = !state.previewWither; save(); renderGarden();
      toast(state.previewWither ? '这是「离开几天」的样子，写一句「我回来了」就能点亮' : '花园恢复啦');
    });
    $('#clearBtn').addEventListener('click', () => {
      if (!state.entries.length) { toast('花园本来就是空的 🌱'); return; }
      if (!confirm('确定清空屏幕上的花园吗？D 盘里已自动保存的记录不会被删除，下次打开会读回来；要彻底删除请手动删除 D 盘的「心事花园-记录.json」。')) return;
      state.entries = []; state.lastVisit = today(); state.previewWither = false; save();
      newFlower(); renderGarden(); toast('屏幕上的花已清空；D 盘记录仍保留，下次打开会读回');
    });
    $('#bottleMore').addEventListener('click', addBottle);
    $('#letterClose').addEventListener('click', () => { activeBottle = null; $('#bottleLetter').classList.add('hidden'); renderBottles(); });
    $('#letterCopy').addEventListener('click', () => {
      const t = $('#letterText').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(() => toast('这句话留住了 ✦')).catch(() => toast('浏览器不允许复制，可以选中文字自己存下来'));
      } else toast('浏览器不允许复制，可以选中文字自己存下来');
    });
    $('#letterWrite').addEventListener('click', () => {
      $('#entryText').scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => $('#entryText').focus(), 340);
      toast('顺着刚才那句话，再写一朵吧');
    });
    $('#bellBtn').addEventListener('click', comfort);
    $('#comfortClose').addEventListener('click', () => $('#comfortCard').classList.add('hidden'));
    $('#comfortAnother').addEventListener('click', comfort);
    $('#openGreenhouse').addEventListener('click', openGH);
    $$('[data-close]').forEach((el) => el.addEventListener('click', closeGH));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeGH(); $('#comfortCard').classList.add('hidden'); $('#jukebox').classList.add('hidden');
        $('#bottleLetter').classList.add('hidden'); activeBottle = null;
      }
    });
    $('#prevMonth').addEventListener('click', () => { gh.m--; if (gh.m < 1) { gh.m = 12; gh.y--; } renderGreenhouse(); });
    $('#nextMonth').addEventListener('click', () => {
      const cur = new Date(); if (gh.y === cur.getFullYear() && gh.m === cur.getMonth() + 1) return;
      gh.m++; if (gh.m > 12) { gh.m = 1; gh.y++; } renderGreenhouse();
    });
    $('#exportBtn').addEventListener('click', exportBouquet);
    $('#autoSyncBtn').addEventListener('click', () => AutoSync.connect());
    const sw = $('#syncRetry'); if (sw) sw.addEventListener('click', () => AutoSync.retry());
    const sb = $('#syncBackup'); if (sb) sb.addEventListener('click', exportBackup);
    $('#backupBtn').addEventListener('click', exportBackup);
    $('#importBtn').addEventListener('click', () => $('#importFile').click());
    $('#importFile').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importBackup(f);
      e.target.value = '';
    });
    AutoSync.start();
  }
  init();
})();
