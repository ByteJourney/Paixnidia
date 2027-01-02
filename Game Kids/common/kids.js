'use strict';
/* Shared toolbox of all the Game Kids games: storage, sound, voice, scenery, rewards */
const K = (() => {
  const store = {
    get(k, d) { try { const v = localStorage.getItem('gamekids.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('gamekids.' + k, JSON.stringify(v)); } catch { } }
  };
  const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const el = (tag, cls, parent, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; if (parent) parent.append(e); return e; };
  const btn = (cls, parent, html, label, fn) => { const b = el('button', cls, parent, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.onclick = e => { wake(); fn(e); }; return b; };
  const urls = {};
  const src = n => urls[n] || (urls[n] = URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="256" height="256" viewBox="0 0 32 32">' + PICS[n] + '</svg>'], { type: 'image/svg+xml' })));
  const pic = (n, cls, parent) => { const i = el('img', cls, parent); if (!PICS[n]) console.error('no picture ' + n); i.src = src(n); i.alt = ''; i.draggable = false; return i; };

  /* ---------- sound ---------- */
  let ac, out, sfxBus, voiceBus, musicBus, room, soundOn = store.get('sound', true), musicOn = store.get('music', true);
  function wake() {
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ac = new C({ latencyHint: 'interactive' });
      const comp = ac.createDynamicsCompressor(); comp.threshold.value = -12; comp.connect(ac.destination);
      out = ac.createGain(); out.connect(comp);
      const bus = v => { const g = ac.createGain(); g.gain.value = v; g.connect(out); return g; };
      sfxBus = bus(soundOn ? .55 : 0); voiceBus = bus(soundOn ? 1.15 : 0); musicBus = bus(musicOn ? .2 : 0);
      room = ac.createConvolver(); const n = ac.sampleRate * .9 | 0, b = ac.createBuffer(2, n, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; }
      room.buffer = b; const wet = ac.createGain(); wet.gain.value = .16; room.connect(wet); wet.connect(out);
      tune();
    }
    if (ac.state !== 'running' && !document.hidden) ac.resume().catch(() => { });
  }
  document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend() : ac.resume().catch(() => { }); });
  /* one soft note; h = the overtones that give it its colour */
  function note(f, { at = 0, d = .4, v = .5, type = 'sine', to, bus = sfxBus, h = [[1, 1]], a = .006 } = {}) {
    if (!ac) return; const t = ac.currentTime + at, g = ac.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    g.connect(bus); if (bus === sfxBus && soundOn) g.connect(room);
    for (const [m, q] of h) {
      const o = ac.createOscillator(), k = ac.createGain(); o.type = type; k.gain.value = q; o.frequency.setValueAtTime(f * m, t);
      if (to) o.frequency.exponentialRampToValueAtTime(to * m, t + d * .8); o.connect(k); k.connect(g); o.start(t); o.stop(t + d + .05);
    }
  }
  function noise({ at = 0, d = .15, v = .4, f = 1200, to, q = 1, type = 'bandpass' } = {}) {
    if (!ac) return; const t = ac.currentTime + at, n = ac.sampleRate * d | 0, b = ac.createBuffer(1, n, ac.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(), l = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; l.type = type; l.Q.value = q; l.frequency.setValueAtTime(f, t); if (to) l.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(l); l.connect(g); g.connect(sfxBus); s.start(t);
  }
  const BELL = [[1, 1], [2, .35], [3, .18], [4.2, .08]], WOOD = [[1, 1], [3.9, .22], [9, .05]];
  const sfx = {
    tap() { note(620, { d: .12, v: .35, h: WOOD }); },
    pop() { const f = 500 + rnd(300); note(f, { d: .13, v: .7, to: f * 2.4 }); noise({ d: .06, v: .5, f: 2200 }); },
    good() { [659, 784, 1047].forEach((f, i) => note(f, { at: i * .08, d: .5, v: .4, h: BELL })); },
    no() { note(260, { d: .22, v: .45, to: 200, h: WOOD }); note(210, { at: .13, d: .28, v: .4, to: 165, h: WOOD }); },
    star(i) { note([784, 988, 1319][i % 3], { d: .8, v: .45, h: BELL }); noise({ d: .3, v: .07, f: 6000, to: 9000 }); },
    win() { [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => note(f, { at: i * .11, d: i > 5 ? 1.3 : .45, v: .4, h: BELL })); [262, 392, 523].forEach(f => note(f, { at: .66, d: 1.4, v: .22, type: 'triangle' })); },
    flip() { noise({ d: .1, v: .25, f: 900, to: 2600 }); note(440, { d: .09, v: .2, h: WOOD }); },
    slide() { noise({ d: .14, v: .2, f: 500, to: 900 }); },
    snap() { note(330, { d: .12, v: .6, h: WOOD }); note(660, { at: .05, d: .25, v: .35, h: BELL }); },
    whoosh() { noise({ d: .5, v: .35, f: 300, to: 2400, q: .8 }); },
    water() { for (let i = 0; i < 9; i++) note(300 + rnd(500), { at: i * .07, d: .12, v: .22, to: 700 + rnd(600) }); },
    coin() { note(1568, { d: .12, v: .3, h: BELL }); note(2093, { at: .06, d: .5, v: .3, h: BELL }); },
    choo() { [0, .32].forEach((a, i) => [311, 370, 466].forEach(f => note(f, { at: a, d: i ? .7 : .26, v: .22, type: 'triangle', a: .03 }))); for (let i = 0; i < 8; i++) noise({ at: 1 + i * .17, d: .12, v: .22, f: 420, q: .6 }); },
    beep(f = 700) { note(f, { d: .1, v: .25, type: 'triangle' }); },
    motor() { note(70, { d: .8, v: .5, type: 'sawtooth', to: 190 }); noise({ d: .8, v: .15, f: 200, to: 700 }); [523, 659].forEach((f, i) => note(f, { at: .1 + i * .16, d: .14, v: .2, type: 'square' })); },
    sing(f, d = .5) { /* a round "la" for the choir */ note(f, { d, v: .42, a: .03, type: 'triangle', h: [[1, 1], [2, .5], [3, .22], [1.006, .5]] }); }
  };
  /* a quiet music box that never plays exactly the same phrase twice */
  const CH = [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]];
  function tune() {
    let bar = 0, next = ac.currentTime + .4; const base = pick([261.6, 293.7, 246.9]), st = s => base * 2 ** (s / 12), beat = .36;
    (function loop() {
      if (next < ac.currentTime - .5) next = ac.currentTime + .1;
      while (next < ac.currentTime + 1.2) {
        const c = CH[bar % 4], at = next - ac.currentTime;
        if (musicOn && at > 0) {
          note(st(c[0]) / 2, { at, d: beat * 7, v: .5, bus: musicBus, type: 'triangle' });
          for (let i = 0; i < 8; i++) if (i % 2 === 0 || Math.random() < .35) note(st(pick(c) + (Math.random() < .5 ? 12 : 0)), { at: at + i * beat / 1, d: .9, v: i ? .34 : .5, bus: musicBus, h: BELL });
        }
        next += beat * 8; bar++;
      }
      setTimeout(loop, 400);
    })();
  }
  /* ---------- voice: recorded phrases, kept in voice/<game>.js ---------- */
  const heard = {}; let turn = 0, speaking = null;
  async function clip(t) {
    if (heard[t]) return heard[t]; const V = window.VOICE || {}; if (!V[t]) { console.error('no voice: ' + t); return null; }
    const s = atob(V[t]), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return heard[t] = await new Promise(r => { const p = ac.decodeAudioData(b.buffer, r, () => r(null)); if (p && p.catch) p.catch(() => r(null)); });
  }
  function hush() { turn++; if (speaking) { try { speaking.stop(); } catch { } speaking = null; } }
  /* says the phrases one after the other; a newer call cuts the older one. Resolves true if it was not cut */
  async function say(...list) {
    hush(); const me = turn; if (!ac) return true;
    if (!soundOn) { await wait(350); return me === turn; }
    musicBus.gain.setTargetAtTime(musicOn ? .07 : 0, ac.currentTime, .1);
    for (const t of list) {
      const b = await clip(t); if (me !== turn) return false; if (!b) continue;
      const s = ac.createBufferSource(); s.buffer = b; s.connect(voiceBus); s.start(); speaking = s;
      await wait(b.duration * 1000 + 60); if (me !== turn) return false;
    }
    speaking = null; musicBus.gain.setTargetAtTime(musicOn ? .2 : 0, ac.currentTime, .5); return true;
  }
  const CHEER = ['Μπράβο!', 'Τέλεια!', 'Πολύ ωραία!'];
  const cheer = (...more) => say(pick(CHEER), ...more);

  /* ---------- sparks and confetti ---------- */
  const COL = ['#ff5d7a', '#ffc933', '#4cc9f0', '#62d26f', '#b57bff', '#ff9f43']; let fx, g2, parts = [], running = false, last = 0;
  function canvas() {
    if (!fx) { fx = el('canvas', '', document.body); fx.id = 'fx'; g2 = fx.getContext('2d'); }
    const r = Math.min(devicePixelRatio || 1, 2), w = innerWidth * r | 0, h = innerHeight * r | 0; if (fx.width !== w || fx.height !== h) { fx.width = w; fx.height = h; } g2.setTransform(r, 0, 0, r, 0, 0);
  }
  function run() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); } }
  function tick(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t; g2.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => (p.l -= dt) > 0 && p.y < innerHeight + 40);
    for (const p of parts) {
      p.vy += p.g * dt; p.vx *= 1 - p.k * dt; p.vy *= 1 - p.k * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.s * dt;
      g2.save(); g2.globalAlpha = Math.min(1, p.l * 2.5); g2.translate(p.x, p.y); g2.rotate(p.r); g2.fillStyle = p.c;
      if (p.flat) { g2.scale(1, Math.cos(p.r * 2.3)); g2.fillRect(-p.z / 2, -p.z / 3, p.z, p.z * .66); } else { g2.beginPath(); g2.arc(0, 0, p.z / 2 * Math.min(1, p.l * 2), 0, 7); g2.fill(); }
      g2.restore();
    }
    if (parts.length) requestAnimationFrame(tick); else { running = false; g2.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function burst(x, y, colors = COL, n = 18, power = 340) {
    canvas(); for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, v = power * (.3 + Math.random() * .7); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, g: 620, k: 1.6, l: .5 + Math.random() * .4, z: 7 + Math.random() * 12, r: 0, s: 0, c: pick([].concat(colors)) }); } run();
  }
  const burstAt = (e, c, n) => { const r = e.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, c, n); };
  function confetti() {
    canvas(); for (let i = 0; i < 110; i++) parts.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .6, vx: rnd(120) - 60, vy: 120 + rnd(160), g: 90, k: .25, l: 4, z: 9 + rnd(9), r: Math.random() * 6, s: rnd(10) - 5, c: pick(COL), flat: 1 }); run();
  }
  /* ---------- scenery ---------- */
  const S = {
    meadow: { sky: ['#56bdf5', '#d6f3ff'], hills: ['#a9e07a', '#7fce5a', '#57b64a'], clouds: 3, sun: 1, pics: [['deciduous-tree', 2, 22, 24], ['deciduous-tree', 84, 24, 20], ['tulip', 5, 3, 9], ['sunflower', 91, 4, 12], ['blossom', 80, 2, 7]] },
    sky: { sky: ['#4bb4f4', '#c9efff'], hills: ['#b5e58b', '#84d162'], low: 1, clouds: 5, sun: 1, pics: [['house-with-garden', 82, 7, 14], ['deciduous-tree', 3, 6, 15]] },
    room: { sky: ['#ffd9a8', '#ffeccf'], hills: ['#e5a86d'], flat: 1, dots: '#ffffff66', pics: [['teddy-bear', 3, 3, 17], ['books', 86, 3, 14]] },
    paper: { sky: ['#c7b8ff', '#ffd6ec'], hills: [], dots: '#ffffff55', pics: [] },
    beach: { sky: ['#37b6ea', '#c6f4ff'], hills: ['#35b8d6', '#f6dd9c', '#ecca7b'], clouds: 3, sun: 1, pics: [['palm-tree', 1, 16, 28], ['spiral-shell', 90, 3, 8], ['sailboat', 76, 27, 12], ['crab', 8, 3, 9]] },
    school: { sky: ['#7bd5c3', '#d9f7ea'], hills: ['#3e9b86'], flat: 1, dots: '#ffffff44', pics: [['pencil', 3, 4, 13], ['backpack', 87, 3, 14]] },
    rail: { sky: ['#62c3f7', '#e2f6ff'], hills: ['#a8d8a0', '#8fd163', '#6bbd4c'], clouds: 4, sun: 1, pics: [['evergreen-tree', 2, 24, 20], ['evergreen-tree', 90, 25, 17]] },
    night: { sky: ['#2b2a78', '#9a5bb8'], hills: ['#3a3a86', '#2c6b5c', '#22564c'], stars: 40, moon: 1, pics: [['evergreen-tree', 2, 17, 25], ['evergreen-tree', 86, 19, 21], ['mushroom', 9, 4, 9]] },
    garden: { sky: ['#ffc98f', '#fff1c9'], hills: ['#b9dc7d', '#8cc65a', '#a9744a'], clouds: 2, pics: [['deciduous-tree', 88, 24, 20], ['house-with-garden', 1, 25, 20], ['mushroom', 92, 3, 8]] },
    space: { sky: ['#15113f', '#4c2f8f'], hills: ['#5b46a8', '#7a5cc9'], stars: 70, pics: [['ringed-planet', 82, 66, 20], ['flying-saucer', 4, 60, 14], ['rocket', 90, 8, 12]] },
    city: { sky: ['#5cb9f2', '#dff3ff'], hills: ['#9fb4cf', '#7c93b3', '#6e7787'], town: 1, clouds: 3, sun: 1, pics: [['deciduous-tree', 1, 8, 16], ['deciduous-tree', 90, 8, 15]] },
    market: { sky: ['#ff9d7a', '#ffe0b0'], hills: ['#d98a56', '#b86c40'], flat: 1, dots: '#ffffff33', pics: [] }
  };
  function scene(name) {
    const s = S[name], box = el('div', 'scene'); document.body.prepend(box); const H = s.hills.length; let hills = '', extra = '';
    s.hills.forEach((c, i) => {
      if (s.flat) { hills += `<rect y="${820 + i * 70}" width="1600" height="300" fill="${c}"/><rect y="${820 + i * 70}" width="1600" height="10" fill="#fff4"/>`; return; }
      const y = (s.low ? 860 : 690) + i * (s.low ? 60 : 95), a = [70, -50, 40][i], x = [0, 220, 90][i];
      hills += `<path d="M-400 1000V${y}C${-100 + x} ${y - a * 1.6} ${260 + x} ${y - a * 1.4} ${520 + x} ${y}S${1060 + x} ${y + a * 1.3} ${1320 + x} ${y}S1900 ${y - a} 2100 ${y}V1000Z" fill="${c}"/><path d="M-400 ${y}C${-100 + x} ${y - a * 1.6} ${260 + x} ${y - a * 1.4} ${520 + x} ${y}S${1060 + x} ${y + a * 1.3} ${1320 + x} ${y}S1900 ${y - a} 2100 ${y}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="7"/>`;
    });
    if (s.town) for (let i = 0; i < 16; i++) { const h = 110 + (i * 67) % 150, x = i * 104 - 20; extra += `<rect x="${x}" y="${720 - h}" width="92" height="400" rx="8" fill="${['#c9a7e8', '#f7b7a3', '#a9d3ef', '#f5d98b'][i % 4]}"/>`; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) extra += `<rect x="${x + 14 + c * 25}" y="${740 - h + r * 38}" width="14" height="20" rx="3" fill="#fff9"/>`; }
    if (s.sun) extra += '<circle cx="1330" cy="170" r="200" fill="#fff6c2" opacity=".35"/><circle cx="1330" cy="170" r="130" fill="#fff0a0" opacity=".55"/><circle cx="1330" cy="170" r="82" fill="#ffdc4a"/>';
    if (s.moon) extra += '<circle cx="1280" cy="190" r="150" fill="#fff6d0" opacity=".16"/><circle cx="1280" cy="190" r="78" fill="#fff2c4"/><circle cx="1255" cy="175" r="15" fill="#eadba0"/><circle cx="1305" cy="215" r="21" fill="#eadba0"/>';
    box.innerHTML = `<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${s.sky[0]}"/><stop offset="1" stop-color="${s.sky[1]}"/></linearGradient>${s.dots ? `<pattern id="dt" width="80" height="80" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="8" fill="${s.dots}"/><circle cx="60" cy="60" r="8" fill="${s.dots}"/></pattern>` : ''}</defs><rect width="1600" height="1000" fill="url(#sk)"/>${s.dots ? '<rect width="1600" height="1000" fill="url(#dt)"/>' : ''}${extra}${hills}</svg>`;
    for (let i = 0; i < (s.stars || 0); i++) { const t = el('i', 'tw', box), z = 2 + rnd(4); t.style.cssText = `left:${rnd(100)}%;top:${rnd(68)}%;width:${z}px;height:${z}px;animation-delay:-${rnd(30) / 10}s`; }
    for (let i = 0; i < (s.clouds || 0); i++) { const c = el('div', 'cloud', box, '<svg viewBox="0 0 120 60" style="position:static;height:auto"><path opacity=".92" d="M25 55a18 18 0 0 1-2-36 26 26 0 0 1 48-6 21 21 0 0 1 30 15 14 14 0 0 1-3 27z"/></svg>'); c.style.top = 4 + i * 9 % 34 + '%'; c.style.width = 20 + i * 13 % 18 + 'vmin'; c.style.animationDelay = -i * 23 - 9 + 's'; }
    for (const [n, x, y, z] of s.pics) { const p = pic(n, '', box); p.style.cssText = `left:${x}%;bottom:${y}%;width:${z}vmin;height:${z}vmin;${x > 50 ? 'left:auto;right:' + Math.max(0, 100 - x - z * .6) + '%' : ''}`; }
  }

  /* ---------- frame of every game ---------- */
  const IC = {
    home: '<svg viewBox="0 0 24 24"><path d="M3.5 11.5 12 4l8.5 7.5" fill="none" stroke="#f2557f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 11.5V20h12v-8.500L12 6.500z" fill="#ffc933"/><rect x="10" y="14" width="4" height="6" rx="1" fill="#a5632a"/></svg>',
    sound: '<svg viewBox="0 0 24 24"><path d="M4 9.500h3.500L13 5v14l-5.500-4.500H4z" fill="#3486ee" stroke="#3486ee" stroke-width="2" stroke-linejoin="round"/><path d="M16.500 9a4.500 4.500 0 0 1 0 6M18.800 6.500a8 8 0 0 1 0 11" fill="none" stroke="#3486ee" stroke-width="2.200" stroke-linecap="round"/></svg>',
    music: '<svg viewBox="0 0 24 24"><path d="M9 17V6l10-2v11" fill="none" stroke="#a25bf0" stroke-width="2.600" stroke-linejoin="round"/><circle cx="6.800" cy="17" r="3" fill="#a25bf0"/><circle cx="16.800" cy="15" r="3" fill="#a25bf0"/></svg>',
    ask: '<svg viewBox="0 0 24 24"><path d="M8 9a4 4 0 1 1 5.500 3.700c-1.100.5-1.500 1.100-1.500 2.300" fill="none" stroke="#2fb655" stroke-width="3.200" stroke-linecap="round"/><circle cx="12" cy="19" r="1.900" fill="#2fb655"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M7 5v14l12-7z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M4 12h14M12.500 6l6 6-6 6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    again: '<svg viewBox="0 0 24 24"><path d="M19 12a7 7 0 1 1-2.200-5.100M17.500 3v4.500H13" fill="none" stroke="#3486ee" stroke-width="3.300" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="#f2557f" stroke-width="4" stroke-linecap="round"/></svg>'
  };
  let G, stage, lvBtn;
  function switches(bar) {
    const m = btn('rb' + (musicOn ? '' : ' off'), bar, IC.music, 'Μουσική', () => { musicOn = !musicOn; store.set('music', musicOn); m.classList.toggle('off', !musicOn); if (ac) musicBus.gain.setTargetAtTime(musicOn ? .2 : 0, ac.currentTime, .1); });
    const s = btn('rb' + (soundOn ? '' : ' off'), bar, IC.sound, 'Ήχος και φωνή', () => { soundOn = !soundOn; store.set('sound', soundOn); s.classList.toggle('off', !soundOn); if (ac) { sfxBus.gain.value = soundOn ? .55 : 0; voiceBus.gain.value = soundOn ? 1.15 : 0; } if (soundOn) sfx.good(); else hush(); });
  }
  /* o: id, title, hero, scene, ask() says the instructions, levels, play(level) */
  function game(o) {
    G = o; G.lv = o.levels ? Math.min(o.levels, store.get('at.' + o.id, 1)) : 1; document.title = o.title + ' – Game Kids'; scene(o.scene);
    const bar = el('div', 'bar', document.body); btn('rb', bar, IC.home, 'Όλα τα παιχνίδια', () => { location.href = '../index.html'; }); el('h1', '', bar, o.title);
    if (o.levels) lvBtn = btn('rb lv', bar, '', 'Διάλεξε πίστα', levels);
    btn('rb', bar, IC.ask, 'Τι κάνω;', () => G.ask()); switches(bar);
    stage = el('main', '', document.body); stage.id = 'stage'; showLv();
    const ov = el('div', 'over', document.body), c = el('div', 'card', ov); pic(o.hero, 'hero', c); el('h2', '', c, o.title); if (o.text) el('p', '', c, o.text);
    const b = btn('big', c, IC.play + '<span>Παίξε</span>', 'Παίξε', () => { ov.remove(); sfx.good(); G.play(G.lv); }); b.focus({ preventScroll: true });
    if (o.ready) o.ready(stage);
    return stage;
  }
  function showLv() { if (lvBtn) lvBtn.textContent = 'Πίστα ' + G.lv; }
  function go(n) { G.lv = n; store.set('at.' + G.id, n); showLv(); G.play(n); }
  function levels() {
    hush(); const ov = el('div', 'over', document.body), c = el('div', 'card', ov), won = store.get('won.' + G.id, {}); el('h2', '', c, 'Διάλεξε πίστα'); const g = el('div', 'grid', c);
    for (let i = 1; i <= G.levels; i++) btn(i === G.lv ? 'now' : '', g, i + '<small>' + '★'.repeat(won[i] || 0) + '</small>', 'Πίστα ' + i, () => { ov.remove(); sfx.tap(); go(i); });
    btn('rb', c, IC.close, 'Κλείσιμο', () => ov.remove());
  }
  /* the prize. n = 1 to 3 stars */
  async function win(n, { key = G.lv, text } = {}) {
    const won = store.get('won.' + G.id, {}); won[key] = Math.max(won[key] || 0, n); store.set('won.' + G.id, won);
    sfx.win(); confetti(); cheer('Τα κατάφερες!'); await wait(700);
    const ov = el('div', 'over', document.body), c = el('div', 'card', ov); pic(pick(['party-popper', 'trophy', G.hero]), 'hero', c);
    const st = el('div', 'stars', c); for (let i = 0; i < 3; i++) { const s = pic('glowing-star', i < n ? 'on' : '', st); s.style.animationDelay = .25 + i * .3 + 's'; if (i < n) setTimeout(() => sfx.star(i), 300 + i * 300); }
    el('h2', '', c, text || ['Μπράβο!', 'Πολύ ωραία!', 'Τέλεια!'][n - 1]); const r = el('div', 'row', c);
    btn('big white', r, IC.again, 'Ξανά', () => { ov.remove(); G.play(G.lv); });
    btn('big', r, IC.next + '<span>Συνέχεια</span>', 'Συνέχεια', () => { ov.remove(); if (G.levels) go(G.lv % G.levels + 1); else G.play(++G.lv); });
  }
  /* finger or mouse: start(x,y) move(dx,dy) end(dx,dy,x,y) */
  function drag(e, h) {
    let id = null, x0, y0; e.style.touchAction = 'none';
    e.addEventListener('pointerdown', p => { if (id !== null || p.button) return; if (h.start && h.start(p.clientX, p.clientY) === false) return; id = p.pointerId; x0 = p.clientX; y0 = p.clientY; try { e.setPointerCapture(id); } catch { } p.preventDefault(); });
    e.addEventListener('pointermove', p => { if (p.pointerId === id) h.move(p.clientX - x0, p.clientY - y0, p.clientX, p.clientY); });
    const end = p => { if (p.pointerId === id) { id = null; h.end(p.clientX - x0, p.clientY - y0, p.clientX, p.clientY); } };
    e.addEventListener('pointerup', end); e.addEventListener('pointercancel', end);
  }
  const shake = e => { e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); };
  const jump = e => { e.classList.remove('jump'); void e.offsetWidth; e.classList.add('jump'); };
  const resize = fn => new ResizeObserver(() => fn()).observe(stage);
  addEventListener('contextmenu', e => e.preventDefault()); addEventListener('pointerdown', wake, true);
  addEventListener('gesturestart', e => e.preventDefault());
  return { store, rnd, pick, shuffle, wait, el, btn, pic, src, wake, note, noise, sfx, say, hush, cheer, burst, burstAt, confetti, scene, switches, game, win, drag, shake, jump, resize, IC, COL };
})();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register(location.pathname.includes('/games/') ? '../sw.js' : 'sw.js').catch(() => { });
