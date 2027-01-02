/* ---------- the newer games in three dimensions ----------
   every scene gets the stage (i) of 3d.js and reads the same variables as the flat picture of its game.
   a place (x, y) of the board lies at i.X(x), i.Y(y); z looks out of the screen */
{
  const K = Deep.kit, { near, clamp, mix, ease, mesh, both } = K, TURN = Math.PI / 2;
  const plain = (i, art, more = {}) => new K.Std({ map: i.picture(art), roughness: .7, ...more });
  /* a flat picture that lies on the table and takes shadows */
  const floor = (i, art, more, z = 0, w = i.w, h = i.h, x = 0, y = 0) => i.add(new K.Plane(w, h), plain(i, art, more), [x, y, z], { cast: false });

  Deep.scenes.tavli = {
    eye: [0, -300], sway: .035, far: 1150, dark: .45,
    async build(i) {
      if (tall) i.eye[1] = -420;
      i.light({ top: '#ffe6c0', side: '#a5713f', floor: '#3a1a0c', bright: 2.7, sun: '#fff0d6', rim: '#ffb870', edge: .5, power: .75 });
      const art = K.paintOn(W, H, c => paintFloor(c), i.dense), plank = K.paintOn(256, 256, c => grain(c, 256, 256, '#8a4a20', '#6a3212', 9), 2);
      floor(i, art, { roughness: .62 });
      await K.breathe();
      const turnedPlank = K.paintOn(256, 256, c => { c.transform(0, 1, 1, 0, 0, 0); grain(c, 256, 256, '#8a4a20', '#6a3212', 9); }, 2);
      const wood = plain(i, plank, { roughness: .42, envMapIntensity: .8 }), upright = plain(i, turnedPlank, { roughness: .42, envMapIntensity: .8 }), at = (u, v) => { const [x, y] = xy(u, v); return [i.X(x), i.Y(y)]; };
      const bar = (u, v, a, b, high, mat = (a > b) !== tall ? wood : upright, z = 0) => { const [x, y] = at(u + a / 2, v + b / 2), g = tall ? K.box(b, a, high, 5) : K.box(a, b, high, 5); i.add(g, mat, [x, y, z + high / 2 - 2]); };
      const T = 30; bar(0, 0, L, RIM, T); bar(0, B - RIM, L, RIM, T); bar(0, 0, RIM, B, T); bar(L - RIM, 0, RIM, B, T); bar(MID - BAR / 2, RIM - 4, BAR, B - RIM * 2 + 8, T - 10); bar(L - RIM - TRAY - 6, 0, 12, B, T - 6); bar(L - RIM - TRAY, B / 2 - 12, TRAY, 24, T - 8);
      /* brass hinges */
      const gold = i.paint({ rough: .25, metal: .95 }); i.add(mesh([B * .2, B * .8].flatMap(v => { const [x, y] = at(MID, v); return [[tall ? K.box(56, 20, 5, 2) : K.box(20, 56, 5, 2), '#e0ac40', [x, y, T - 9]], ...[-17, 0, 17].map(d => [K.ball(3, 12), '#8a5a14', [x + (tall ? d : 0), y + (tall ? 0 : d), T - 6.5]])]; })), gold);
      const turned = K.lathe([[0, 5.3], [R * .2, 5.3], [R * .24, 4.4], [R * .36, 4.4], [R * .4, 5.5], [R * .62, 5.5], [R * .66, 4.5], [R * .74, 4.5], [R * .8, 5.7], [R * .93, 5.3], [R * .985, 3.6], [R * .985, -3.6], [R * .93, -5.3], [0, -5.3]].reverse(), i.phone ? 36 : 52).rotateX(TURN);
      const pieces = i.pool(turned, 30, i.paint({ rough: .26, coat: .7, env: .9 }));
      const pip = K.ball(1, 14), dots = [[1, [0, 0, 1]], [6, [0, 0, -1]], [2, [0, 1, 0]], [5, [0, -1, 0]], [3, [1, 0, 0]], [4, [-1, 0, 0]]];
      const die = i.pool(mesh([[K.box(42, 42, 42, 8, 4), '#fff8e6'], ...dots.flatMap(([n, d]) => PIPS6[n].map(([a, b]) => { const s = 11, p = d[2] ? [a * s, b * s, d[2] * 20.4] : d[1] ? [a * s, d[1] * 20.4, b * s] : [d[0] * 20.4, a * s, b * s], r = n === 1 ? 6.4 : 4.5; return [pip, n === 1 ? '#c01c2c' : '#17141c', p, [0, 0, 0], d[2] ? [r, r, 1.6] : d[1] ? [r, 1.6, r] : [1.6, r, r]]; }))]), 2, i.paint({ rough: .22, coat: .8 }));
      const FACE = { 1: [0, 0], 6: [Math.PI, 0], 2: [TURN, 0], 5: [-TURN, 0], 3: [0, -TURN], 4: [0, TURN] };
      const beam = i.lamp('#ffd9a0', 620, 1.3), ivory = i.tint('#fff3d8'), ebony = i.tint('#2c1c20'), blade = i.pool(K.slab(K.shape(s => { s.moveTo(-COLW * .46, 0); s.lineTo(0, LONG); s.lineTo(COLW * .46, 0); }), .6, 0), 12, new K.Basic({ transparent: true, opacity: .42, depthWrite: false, color: '#ffe27a' }), { cast: false, take: false, order: 2 });
      return {
        frame(t, v) {
          i.look(0, 0, v.shake); beam.position.set(0, i.h * .12, 330); beam.intensity = 420;
          pieces.begin();
          for (const c of chips) {
            const out = c.f >= 26, k = out ? near(Math.abs(c.x - c.X) + Math.abs(c.y - c.Y), 60, 4) : 0, up = 5.6 + c.z, can = movable(c);
            pieces.put(i.X(c.x), i.Y(c.y), mix(up, R * .62, k), tall ? 0 : k * TURN, tall ? k * TURN : 0, c.id * .7, 1, 1, 1, c.p ? ebony : ivory, can ? .12 + Math.sin(t * 4) * .06 : 0);
            if (can) i.spark(2, i.X(c.x), i.Y(c.y), up + 7, R * 1.16, R * 1.16, 0, i.tint('#ffe27a'), .75 + Math.sin(t * 4) * .25, .16);
          }
          pieces.end();
          blade.begin();
          if (held) for (const q of goals()) {
            if (q.f < 24) { const [x, y] = at(colU(colOf(q.f)), low(q.f) ? B - RIM : RIM); blade.put(x, y, 1, 0, 0, tall ? low(q.f) ? TURN : -TURN : low(q.f) ? 0 : Math.PI, 1, 1, 1, i.tint(q.over ? '#fff6b0' : '#ffd35a')); }
            i.spark(2, i.X(q.at[0]), i.Y(q.at[1]), q.at[2] + 9, R * (.8 + Math.sin(t * 6) * .08), R * (.8 + Math.sin(t * 6) * .08), 0, i.tint('#fff2a0'), 1, .2); i.halo(i.X(q.at[0]), i.Y(q.at[1]), 6, R * 1.7, '#ffd35a', .5);
          }
          blade.end();
          die.begin();
          for (const d of bones) if (d.seen) {
            const k = clamp(d.t, 0, 1), e = 1 - (1 - k) ** 3, x = d.from && k < 1 ? mix(d.from[0], d.x, e) : d.x, y = d.from && k < 1 ? mix(d.from[1], d.y, e) : d.y, up = Math.abs(Math.sin(k * 9.4)) * (1 - k) * 110, [a, b] = FACE[d.n], roll = (1 - e) * d.spin * 4;
            die.put(i.X(x), i.Y(y), 21.5 + up, a + roll, b + roll * .8, d.a + roll * .4, 1, 1, 1, d.used ? i.tint('#8a7a68') : null);
          }
          die.end();
          if (!i.phone) for (let k = 0; k < 9; k++) { const a = (k * .137 + t * .012) % 1; i.spark(0, (k * 197 % W) - W / 2, (a - .5) * H, 60 + k % 4 * 30, 4, 4, 0, i.tint('#ffdfa8'), .35 * Math.sin(a * 3.14)); }
          i.effects(v.box, 24);
        },
        hud: hudCount,
      };
    },
  };

  /* Ξερή and Αγωνία: a felt table and fifty-two real cards */
  const cardTable = {
    eye: [0, -240], sway: .03, far: 1200, dark: .5,
    async build(i) {
      i.light({ top: '#fff0d8', side: '#8a6a60', floor: '#2a1014', bright: 2.7, sun: '#fff2dc', rim: '#ffd9a0', edge: .4, power: .7 });
      floor(i, K.paintOn(W, H, c => paintTable(c, FELT, false), i.dense), { roughness: .95, color: '#d2cac6' }, -1);
      const rail = i.paint({ rough: .35, coat: .6, color: '#6a2f16' }), brass = i.paint({ rough: .25, metal: .95, color: '#e8bd60' }), e = 12;
      for (const [x, y, w, h] of [[0, H / 2, W, e], [0, -H / 2, W, e], [-W / 2, 0, e, H], [W / 2, 0, e, H]]) i.add(K.box(w + e, h + e, 24, 6), rail, [x, y, 4]);
      for (const [x, y, w, h] of [[0, H / 2 - 15, W - 30, 1.6], [0, 15 - H / 2, W - 30, 1.6], [15 - W / 2, 0, 1.6, H - 30], [W / 2 - 15, 0, 1.6, H - 30]]) i.add(K.brick(w, h, 1), brass, [x, y, -.4], { cast: false });
      await K.breathe();
      const THIN = 1.5, body = i.pool(K.box(1, 1, 1, .05, 2), 54, i.paint({ rough: .5, color: '#fdf8ec' })), front = i.decals(i.atlas([...faces, backArt], faces[0].width, faces[0].height), 54, { rough: .8, clear: true, order: 1 });
      const nests = i.pool(K.box(1, 1, 1, .2, 2), 24, i.paint({ rough: .3, metal: .9, color: '#e8c060' })), beam = i.lamp('#fff0d0', 900, 1.2); let prop = globalThis.props3?.(i);
      return {
        frame(t, v) {
          i.look(0, 0, v.shake); beam.position.set(0, H * .15, 380); beam.intensity = 480; nests.begin(); body.begin(); front.begin();
          for (const [x, y, s] of globalThis.nests?.() ?? []) for (const k of [-1, 1]) { nests.put(i.X(x) + k * (CW * s / 2 + 2), i.Y(y), -.2, 0, 0, 0, 1.6, CH * s, 1.4); nests.put(i.X(x), i.Y(y) + k * (CH * s / 2 + 2), -.2, 0, 0, 0, CW * s, 1.6, 1.4); }
          const list = showCards(), high = new Map();
          list.forEach((c, n) => {
            /* a pile grows only as high as the cards that really lie under this one */
            const cell = Math.round(c.X / 46) + ':' + Math.round(c.Y / 46), base = c.lift > .15 ? 6 : high.get(cell) ?? 0; high.set(cell, base + 1);
            const w = CW * c.s, h = CH * c.s, turn = c.f * Math.PI, z = .6 + (c.Y > H - CH * 1.1 || c.Y < CH * .6 ? n * .36 : base * (c.size < .8 ? .35 : .62)) + c.lift * 46 + Math.sin(turn) * w * .5 + (c.glow ? 4 + Math.sin(t * 4) * 2 : 0), lean = c.lift * -.12, n0 = Math.cos(turn), n1 = Math.sin(turn);
            const x = i.X(c.x), y = i.Y(c.y), glow = c.glow ? .1 + Math.sin(t * 5) * .06 : 0; body.put(x, y, z, lean, turn, -c.a, w, h, THIN, null, glow);
            const side = n0 > 0 ? 1 : -1, off = (THIN / 2 + .12) * side; front.cell(side > 0 ? c.id : 52, x + n1 * off * Math.cos(-c.a), y + n1 * off * Math.sin(-c.a), z + n0 * off, lean, side > 0 ? turn : turn + Math.PI, -c.a, w, h, 1, null, glow);
            if (c.glow) i.halo(x, y, z - 3, h * .72, '#ffd35a', .42);
          });
          nests.end(); body.end(); front.end(); prop?.(t, v);
          if (!i.phone) for (let k = 0; k < 10; k++) { const a = (k * .137 + t * .012) % 1; i.spark(0, (k * 197 % W) - W / 2, (a - .5) * H, 60 + k % 4 * 30, 4, 4, 0, i.tint('#ffdfa8'), .3 * Math.sin(a * 3.14)); }
          i.effects(v.box, 30);
        },
        hud: () => counts(),
      };
    },
  };
  Deep.scenes.xeri = cardTable; Deep.scenes.agonia = cardTable;

  Deep.scenes.sudoku = {
    eye: [0, -210], sway: .035, far: 1000, dark: .5,
    async build(i) {
      i.light({ top: '#e8ecff', side: '#6a78b8', floor: '#1a2050', bright: 2.7, sun: '#fff2e0', rim: '#ffb8d8', edge: .6, power: .8 });
      floor(i, K.paintOn(600, 600, paintTray, i.dense), { roughness: .6 }, -6);
      const wood = i.paint({ rough: .32, coat: .7, color: '#3c4690' }), e = EDGE - 2; for (const [x, y, w, h] of [[0, 300 - e / 2, 600, e], [0, e / 2 - 300, 600, e], [e / 2 - 300, 0, e, 600], [300 - e / 2, 0, e, 600]]) i.add(K.box(w, h, 24, 5), wood, [x, y, 2]);
      await K.breathe();
      const font = "900 74px 'Segoe UI',system-ui,-apple-system,Roboto,sans-serif", nine = [...'123456789'], inks = ['#2a2440', '#3444c0', '#c41f3a', '#4a5488'], look = Object.fromEntries(Object.entries(TINT).map(([k, c]) => [k, i.tint(c)]));
      const tiles = i.pool(K.box(CELL - 5, CELL - 5, 15, 7, 4), 81, i.paint({ rough: .62, env: .55 })), words = i.decals(i.atlas(inks.flatMap(c => K.letters(i, nine, c, null, 96, font)), 192, 192), 420, { rough: .55 }), beam = i.lamp('#fff0d8', 560, 1.3), lift = new Float32Array(81);
      return {
        frame(t, v) {
          i.look(0, 0, v.shake); beam.position.set(-60, 120, 300); beam.intensity = 120; tiles.begin(); words.begin(); const now = sel >= 0 ? S.grid[sel] : 0;
          for (let n = 0; n < 81; n++) {
            const [x, y] = place(n), k = lookOf(n), up = (k === 'sel' ? 9 : k === 'same' ? 3 : 0) + (pop[n] < .45 ? Math.sin(pop[n] / .45 * 3.14) * 34 : 0), dx = shakeAt[n] < .4 ? Math.sin(shakeAt[n] * 50) * 6 * (1 - shakeAt[n] / .4) : 0; lift[n] += (up - lift[n]) * (calm ? 1 : 1 - Math.exp(-i.dt * 20));
            let wave = 0; for (const w of waves) { const d = Math.hypot(x - w.x, y - w.y) - 24 - w.t * (w.kind ? 420 : 120); wave += Math.exp(-d * d / 900) * 16 * (1 - w.t); }
            const z = lift[n] + wave, X = i.X(x) + dx, Y = i.Y(y), flip = pop[n] < .45 && !calm ? pop[n] / .45 * 6.283 : 0; tiles.put(X, Y, z, flip, 0, 0, 1, 1, 1, look[k], k === 'sel' ? .1 : 0);
            const d = S.grid[n], out = 7.7, s = Math.cos(flip), c = Math.sin(flip);
            if (d && (run || S.over)) { if (s > 0) words.cell((wrong(n) ? 18 : S.start[n] ? 0 : 9) + d - 1, X, Y - c * out, z + s * out, flip, 0, 0, CELL * .82); }
            else if (!d && run) for (let m = 0; m < 9; m++) if (S.notes[n] >> m & 1) words.cell((now === m + 1 ? 18 : 27) + m, X + (m % 3 - 1) * CELL * .28, Y - ((m / 3 | 0) - 1) * CELL * .28, z + out, 0, 0, 0, CELL * .34);
            if (k === 'sel') i.halo(X, Y, z - 4, CELL * .95, '#ffcf7a', .5);
          }
          tiles.end(); words.end(); i.effects(v.box, 30);
        },
      };
    },
  };

  /* billiards: cloth, wooden frame, soft cushions and sixteen balls that truly roll */
  Deep.scenes.bilardo = {
    eye: [0, -150], sway: 0, far: 1900, dark: .5,
    async build(i) {
      const [w0, h0] = TABLE, ox = w0 / 2 - W / 2, oy = H / 2 - h0 / 2, at = (u, v) => { const [x, y] = xy(u, v); return [i.X(x), i.Y(y)]; };
      i.light({ top: '#ffe9c8', side: '#6a5a48', floor: '#0c2a20', bright: 2.5, sun: '#fff4e0', rim: '#9fe8ff', edge: .35, power: .75 });
      floor(i, K.paintOn(w0, h0, c => { c.fillStyle = '#0a3b2e'; c.fillRect(0, 0, w0, h0); paintCloth(c, false); }, i.dense), { roughness: .96, envMapIntensity: .5 }, 0, w0, h0, ox, oy);
      await K.breathe();
      /* a dark wooden frame with openings for the pockets */
      const grainArt = K.paintOn(256, 256, c => { c.fillStyle = '#7a3c1a'; c.fillRect(0, 0, 256, 256); const r = K.rng?.(4) ?? Math.random; for (let k = 0; k < 120; k++) { c.strokeStyle = k % 2 ? '#3a160a55' : '#c8743026'; c.lineWidth = .6 + r() * 2; const y = r() * 256; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(80, y + r() * 8 - 4, 170, y + r() * 8 - 4, 256, y); c.stroke(); } }, 2), side = K.paintOn(256, 256, c => { c.transform(0, 1, 1, 0, 0, 0); c.drawImage(grainArt, 0, 0, 256, 256); }, 2);
      const woodX = plain(i, grainArt, { roughness: .3, envMapIntensity: .8, color: '#b8a8a4' }), woodY = plain(i, side, { roughness: .3, envMapIntensity: .8, color: '#b8a8a4' }), e = RAIL - 16, T = 30;
      for (const [x, y, a, b, m] of [[0, h0 / 2 - e / 2, w0, e, woodX], [0, e / 2 - h0 / 2, w0, e, woodX], [e / 2 - w0 / 2, 0, e, h0, woodY], [w0 / 2 - e / 2, 0, e, h0, woodY]]) i.add(K.box(a, b, T, 9), m, [ox + x, oy + y, T / 2 - 4]);
      const soft = i.paint({ rough: .9, color: '#17936d' }), high = 17;
      for (const q of bumpers()) { const a = q.map(([u, v]) => at(u, v)); let area = 0; a.forEach(([x, y], k) => { const [X, Y] = a[(k + 1) % 4]; area += x * Y - X * y; }); if (area < 0) a.reverse(); i.add(K.slab(K.shape(s => { a.forEach(([x, y], k) => k ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); }), high, 1.6), soft, [0, 0, 0]); }
      const brass = i.paint({ rough: .22, metal: .95, color: '#e2b04e' }), hole = new K.Basic({ color: '#020403' });
      for (const [u, v, r] of POCKETS) { const [x, y] = at(u, v); i.add(K.tube(r + 1, r + 1, 1, 'z', 36), hole, [x, y, .6], { cast: false, take: false }); i.add(K.tube(r + 3, r + 3, 1, 'z', 36), hole, [x, y, T - 3.6], { cast: false, take: false }); i.add(K.ring(r + 4, 3, 40), brass, [x, y, T - 3.4], { cast: false }); }
      const dots = i.pool(K.tube(3.2, 3.2, 1.4, 'z', 4), 18, i.paint({ rough: .25, color: '#fff0c8' }), { cast: false }).begin(); for (const [u, v] of diamonds()) dots.put(...at(u, v), T - 3.6, 0, 0, 0, 1, 1.5, 1); dots.end();
      await K.breathe();
      /* the skins of the balls: belts and numbers, laid out like a map of the world. the axis of the belt is y, the numbers look along x */
      const skin = b => K.paintOn(512, 256, c => { c.fillStyle = b > 8 || !b ? '#f8f5ea' : hue(b); c.fillRect(0, 0, 512, 256); if (b > 8) { c.fillStyle = hue(b); c.fillRect(0, 74, 512, 108); }
        if (!b) { for (const x of [0, 128, 256, 384, 512]) circle(c, x, 128, 11, '#d23b3b'); c.fillStyle = '#d23b3b'; c.fillRect(0, 0, 512, 10); c.fillRect(0, 246, 512, 10); return; }
        for (const x of [0, 256, 512]) { circle(c, x, 128, 40, '#fbf8ee'); c.fillStyle = '#16161c'; c.font = '800 ' + (b > 9 ? 46 : 54) + 'px system-ui,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(b, x, 131); } }, 1);
      const round = K.ball(1, i.phone ? 28 : 40), balls = i.decals(i.atlas(Array.from({ length: N }, (_, b) => skin(b)), 512, 256), N, { rough: .08, coat: 1, geo: round, clear: false, cast: true, lift: false });
      const cue = K.mesh([[K.tube(2.6, 2.7, 5, 'x', 14), '#3f78c8', [2.5, 0, 0]], [K.tube(2.7, 2.8, 9, 'x', 14), '#f7efdc', [9.5, 0, 0]], [K.tube(2.8, 5, 256, 'x', 18), '#e2b878', [142, 0, 0]], [K.tube(5.1, 5.1, 7, 'x', 18), '#f0cc70', [273, 0, 0]], [K.tube(5, 6.6, 152, 'x', 18), '#3a1420', [352, 0, 0]], [K.tube(6.7, 6.7, 12, 'x', 18), '#15100c', [434, 0, 0]]]), stickPool = i.pool(cue, 1, i.paint({ rough: .2, coat: .9, depthTest: false }), { order: 3 });
      /* the plate beside the table */
      const pw = W - w0, px = W / 2 - pw / 2; i.add(K.brick(pw + 60, H + 60, 4), i.paint({ rough: .7, color: '#2a1610' }), [px + 30, 0, -4], { cast: false });
      const beams = [.25, .75].map(k => { const l = i.lamp('#ffe6bc', 900, 1.1); l.position.set(...at(k * LONG, 250), 330); return l; }), q = new K.Quat(), eul = new K.Euler(0, 0, 0, 'ZXY');
      return {
        frame(t, v) {
          i.look(0, 0, v.shake); for (const l of beams) l.intensity = 300;
          balls.begin(); const put = (b, x, y, z, s) => { q.set(...turnOf[b]); eul.setFromQuaternion(q, 'ZXY'); balls.cell(b, x, y, z, eul.x, eul.y, eul.z, BR * s); };
          for (let b = 0; b < N; b++) if (w[b * F8 + 7]) put(b, ...at(w[b * F8], w[b * F8 + 1]), BR, 1);
          for (const s of sinks) { const k = Math.min(1, s.t / .28); put(s.b, i.X(s.x + (s.X - s.x) * k), i.Y(s.y + (s.Y - s.y) * k), BR - k * k * 30, 1 - k * .25); }
          balls.end(); stickPool.begin();
          if (showStick()) { const [x, y] = white(), [a, b] = dir(Math.cos(S.aim), Math.sin(S.aim)), d = BR + stickBack(), lift = .09; stickPool.put(i.X(x - a * d), i.Y(y - b * d), BR + 3 + S.sy * 5, 0, 0, 0); const m = stickPool.list[0]; eul.set(0, -lift, Math.atan2(b, -a), 'ZYX'); q.setFromEuler(eul); mat.compose(pos.set(i.X(x - a * d), i.Y(y - b * d), BR + 2 + S.sy * 5), q, one); m.setMatrixAt(0, mat); }
          stickPool.end(); i.effects(v.box, 26);
        },
        /* the lines lie at the height of the middle of the balls, so they are drawn as seen from the eye */
        hud() { const k = 1900 / (1900 - BR), x = W / 2, y = H / 2 + 150; g.save(); g.translate(x, y); g.scale(k, k); g.translate(-x, -y); guides(); g.restore(); panelSide(); return true; },
      };
    },
  };
  const mat = new K.Mat(), pos = new K.Vec(), one = new K.Vec(1, 1, 1);

  /* penalties: one pitch, seen from behind the ball or from behind the goal. everything that changes ends hangs on one group that is turned inside out */
  Deep.scenes.penalti = {
    get eye() { return [0, H / 2 - SKYLINE]; }, get far() { return FAR * KM; }, sway: 0, dark: .5, sunAt: [-.45, 1, .55],
    async build(i) {
      const gy = H / 2 - GROUND, at = (x, y, z) => [x * KM, gy + y * KM, side * z * KM];
      i.light({ top: '#cfe2ff', side: '#33508a', floor: '#14401f', bright: 3.1, sun: '#f4f8ff', rim: '#8fc4ff', edge: 1, power: .8 }); i.shade(-W * .62, gy - 60, W * .62, gy + KM * 4, [-.45, 1, .5]);
      const far = {}, back = s => far[s] ??= (i.eye[0] = s < 0 ? 1.9 * KM : 0, i.sheet)(K.paintOn(W, H, c => paintFar(c, s), i.dense), -900, [0, 0, W, H], { clear: false, bright: .92 });
      back(1); await K.breathe(); back(-1); await K.breathe();
      const turnGroup = new K.Group(); i.scene.add(turnGroup); const into = (geo, mat, pos, more) => { const o = i.add(geo, mat, pos, more); turnGroup.add(o); return o; };
      /* the grass, drawn from above: 44 by 51 metres */
      const gw = 44, gz = [-16, 35], px3 = i.phone ? 36 : 46, field = K.paintOn(gw, gz[1] - gz[0], c => {
        c.fillStyle = '#2c8a3e'; c.fillRect(0, 0, gw, 51); for (let z = 2.25, n = 0; z < 51; z += 2.75, n++) if (n % 2) { c.fillStyle = '#1f7030'; c.fillRect(0, z, gw, 2.75); }
        const r = dice(7); for (let k = 0; k < 9000; k++) { c.fillStyle = r() < .5 ? '#0f4a1c40' : '#9be07a30'; c.fillRect(r() * gw, r() * 51, .03, .03 + r() * .1); } c.fillStyle = '#f2fdf0'; for (const [a, b, d, e] of MARKS) { const x1 = Math.max(0, a + gw / 2), x2 = Math.min(gw, d + gw / 2); c.fillRect(x1 - .05, b + 16 - .05, x2 - x1 + .1, e - b + .1); } c.beginPath(); c.arc(gw / 2, SPOT + 16, .13, 0, 7); c.fill();
      }, px3), lawn = new K.Plane(gw * KM, 51 * KM); lawn.rotateX(-TURN); into(lawn, new K.Std({ map: i.picture(field), roughness: .95, side: K.BOTH }), [0, gy, (gz[0] + gz[1]) / 2 * KM], { cast: false });
      /* posts */
      const white = i.paint({ rough: .25, coat: .6 }), pr = .06 * KM; i.add(K.mesh([[K.tube(pr, pr, GH * KM, 'y', 20), '#f6f8ff', [-GW * KM, GH * KM / 2, 0]], [K.tube(pr, pr, GH * KM, 'y', 20), '#f6f8ff', [GW * KM, GH * KM / 2, 0]], [K.tube(pr, pr, GW * 2 * KM, 'x', 20), '#f6f8ff', [0, GH * KM, 0]], [K.ball(pr, 16), '#f6f8ff', [-GW * KM, GH * KM, 0]], [K.ball(pr, 16), '#f6f8ff', [GW * KM, GH * KM, 0]]]), white, [0, gy, 0]);
      /* the net: a grid of points that is pushed by the ball */
      const mesh1 = K.paintOn(128, 128, c => { c.strokeStyle = '#fff'; c.lineWidth = 9; c.strokeRect(0, 0, 128, 128); }, 1), web = (w, h, sx, sy) => { const t = i.picture(mesh1); t.wrapS = t.wrapT = 1000; t.repeat.set(Math.round(w * 4.5), Math.round(h * 4.5)); return [new K.Plane(w, h, sx, sy), new K.Basic({ map: t, transparent: true, opacity: .5, side: K.BOTH, depthWrite: false })]; };
      const [ng, nm] = web(GW * 2, GH, 24, 10), net = into(ng, nm, [0, gy, 0], { cast: false, take: false }), flat = ng.attributes.position, grid = Array.from({ length: flat.count }, (_, k) => [flat.getX(k), flat.getY(k) + GH / 2]); const shape1 = () => { grid.forEach(([x, y], k) => flat.setXYZ(k, x * KM, y * KM, netZ(x, y) * KM)); flat.needsUpdate = true; ng.computeBoundingSphere(); }; shape1();
      const panel = (w, h, place1) => { const [q, m] = web(w, h, 1, 1), a = q.attributes.position; for (let k = 0; k < a.count; k++) a.setXYZ(k, ...place1(a.getX(k) / w + .5, a.getY(k) / h + .5).map(v => v * KM)); into(q, m, [0, gy, 0], { cast: false, take: false }); }; panel(GW * 2, 1.25, (u, v) => [(u - .5) * GW * 2, GH, -v * 1.22]); for (const s of [-GW, GW]) panel(1.6, GH, (u, v) => [s, v * GH, -u * (1.9 - v * GH * .28)]);
      await K.breathe();
      const limbs = i.pool(K.tube(1, 1, 1, 'y', i.phone ? 12 : 18), 26, i.paint({ rough: .65 })), knobs = i.pool(K.ball(1, i.phone ? 14 : 20), 72, i.paint({ rough: .6 }));
      const dot = new K.Basic({ map: i.picture(shadowDot), transparent: true, depthWrite: false }), blob = i.pool(new K.Plane(1, 1).rotateX(-TURN), 6, dot, { cast: false, take: false, order: 1 });
      const skin = K.paintOn(512, 256, c => { const d = c.createImageData(512, 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 512; x++) { const a = x / 512 * 6.2832, b = y / 256 * 3.14159, v = [-Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)], l = PATCH.map(p => p[0] * v[0] + p[1] * v[1] + p[2] * v[2]).sort((m, n) => n - m), patch = near(l[0], .925, .94), seam = near(l[0] - l[1], .012, .03), c1 = 248 * (1 - patch) + 24 * patch, k = (x + y * 512) * 4; const q = patch ? c1 : c1 * (.55 + .45 * seam); d.data[k] = q; d.data[k + 1] = q; d.data[k + 2] = q + 6; d.data[k + 3] = 255; } c.putImageData(d, 0, 0); }, 1);
      const ball = i.add(K.ball(BALL * KM, 40), new K.Phys({ map: i.picture(skin), roughness: .35, clearcoat: .6 }), [0, 0, 0]); ball.rotation.order = 'ZXY';
      const target = i.add(K.mesh([[K.ring(1, .07, 48), '#ffd84a', [0, 0, 0]], [K.ring(.62, .06, 40), '#ff5a4a', [0, 0, 0]], [K.ball(.16, 20), '#ffffff', [0, 0, 0], [0, 0, 0], [1, 1, .4]]]), i.paint({ rough: .3, emissive: '#3a2a08' }), [0, 0, 0]);
      const q = new K.Quat(), e = new K.Euler(0, 0, 0, 'ZXY'), up = new K.Vec(0, 1, 0), v1 = new K.Vec(), lamp = i.lamp('#ffe9b0', 420, 1.4);
      const bone = ([a, b, r, col]) => { const A = at(...a), B = at(...b); v1.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); const l = v1.length() || 1; q.setFromUnitVectors(up, v1.divideScalar(l)); e.setFromQuaternion(q, 'ZXY'); const R = r * KM, c = i.tint(col); limbs.put((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2, e.x, e.y, e.z, R, l, R, c); knobs.put(...A, 0, 0, 0, R, R, R, c); knobs.put(...B, 0, 0, 0, R, R, R, c); };
      return {
        frame(t, v) {
          i.eye[0] = eyeX() * KM; i.look(0, 0, v.shake); back(1).visible = side > 0; back(-1).visible = side < 0; turnGroup.scale.z = side; if (Math.abs(bulge.d) + Math.abs(bulge.v) > .01) shape1(); nm.opacity = side > 0 ? .5 : .3;
          const b = S.ball, B = at(b.x, b.y, b.z); limbs.begin(); knobs.begin(); blob.begin(); blob.put(B[0], gy + 1, B[2], 0, 0, 0, KM * BALL * (4 + b.y), 1, KM * BALL * (4 + b.y));
          for (const [f] of people()) { f.bones.forEach(bone); for (const [a, r, col] of f.balls) knobs.put(...at(...a), 0, 0, 0, r * KM, r * KM, r * KM, i.tint(col)); const h = f.bones[6][0], P = at((h[0] + f.head[0]) / 2, 0, h[2]); blob.put(P[0], gy + .8, P[2], 0, 0, 0, KM * (1.3 + Math.abs(f.head[0] - h[0])), 1, KM * .9); }
          limbs.end(); knobs.end(); blob.end(); ball.position.set(...B); q.set(...b.q); e.setFromQuaternion(q, 'ZXY'); ball.rotation.copy(e);
          trail((p, k) => { const P = at(...p); i.spark(0, ...P, BALL * KM * (.6 + k), BALL * KM * (.6 + k), 0, i.tint(S.shot?.curl ? '#7ad0ff' : '#fff2c0'), k * .3); });
          target.visible = !!mode && !!S.ring && !(S.phase === 'after' && !S.hit); if (target.visible) { const P = at(S.ring.x, S.ring.y, 0), r = S.ring.r * KM * (1 + Math.sin(t * 5) * .04); target.position.set(P[0], P[1], 4); target.scale.setScalar(r); target.rotation.y = Math.sin(t * 2) * .25; i.halo(P[0], P[1], 0, r * 1.9, '#ffd84a', .5); }
          lamp.position.set(0, gy + KM * 4.2, KM * 2); lamp.intensity = 260; for (const s of [-1, 1]) i.halo(s * W * .42, H / 2 - 26, 0, 95, '#cfe4ff', .8 + Math.sin(t * 2 + s) * .05);
          if (crowd > 0) for (let n = 0; n < 9; n++) { const k = (t * 6 + n * 3.7) % 9, m = Math.floor(t * 6 + n * 3.7); if (k < 1) i.spark(0, (m * 97 + n * 211) % W - W / 2, H / 2 - (m * 53 + n * 31) % Math.max(40, GROUND - 4 * KM), -200, 20, 20, 0, i.tint('#ffffff'), Math.min(1, crowd * 2)); }
          i.effects(v.box, 30);
        },
        hud() { over(); return true; },
      };
    },
  };

  /* pinball: a rock stage under glass */
  Deep.scenes.flipper = {
    eye: [0, -380], sway: .025, far: 1500, dark: .45,
    async build(i) {
      const X = i.X, Y = i.Y; i.light({ top: '#d8ccff', side: '#7a3f9a', floor: '#1a0a30', bright: 2.5, sun: '#fff0e0', rim: '#ff7ab0', edge: .8, power: .85 });
      floor(i, K.paintOn(W, H, c => paintField(c, false), i.dense), { roughness: .42, envMapIntensity: .55 }, 0);
      await K.breathe();
      const steelMat = i.paint({ rough: .2, metal: .95, color: '#c8d0e8' }), dark = i.paint({ rough: .5, coat: .5, color: '#341452' }), HI = 26;
      /* the cabinet: everything outside the arch is solid */
      const outer = K.shape(s => { s.moveTo(X(-60), Y(-60)); s.lineTo(X(W + 60), Y(-60)); s.lineTo(X(W + 60), Y(H + 60)); s.lineTo(X(-60), Y(H + 60)); s.closePath(); }); const hole = new outer.constructor(); hole.moveTo(X(L - 3), Y(H + 50)); hole.lineTo(X(L - 3), Y(215)); ROOF.slice().reverse().forEach(([x, y]) => hole.lineTo(X(240 + (x - 240) * 1.013), Y(215 + (y - 215) * 1.015))); hole.lineTo(X(469), Y(215)); hole.lineTo(X(469), Y(H + 50)); hole.closePath(); outer.holes.push(hole); i.add(K.slab(outer, HI + 6, 2), dark, [0, 0, 0]);
      const rail = (x1, y1, x2, y2, r, z, mat, col = '#ffffff') => { const dx = X(x2) - X(x1), dy = Y(y2) - Y(y1), l = Math.hypot(dx, dy); return [[K.tube(r, r, l, 'x', 12), col, [(X(x1) + X(x2)) / 2, (Y(y1) + Y(y2)) / 2, z], [0, 0, Math.atan2(dy, dx)]], [K.ball(r, 10), col, [X(x1), Y(y1), z]], [K.ball(r, 10), col, [X(x2), Y(y2), z]]]; };
      const edge = [[L - 2, H], [L - 2, 215], ...ROOF.slice().reverse().map(([x, y]) => [240 + (x - 240) * 1.01, 215 + (y - 215) * 1.012]), [468, 215], [468, H]], top = []; edge.forEach((p, k) => k && top.push(...rail(...edge[k - 1], ...p, 3, HI + 5))); i.add(K.mesh(top), steelMat);
      const inner = []; for (const w of WALLS) { if (!w.t || w.kind || SLING.some(s => s.some(p => p[0] === w.x1 && p[1] === w.y1))) continue; for (const z of [6, 16]) inner.push(...rail(w.x1, w.y1, w.x2, Math.min(H + 20, w.y2), 3.6, z)); } i.add(K.mesh(inner), steelMat);
      const posts = i.pool(K.tube(5, 5, 24, 'z', 16), 30, i.paint({ rough: .3, coat: .8 })).begin(); for (const x of POSTS) for (const y of [130, 170]) posts.put(X(x), Y(y), 12, 0, 0, 0, 1, 1, 1, i.tint('#ffcf4a')); for (const s of SLING) for (const p of s) posts.put(X(p[0]), Y(p[1]), 12, 0, 0, 0, 1.1, 1.1, 1, i.tint('#ff3d7f')); posts.end();
      await K.breathe();
      const plate = K.shape(s => { SLING[0].forEach(([x, y], k) => k ? s.lineTo(x - 101, 665 - y) : s.moveTo(x - 101, 665 - y)); s.closePath(); }), sheet = i.paint({ rough: .25, coat: .9, color: '#6a22a8' }); i.add(K.slab(plate, 20, 2), sheet, [X(101), Y(665), 0]); { const q = K.shape(s => { SLING[1].slice().reverse().forEach(([x, y], k) => k ? s.lineTo(x - 345, 665 - y) : s.moveTo(x - 345, 665 - y)); s.closePath(); }); i.add(K.slab(q, 20, 2), sheet, [X(345), Y(665), 0]); }
      const bands = i.pool(K.tube(3.4, 3.4, 1, 'x', 10), 8, i.paint({ rough: .7 }));
      const drums = BUMPS.map(([x, y], k) => { const o = i.add(K.lathe([[0, 30], [24, 30], [27, 29], [28, 26], [28, 10], [31, 6], [31, 0]].reverse(), 48).rotateX(TURN), i.paint({ rough: .25, coat: .9, color: COLORS[k] }), [X(x), Y(y), 0]), lid = i.add(new K.Plane(50, 50), new K.Std({ map: i.picture(K.paintOn(64, 64, c => { c.beginPath(); c.arc(32, 32, 31.5, 0, 7); c.clip(); c.drawImage(drumArt[k], -19.2, -19.2, 102.4, 102.4); }, 4)), transparent: true, roughness: .4 }), [X(x), Y(y), 30.6], { cast: false }), hoop = i.add(K.ring(33, 3.4, 48), i.paint({ rough: .4, color: '#fff' }), [X(x), Y(y), 12]); return { o, lid, hoop, lamp: i.lamp(COLORS[k], 190, 1.4) }; });
      const flip = [0, 1].map(s => i.add(K.slab(K.shape(q => { q.moveTo(0, 11); q.lineTo(LONGF, TIP); q.absarc(LONGF, 0, TIP, Math.PI / 2, -Math.PI / 2, true); q.lineTo(0, -11); q.absarc(0, 0, 11, -Math.PI / 2, Math.PI / 2, true); }), 18, 2), i.paint({ rough: .28, coat: .9, color: s ? '#16a6d8' : '#e0265f' }), [X(PIV[s][0]), Y(PIV[s][1]), 3])), caps = i.pool(K.tube(5.5, 5.5, 4, 'z', 20), 2, steelMat).begin(); for (const p of PIV) caps.put(X(p[0]), Y(p[1]), 23); caps.end();
      const goals1 = i.pool(K.box(9, TLONG, 22, 2), 6, i.paint({ rough: .25, coat: .7 })), leaf = i.add(K.box(30, 22, 2, .8), i.paint({ rough: .3, metal: .3, color: '#ffcf4a' }), [X(SPIN[0]), Y(SPIN[1]), 14]), wire = i.add(K.mesh(rail(L, SPIN[1], 60, SPIN[1], 1.4, 14)), steelMat); void wire;
      const balls = i.pool(K.ball(R, 32), 5, new K.Std({ metalness: 1, roughness: .06, color: '#ffffff', envMapIntensity: 2.6, emissive: '#39405c' })), coil = i.pool(K.ring(8, 1.6, 20), 9, steelMat), knob = i.add(K.tube(11, 11, 7, 'y', 20), i.paint({ rough: .3, color: '#ff3d7f' }), [X(LANE), Y(806), 11]), beams = [i.lamp('#ff5a9a', 620, 1.3), i.lamp('#5ab8ff', 620, 1.3)];
      return {
        frame(t, v) {
          i.look(0, 0, v.shake); beams[0].position.set(-180 + Math.sin(t * .7) * 60, 240, 170); beams[1].position.set(180 + Math.cos(t * .6) * 60, -160, 170); const party = S.solo > 0 ? 1 + Math.sin(t * 12) * .5 : 1; beams[0].intensity = 130 * party; beams[1].intensity = 110 * party;
          drums.forEach((d, k) => { const b = S.bump[k]; d.hoop.position.z = 13 - b * 7; d.o.scale.set(1 + b * .06, 1 + b * .06, 1); d.lamp.position.set(d.o.position.x, d.o.position.y, 62); d.lamp.intensity = 14 + b * 170; if (b) i.halo(d.o.position.x, d.o.position.y, 34, 76, COLORS[k], b); });
          for (const s of [0, 1]) flip[s].rotation.z = s ? Math.PI + S.ang[1] : -S.ang[0];
          goals1.begin(); BANKS.forEach(([x, y], s) => { for (let k = 0; k < 3; k++) goals1.put(X(x), Y(y + k * (TLONG + 4) + TLONG / 2), S.banks[s][k] ? -9 : 11, 0, 0, 0, 1, 1, 1, i.tint(COLORS[s ? 2 : 0]), S.banks[s][k] ? 0 : .12); }); goals1.end();
          bands.begin(); SLING.forEach((s, n) => { const [a, b, c] = s, d = n ? -1 : 1, out = S.sling[n] * 9, m = [(a[0] + c[0]) / 2 + d * out, (a[1] + c[1]) / 2 - out * .5]; for (const [p, q] of [[a, m], [m, c], [a, b], [b, c]]) { const dx = X(q[0]) - X(p[0]), dy = Y(q[1]) - Y(p[1]); bands.put((X(p[0]) + X(q[0])) / 2, (Y(p[1]) + Y(q[1])) / 2, 13, 0, 0, Math.atan2(dy, dx), Math.hypot(dx, dy), 1, 1, i.tint('#ff6a9a'), S.sling[n] * .8); } if (S.sling[n]) i.halo(X(n ? 334 : 112), Y(658), 20, 70, '#ff3d7f', S.sling[n]); }); bands.end();
          leaf.rotation.x = S.turn; balls.begin(); for (const b of S.balls) { balls.put(X(b.x), Y(b.y), R); i.halo(X(b.x), Y(b.y), 2, R * 2.3, '#bcd4ff', .35); b.trail.forEach(([x, y], k) => { const q = (k + 1) / b.trail.length; i.spark(0, X(x), Y(y), R, R * (.5 + q), R * (.5 + q), 0, i.tint(S.solo > 0 ? '#ffcf4a' : '#9ad8ff'), q * .22); }); } balls.end();
          const py = 808 + S.pull * 44 - S.kick * 10; knob.position.y = Y(py); coil.begin(); for (let k = 0; k < 9; k++) { const y = py + 8 + (H - py) * k / 9; coil.put(X(LANE), Y(y), 11, TURN, 0, 0); } coil.end();
          LANES.forEach((x, k) => S.lanes[k] && i.halo(X(x), Y(150), 3, 34, '#ffcf4a', .7)); if (S.multi) i.halo(X(HOLE[0]), Y(HOLE[1]), 4, 44 + Math.sin(t * 9) * 8, '#3fe0ff', .9); i.effects(v.box, 34);
        },
        hud() { lamps(); over(); return true; },
      };
    },
  };
}
