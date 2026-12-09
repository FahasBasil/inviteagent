/* Cursor: gold dust
   A gold dot and a trailing ring replace the mouse pointer; moving leaves twinkling
   gold grains that drift down, with an occasional 8-point sparkle. Taps burst. */
(() => {
  const css = `
.kc-dot,.kc-ring{position:fixed;left:0;top:0;pointer-events:none;z-index:60;border-radius:50%;display:none}
.kc-dot{width:8px;height:8px;margin:-4px 0 0 -4px;background:var(--gold2);box-shadow:0 0 12px var(--gold2)}
.kc-ring{width:38px;height:38px;margin:-19px 0 0 -19px;border:1px solid color-mix(in srgb,var(--gold2) 75%,transparent);transition:width .3s,height .3s,margin .3s,background .3s}
.kc-ring.big{width:64px;height:64px;margin:-32px 0 0 -32px;background:color-mix(in srgb,var(--gold2) 12%,transparent)}
@media (pointer:fine){body.fine,body.fine a,body.fine button,body.fine [role=button]{cursor:none}body.fine .kc-dot,body.fine .kc-ring{display:block}}`;

  let colors = [];
  // one gold grain: drifts down, twinkles, fades
  const grain = (FX, x, y, fast) => {
    const g = { x: x + (Math.random() - .5) * 10, y: y + (Math.random() - .5) * 10, vx: (Math.random() - .5) * (fast ? 5.4 : .9), vy: fast ? (Math.random() - .8) * 4 : Math.random() * .4 + .15, r: Math.random() * 1.9 + .6, life: 1, c: colors[Math.random() * colors.length | 0], tw: Math.random() * 6.28 };
    g.step = cx => { g.x += g.vx; g.y += g.vy; g.vy += .018; g.vx *= .985; g.life -= .012; g.tw += .3; if (g.life <= 0) return false; cx.globalAlpha = g.life * (.55 + .45 * Math.sin(g.tw)); cx.fillStyle = g.c; cx.beginPath(); cx.arc(g.x, g.y, g.r, 0, 6.283); cx.fill(); return true; };
    FX.add(g);
  };
  // one 8-point sparkle
  const spark = (FX, x, y, v) => {
    const s = { x, y, vx: (Math.random() - .5) * v, vy: (Math.random() - .5) * v - (v > 2 ? 1 : .3), life: 1, s: 1 + Math.random() * 2.2 };
    s.step = cx => {
      s.x += s.vx; s.y += s.vy; s.vy += .04; s.life -= .022; if (s.life <= 0) return false;
      const r = s.s * 2.2 * s.life + 1; cx.globalAlpha = s.life; cx.fillStyle = colors[0]; cx.beginPath();
      for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .35 : r, an = i * Math.PI / 4; cx.lineTo(s.x + Math.cos(an) * rr, s.y + Math.sin(an) * rr); }
      cx.fill(); return true;
    };
    FX.add(s);
  };

  Kit.cursors['gold-dust'] = {
    css,
    init(FX) {
      colors = [FX.color('--gold2'), FX.color('--gold'), '#fff4d6', FX.color('--gold-lo'), FX.color('--gold-hi')];
      if (FX.reduce) return;
      if (matchMedia('(pointer:fine)').matches) {
        document.body.classList.add('fine');
        const dot = document.createElement('div'), ring = document.createElement('div');
        dot.className = 'kc-dot'; ring.className = 'kc-ring'; document.body.append(dot, ring);
        let mx = -100, my = -100, rx = -100, ry = -100, last = 0;
        addEventListener('pointermove', e => {
          mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`;
          const now = performance.now(); if (now - last > 16) { for (let k = 0; k < 3; k++) grain(FX, mx, my); if (Math.random() < .25) spark(FX, mx, my, 1.2); last = now; }
        });
        const follow = () => { rx += (mx - rx) * .16; ry += (my - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(follow); }; follow();
        document.addEventListener('pointerover', e => ring.classList.toggle('big', !!e.target.closest('a,button,[role=button],input,select,textarea,label')));
      } else {
        addEventListener('pointermove', e => { if (Math.random() < .5) grain(FX, e.clientX, e.clientY); }, { passive: true });
      }
    },
    burst(FX, x, y, n) { for (let i = 0; i < n; i++) spark(FX, x, y, 7); for (let i = 0; i < n * 3; i++) grain(FX, x, y, true); }
  };
})();
