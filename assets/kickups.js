/* Kick-ups with pixel Atul.
   Started from the landing: stare at the figure with the bulb's light for a few seconds.
   The figure becomes pixel Atul (assets/me-sheet.png) with an #OPENTOWORK ring round his head; the ring drops and
   becomes the ball. You and him take turns keeping it up:
     - you: click or tap the ball. Where you hit it decides where it goes (hit its left side, it flies right).
     - him: he runs under it and kicks it back to you. If he can't get there in time, or slips, you win.
   Every touch of yours repaints the room in a bright colour; the words flip black or white to stay readable.
   What it says sits on the right, set like the rest of the landing text. Lines are DRAFT.
   He is one pixel picture that hops, leans and turns to face where he runs.
   Loaded only when someone starts a game. */
window.Kickups = (() => {
  let on = false;

  // what it says (DRAFT: change freely)
  const touchWord = matchMedia('(pointer: coarse)').matches ? 'tap' : 'click';
  const SAY = {
    start: `your turn. ${touchWord} the ball before it lands. hit its side to send it the other way`,
    hired: 'congrats! you are hired',                 // the email subject behind "hire me"
    leave: 'i’ll think about it',                     // the "close" option on the end screen
    count: (n, best) => `${n} touch${n === 1 ? '' : 'es'}${best ? ' · best ' + best : ''}`,
    lost: n => n === 0 ? ['not even one?', 'that’s a hire-me in any league.']
                       : [`you dropped it after ${n}.`, 'house rules say whoever drops it hires the other one.'],
    won: (n, slipped) => [`${slipped ? 'i slipped' : 'couldn’t reach it'}. ${n} touch${n === 1 ? '' : 'es'}, you win.`,
                          'house rules say i hire you, but i’m a student.', 'so, hire me?'],
  };

  // the room's colours: the primaries and their mixes. Text goes black or white, whichever reads better.
  const PAL = ['#E8202A', '#FFD21F', '#1F5BFF', '#FF7A1A', '#14B04B', '#7B3DF0'];
  const lum = hex => {
    const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4);
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2];
  };
  const inkOn = hex => ((lum(hex) + .05) / .05 > 1.05 / (lum(hex) + .05) ? '#000000' : '#ffffff');

  // ---------- the sprite: one picture, moved as a whole (no cut-up limbs). A sprite sheet with drawn poses can replace it later.
  // one strip of drawn poses, all facing right, feet on the bottom edge. Frame order:
  // 0 standing (front, the same shape as the figure on the landing), 1 blink, 2 hands on hips, 3 arms crossed, 4 thumbs up,
  // 5 peace, 6 shrug, 7–10 running, 11 kick, 12 arms up, 13 slip
  const SW = 40, SH = 56;                          // one frame's size in its own pixels
  const FRAME = { idle: [0], blink: [1], wait: [2], cross: [3], thumbs: [4], peace: [5], shrug: [6], run: [7, 8, 9, 10], kick: [11], cheer: [12], slip: [13] };
  const RING = 11.5, HEADY = 9.5;                  // the ring round his head and its centre, in sprite pixels (same as the landing figure)
  const img = new Image();
  const ready = new Promise(res => { img.onload = res; img.onerror = res; });
  img.src = 'assets/me-sheet.png';

  function start(o = {}) {
    if (on) return; on = true;
    const root = document.documentElement, body = document.body;
    const wasOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    root.classList.add('ku-playing');
    const VARS = ['--bg', '--fg', '--mute', '--faint', '--line'];
    const before = Object.fromEntries(VARS.map(v => [v, root.style.getPropertyValue(v)]));
    const BEST = 'kickups-best';
    let best = 0; try { best = +localStorage.getItem(BEST) || 0; } catch (e) {}
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const h = (tag, cls, parent, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };
    const ov = h('div', 'ku', body);
    const me = h('canvas', 'ku-me dark', ov); me.width = SW; me.height = SH;
    const ctx = me.getContext('2d'); ctx.imageSmoothingEnabled = false;

    // the ball: the hollow #OPENTOWORK frame. Its letters are separate so they can jump about when it's kicked.
    const ball = h('div', 'ku-ball', ov); ball.hidden = true;
    const TXT = '#OPENTOWORK';
    const letters = [...TXT].map((ch, i) => {
      const a = 90 + (TXT.length / 2 - .5 - i) * 11.5;             // along the bottom of the ring, left to right
      const x = 38 * Math.cos(a * Math.PI / 180), y = 38 * Math.sin(a * Math.PI / 180);
      return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(a - 90).toFixed(2)})"><text style="--i:${i}" text-anchor="middle" dominant-baseline="middle">${ch}</text></g>`;
    }).join('');
    ball.innerHTML = `<svg viewBox="-52 -52 104 104"><circle class="edge" r="38"/><circle class="ring" r="38"/>${letters}</svg>`;

    // the words, on the right: right edge on the grid's edge, top level with the intro
    const say = h('div', 'ku-say', body);
    function placeSay() {
      const main = document.querySelector('main'), intro = document.querySelector('.intro');
      const mr = main.getBoundingClientRect(), pr = parseFloat(getComputedStyle(main).paddingRight) || 0;
      const ir = intro && intro.getBoundingClientRect();
      const top = !ir ? innerHeight * .4 : innerWidth <= 700 ? ir.bottom + parseFloat(getComputedStyle(root).fontSize) * 1.2 : ir.top;
      say.style.right = Math.max(8, innerWidth - (mr.right - pr)) + 'px';
      say.style.top = Math.max(8, top) + 'px';
    }
    function words(lines, links) {
      say.innerHTML = '';
      lines.forEach((l, i) => h('p', i ? 'ku-quiet' : '', say, l));
      if (links) {
        const p = h('p', 'ku-links', say);
        links.forEach(([label, fn, href], i) => {
          if (i) p.append(' · ');
          const a = h(href ? 'a' : 'button', '', p, label);
          if (href) { a.href = href; if (!href.startsWith('mailto')) { a.target = '_blank'; a.rel = 'noopener'; } }
          else { a.type = 'button'; a.onclick = fn; }
        });
      }
      placeSay();
    }
    const touchy = matchMedia('(pointer: coarse)').matches;
    const stop = [['stop', () => close()]];
    const playing = (n, extra) => words(extra ? [SAY.count(n, best), extra] : [SAY.count(n, best)].concat(touchy ? [] : ['esc to stop']), touchy ? stop : undefined);
    playing(0);

    // ---------- sizes: whole pixels only, so he stays crisp ----------
    const W = () => innerWidth, H = () => innerHeight;
    let s = 6;                                                    // screen pixels per sprite pixel
    const fit = () => { s = Math.max(2, Math.round((W() <= 700 ? Math.min(H() * .17, W() * .4) : Math.min(H() * .24, 240)) / SH)); };
    fit();
    const tall = () => SH * s;                                    // his height on screen
    const floor = () => H() - 8;
    const R = () => RING * s / .873;                              // the ball: exactly the ring round his head, always
    const kickY = () => Math.min(floor() - tall() * .22, floor() - R() * 1.6);   // where his foot meets the ball (kept clear of the floor)
    const reach = () => Math.max(tall() * .5, W() * .07);          // how far he can stretch for it (kept generous now that he is small)
    const vmax = () => Math.max(tall() * 2.2, W() * .7);          // how fast he can run
    let fx = o.from ? o.from.left + o.from.width / 2 : W() * .6;  // his middle, in screen px
    fx = Math.min(W() - tall() * .3, Math.max(tall() * .3, fx));
    let fvx = 0, lean = 0;

    // ---------- his poses ----------
    let pose = 'idle', poseT = 0, kickFoot = 'R', runPhase = 0, slipped = false, face = 1;
    let shown = -1;
    function drawMe(f = 0) {
      if (f === shown || !(img.complete && img.naturalWidth)) return;
      ctx.clearRect(0, 0, SW, SH); ctx.drawImage(img, f * SW, 0, SW, SH, 0, 0, SW, SH); shown = f;
    }
    function placeMe(t = 0) {
      // at the start he is exactly the figure from the landing (same place, same size), then settles into game size
      let sz = s, cx = fx, base = floor();
      if (o.from && state === 'intro') {
        const k = Math.min(1, Math.max(0, (t - .3) / .5)), e = k * k * (3 - 2 * k);
        sz += (o.from.height / SH - s) * (1 - e); cx += (o.from.left + o.from.width / 2 - fx) * (1 - e); base += (o.from.bottom - floor()) * (1 - e);
      }
      me.style.width = SW * sz + 'px'; me.style.height = SH * sz + 'px';
      let dy = 0, f = 0;
      const sp = Math.min(1, Math.abs(fvx) / vmax());
      if (Math.abs(fvx) > 30) face = fvx < 0 ? -1 : 1;
      const running = pose === 'run' || (pose === 'idle' && sp > .05);
      if (running) f = FRAME.run[Math.floor(runPhase / (Math.PI / 2)) % 4];                       // 4-step run, speed sets the pace
      else if (pose === 'idle') f = state === 'you' ? FRAME.wait[0] : (t % 3.2 > 3.05 ? FRAME.blink[0] : FRAME.idle[0]);   // hands on hips while it's your go; blinks now and then
      if (pose === 'kick') { f = FRAME.kick[0]; face = kickFoot === 'L' ? -1 : 1; }
      if (pose === 'cheer') { f = FRAME.cheer[0]; dy = -Math.abs(Math.sin(poseT * 7)) * s * 6; }    // jumps on the spot
      if (pose === 'slip') f = FRAME.slip[0];
      if (pose === 'shrug') f = FRAME.shrug[0];
      if (pose === 'thumbs') f = FRAME.thumbs[0];
      if (pose === 'peace') f = FRAME.peace[0];
      if (pose === 'cross') f = FRAME.cross[0];
      drawMe(f);
      me.style.transformOrigin = `${SW * sz / 2}px ${SH * sz}px`;
      me.style.transform = `translate(${Math.round(cx - SW * sz / 2)}px, ${Math.round(base - SH * sz + dy)}px) scale(${face}, 1)`;
    }
    const setPose = p => { pose = p; poseT = 0; };

    // ---------- the ball ----------
    const b = { x: 0, y: 0, vx: 0, vy: 0, spin: 0 };
    let state = 'intro', touches = 0, g = 0, raf = 0, last = 0, colour = -1, slips = false, bounces = 0, t0 = 0;
    const gravity = () => H() * (2.0 + Math.min(touches, 25) * .04);
    const rnd = (a, z) => a + Math.random() * (z - a);
    let sqT = -1, sqDir = 0;
    function squash(dir) { sqT = performance.now(); sqDir = dir; }
    function jig() { ball.classList.remove('jig'); void ball.offsetWidth; ball.classList.add('jig'); }
    function drawBall() {
      const S = R() * 2 * 52 / 43.5;
      ball.style.width = ball.style.height = S + 'px';
      const speed = Math.hypot(b.vx, b.vy), a = Math.atan2(b.vy, b.vx) * 180 / Math.PI;
      const k = Math.min(.22, speed / (H() * 10));
      let q = 0;
      if (sqT >= 0) { const t = (performance.now() - sqT) / 1000; q = Math.exp(-t * 7) * Math.cos(t * 34) * .32; if (t > .9) sqT = -1; }
      ball.style.transform = `translate(${b.x - S / 2}px, ${b.y - S / 2}px) rotate(${sqDir}deg) scale(${1 + q}, ${1 - q}) rotate(${-sqDir}deg)`
        + ` rotate(${a}deg) scale(${1 + k}, ${1 - k * .8}) rotate(${-a}deg) rotate(${b.spin}deg)`;
    }
    // where will the ball be when it comes down to his foot? (follows it off the walls and the ceiling)
    function landing() {
      let x = b.x, y = b.y, vx = b.vx, vy = b.vy, t = 0; const dt = 1 / 120, r = R(), ky = kickY();
      while (t < 4) {
        vy += g * dt; x += vx * dt; y += vy * dt; t += dt;
        if ((x < r && vx < 0) || (x > W() - r && vx > 0)) vx = -vx * .7;
        if (y < r && vy < 0) vy = -vy * .6;
        if (vy > 0 && y >= ky) return { x, t };
      }
      return { x, t };
    }
    function launch(tx, apexY) {          // send it up to apexY, coming down at tx
      g = gravity();
      const up = Math.max(40, b.y - apexY);
      b.vy = -Math.sqrt(2 * g * up);
      const fall = floor() - R() - apexY;
      const t = (-b.vy) / g + Math.sqrt(2 * Math.max(fall, 1) / g);
      b.vx = (tx - b.x) / t;
    }

    function hisKick() {
      kickFoot = b.x < fx ? 'L' : 'R';
      setPose('kick'); squash(0); jig(); b.spin += (kickFoot === 'L' ? -1 : 1) * 30;
      window.Sound && Sound.play('tap');
      if (slips && Math.random() < .07) {                            // his foot goes from under him
        state = 'gone'; slipped = true; setPose('slip'); b.vx = rnd(-90, 90); b.vy = 180; return;
      }
      state = 'you'; b.y = Math.min(b.y, floor() - R() - 2);
      // somewhere you can reach, not straight back at himself
      let tx = rnd(W() * .08, W() * .92);
      if (Math.abs(tx - fx) < W() * .2) tx = fx + (tx < fx ? -1 : 1) * W() * .25;
      launch(Math.min(W() * .95, Math.max(W() * .05, tx)), rnd(H() * .14, H() * .36));
      if (touches === 0) playing(0, SAY.start);
    }
    function yourKick(px, py) {
      touches++;
      playing(touches);
      if (touches >= 8) slips = true;
      window.Sound && Sound.play('kick', touches);
      // the room changes colour with every touch; the words flip black or white
      colour = (colour + 1 + Math.floor(Math.random() * (PAL.length - 1))) % PAL.length;
      const c = PAL[colour], ink = inkOn(c);
      root.style.setProperty('--bg', c);
      root.style.setProperty('--fg', ink); root.style.setProperty('--line', ink);
      root.style.setProperty('--mute', `color-mix(in srgb, ${ink} 72%, ${c})`);
      root.style.setProperty('--faint', `color-mix(in srgb, ${ink} 40%, ${c})`);
      // the ball goes away from where you hit it: hit the left side, it flies right; hit underneath, it goes higher
      let dx = b.x - px, dy = b.y - py; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      g = gravity();
      const lift = H() * (.38 + Math.max(0, -dy) * .3 + rnd(0, .1));
      b.vy = -Math.sqrt(2 * g * lift);
      b.vx = dx * Math.min(W(), 1100) * rnd(.3, .7) + rnd(-30, 30);   // a hard side-on hit is still catchable, just
      squash(Math.atan2(dy, dx) * 180 / Math.PI); jig(); b.spin += dx * 60;
      state = 'him';
      if (touches % 5 === 0) { setPose('thumbs'); setTimeout(() => { if (pose === 'thumbs' && state === 'him') setPose('run'); }, 450); }
    }

    function step(now) {
      const dt = Math.min(.033, (now - (last || now)) / 1000); last = now;
      const t = (now - t0) / 1000; poseT += dt;
      // the ball
      b.vy += g * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.spin += b.vx * dt * .8;
      const r = R();
      if ((b.x < r && b.vx < 0) || (b.x > W() - r && b.vx > 0)) { b.vx = -b.vx * .7; b.x = Math.min(W() - r, Math.max(r, b.x)); squash(90); }
      if (b.y < r && b.vy < 0) { b.vy = -b.vy * .6; b.y = r; squash(0); }
      // him: run to where it will come down, kick it if it's within reach
      if (state === 'him' || state === 'intro-drop') {
        const L = landing(), tgt = Math.min(W() - tall() * .2, Math.max(tall() * .2, L.x));
        const want = Math.max(-vmax(), Math.min(vmax(), (tgt - fx) * 6));
        fvx += (want - fvx) * Math.min(1, dt * 7);
        if (pose !== 'kick' && pose !== 'cheer' && pose !== 'thumbs') setPose(Math.abs(fvx) > 30 ? 'run' : 'idle');
        if (b.vy > 0 && b.y >= kickY() && b.y <= kickY() + r * 2) {
          if (Math.abs(b.x - fx) <= reach()) hisKick();
          else if (b.y > kickY() + r) { state = 'gone'; }
        }
      } else if (state === 'you' && pose !== 'cheer') {
        // while it's your turn he drifts back towards the middle, like a keeper resetting
        const home = W() * .5, want = Math.max(-vmax() * .45, Math.min(vmax() * .45, (home - fx) * 3));
        fvx += (want - fvx) * Math.min(1, dt * 5);
        if (pose === 'kick' && poseT > .34) setPose(Math.abs(fvx) > 30 ? 'run' : 'idle');
        else if (pose !== 'kick') setPose(Math.abs(fvx) > 30 ? 'run' : 'idle');
      } else if (pose !== 'cheer' && pose !== 'shrug' && pose !== 'slip') {
        fvx *= Math.pow(.02, dt);
        if (pose === 'kick' && poseT > .34) setPose('idle');
        if (pose === 'run' && Math.abs(fvx) < 30) setPose('idle');
      } else fvx *= Math.pow(.02, dt);
      if (pose === 'kick' && poseT > .34 && state !== 'him') setPose('idle');
      fx = Math.min(W() - tall() * .2, Math.max(tall() * .2, fx + fvx * dt));
      runPhase += Math.abs(fvx) * dt / (tall() * .09);
      lean = Math.max(-7, Math.min(7, fvx / vmax() * 7));
      // the floor
      if (b.y >= floor() - r) {
        b.y = floor() - r;
        if (state === 'you') { state = 'drop'; bounces = 0; setPose('cheer'); }
        if (state === 'him' || state === 'gone') {
          if (state === 'him') state = 'gone';
          if (!slipped && pose !== 'shrug') setPose('shrug');
          state = 'drop-his'; bounces = 0;
        }
        if (state === 'drop' || state === 'drop-his') {
          squash(0);
          if (bounces++ < 3 && Math.abs(b.vy) > 120) { b.vy = -Math.abs(b.vy) * .45; b.vx *= .8; }
          else { b.vy = 0; return end(state === 'drop-his'); }
        }
      }
      placeMe(t); drawBall();
      raf = requestAnimationFrame(step);
    }

    // your touches: anywhere near the ball counts; everything else on the page still works
    // rematch: no fade, no reset. The ball pops up from wherever it stopped and he goes after it
    const again = () => {
      if (state !== 'over') return;
      cancelAnimationFrame(raf);
      touches = 0; slips = false; slipped = false; bounces = 0;
      setPose('idle'); playing(0);
      window.Sound && Sound.play('tap');
      b.y = Math.min(b.y, floor() - R() - 1);
      launch(Math.min(W() * .9, Math.max(W() * .1, fx + (b.x < fx ? 1 : -1) * W() * .05)), H() * .3);
      state = 'him'; last = 0; raf = requestAnimationFrame(step);
    };
    function hit(e) {
      const onBall = Math.hypot(e.clientX - b.x, e.clientY - b.y) < Math.max(R() * 2, 48);
      if (state === 'over' && onBall) { e.preventDefault(); e.stopPropagation(); swallow = performance.now(); return again(); }   // tap the ball to go again
      if (state !== 'you') return;
      if (onBall) {
        e.preventDefault(); e.stopPropagation(); yourKick(e.clientX, e.clientY); swallow = performance.now();
      }
    }
    let swallow = -1;
    function eat(e) { if (performance.now() - swallow < 600) { e.preventDefault(); e.stopPropagation(); swallow = -1; } }
    addEventListener('pointerdown', hit, true);
    addEventListener('click', eat, true);

    // he appears where the figure was, as a shadow first, then the lights come up on him
    ready.then(() => {
      if (!on) return;
      t0 = performance.now();
      placeMe(0);
      requestAnimationFrame(() => { ov.classList.add('in'); me.classList.remove('dark'); });
      // the ring round his head becomes the ball, the same size it already is
      setTimeout(() => {
        if (!on) return;
        b.x = fx; b.y = floor() - (SH - HEADY) * s; b.vx = 0; b.vy = 0;
        ball.hidden = false; ball.classList.add('pop'); drawBall();
        setTimeout(() => {
          if (!on) return;
          ball.classList.remove('pop');
          g = gravity(); b.vy = -H() * .25; b.vx = rnd(-20, 20);
          state = 'him';
          last = 0; raf = requestAnimationFrame(step);
        }, 900);
      }, reduce ? 200 : 900);
      // idle until then
      const idle = now => { if (!on || state !== 'intro') return; placeMe((now - t0) / 1000); requestAnimationFrame(idle); };
      requestAnimationFrame(idle);
    });

    // "hire me" opens an email to Atul with the subject already filled in
    const hireMail = () => {
      const m = (o.mail || 'mailto:atul_s@nid.edu').split('?')[0];
      return m + '?subject=' + encodeURIComponent(SAY.hired);
    };
    function end(won) {
      state = 'over';
      if (touches > best) { best = touches; try { localStorage.setItem(BEST, best); } catch (e) {} }
      const lines = won ? SAY.won(touches, slipped) : SAY.lost(touches);
      words([...lines, SAY.count(touches, best)], [
        ['hire me', null, hireMail()],
        ['rematch', again],
        [SAY.leave, () => close()],
      ]);
      // he keeps cheering, shrugging or lying there for a bit; the ball rolls to a stop
      const after = now => {
        if (!on || state !== 'over') return;
        const dt = Math.min(.033, (now - (last || now)) / 1000); last = now; poseT += dt;
        b.vx *= Math.pow(.35, dt); b.x += b.vx * dt; b.spin += b.vx * dt * 2.2;
        if ((b.x < R() && b.vx < 0) || (b.x > W() - R() && b.vx > 0)) b.vx = -b.vx * .5;
        fvx *= Math.pow(.02, dt); fx += fvx * dt; lean = 0;
        if (pose === 'cheer' && poseT > 1.6) setPose('peace');
        if ((pose === 'peace' || pose === 'shrug' || pose === 'idle') && poseT > 6) setPose('cross');   // left waiting: arms crossed
        placeMe((now - t0) / 1000); drawBall();
        raf = requestAnimationFrame(after);
      };
      raf = requestAnimationFrame(after);
    }
    function close() {
      if (!on) return; on = false;
      cancelAnimationFrame(raf);
      removeEventListener('keydown', key); removeEventListener('resize', place); removeEventListener('pointerdown', hit, true); removeEventListener('click', eat, true);
      ov.classList.remove('in'); say.remove();
      VARS.forEach(v => before[v] ? root.style.setProperty(v, before[v]) : root.style.removeProperty(v));
      root.style.overflow = wasOverflow;
      root.classList.remove('ku-playing');
      setTimeout(() => ov.remove(), 300);
      o.onClose && o.onClose();
    }
    const key = e => { if (e.key === 'Escape') close(); };
    const place = () => { fit(); fx = Math.min(W() - tall() * .2, Math.max(tall() * .2, fx)); placeMe(); drawBall(); placeSay(); };
    addEventListener('keydown', key); addEventListener('resize', place);
  }

  // styles live here, so nothing loads for visitors who never play
  const st = document.createElement('style');
  st.textContent = `
  .ku-playing #thing, .ku-playing #glow, .ku-playing .psst { visibility: hidden; }
  .ku { position: fixed; inset: 0; z-index: 30; pointer-events: none; opacity: 0; transition: opacity .3s; }
  .ku.in { opacity: 1; }
  .ku-me { position: absolute; left: 0; top: 0; image-rendering: pixelated; image-rendering: crisp-edges; transition: filter .9s ease; }
  .ku-me.dark { filter: brightness(0); }
  :root[data-dark] .ku-me.dark { filter: brightness(0) invert(.12); }
  .ku-ball { position: absolute; left: 0; top: 0; will-change: transform; }
  .ku-ball.pop { animation: kuPop .5s cubic-bezier(.2,.9,.3,1.4); }
  @keyframes kuPop { from { opacity: 0; } }
  .ku-ball svg { width: 100%; height: 100%; display: block; overflow: visible; }
  .ku-ball .edge { fill: none; stroke: var(--fg); stroke-width: 14; }
  .ku-ball .ring { fill: none; stroke: #16b24a; stroke-width: 11; }
  .ku-ball text { font: 800 8.4px Inter, system-ui, sans-serif; fill: #fff; transform-box: fill-box; transform-origin: center; }
  /* kicked: the letters jump about, one after another */
  .ku-ball.jig text { animation: kuJig .55s cubic-bezier(.3,1.6,.5,1) calc(var(--i) * 22ms) both; }
  @keyframes kuJig { 30% { transform: translateY(5px) rotate(-14deg) scale(1.25); } 60% { transform: translateY(-3px) rotate(10deg); } }
  /* the words: the landing's own type, right-aligned on the right */
  .ku-say { position: fixed; z-index: 31; text-align: right; max-width: 34ch; color: var(--fg);
            font-size: var(--size); line-height: var(--lh-land, 1.32); letter-spacing: var(--ls-read, -.025em); }
  .ku-say p { margin: 0; }
  .ku-say .ku-quiet { color: var(--mute); }
  .ku-say .ku-links { margin-top: calc(var(--step, 1em) / 2); }
  .ku-say button, .ku-say a { font: inherit; letter-spacing: inherit; color: var(--fg); background: none; border: 0; padding: 0;
                              cursor: pointer; text-decoration: none; }
  .ku-say button:hover, .ku-say a:hover { text-decoration: underline; text-underline-offset: .2em; }
  @media (prefers-reduced-motion: reduce) { .ku, .ku-me { transition: none; } .ku-ball.jig text, .ku-ball.pop { animation: none; } }
  `;
  document.head.appendChild(st);
  return { start, get on() { return on; } };
})();
