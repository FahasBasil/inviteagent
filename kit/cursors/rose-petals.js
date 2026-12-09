/* Cursor: rose petals
   A soft petal-coloured dot and ring; moving sheds small petals that spin and float down.
   Taps scatter a handful of petals. Petal colours come from the theme. */
(() => {
  const css = `
.kc-dot,.kc-ring{position:fixed;left:0;top:0;pointer-events:none;z-index:60;border-radius:50%;display:none}
.kc-dot{width:9px;height:9px;margin:-4.5px 0 0 -4.5px;background:var(--petal-b);box-shadow:0 0 10px var(--petal-b)}
.kc-ring{width:40px;height:40px;margin:-20px 0 0 -20px;border:1.5px solid color-mix(in srgb,var(--petal-b) 70%,transparent);transition:width .3s,height .3s,margin .3s,background .3s}
.kc-ring.big{width:66px;height:66px;margin:-33px 0 0 -33px;background:color-mix(in srgb,var(--petal-b) 14%,transparent)}
@media (pointer:fine){body.fine,body.fine a,body.fine button,body.fine [role=button]{cursor:none}body.fine .kc-dot,body.fine .kc-ring{display:block}}`;

  let A, B, C;
  const petal = (FX, x, y, fast) => {
    const p = { x, y, s: 3 + Math.random() * (fast ? 6 : 4), vx: (Math.random() - .5) * (fast ? 6 : 1.2), vy: fast ? -Math.random() * 4 - 1 : Math.random() * .5 + .2, a: Math.random() * 6.28, va: (Math.random() - .5) * .2, ph: Math.random() * 6.28, life: 1, light: Math.random() < .25 };
    p.step = () => {
      p.x += p.vx + Math.sin(p.ph) * .4; p.y += p.vy; p.vy += .03; p.vx *= .97; p.a += p.va; p.ph += .08; p.life -= .011;
      if (p.life <= 0) return false;
      FX.cx.globalAlpha = Math.min(1, p.life * 1.4); FX.petal(p.x, p.y, p.s, p.a, .5 + .5 * Math.abs(Math.sin(p.ph)), p.light ? C : A, B); return true;
    };
    FX.add(p);
  };

  Kit.cursors['rose-petals'] = {
    css,
    init(FX) {
      A = FX.color('--petal-a'); B = FX.color('--petal-b'); C = FX.color('--petal-c');
      if (FX.reduce) return;
      if (matchMedia('(pointer:fine)').matches) {
        document.body.classList.add('fine');
        const dot = document.createElement('div'), ring = document.createElement('div');
        dot.className = 'kc-dot'; ring.className = 'kc-ring'; document.body.append(dot, ring);
        let mx = -100, my = -100, rx = -100, ry = -100, last = 0;
        addEventListener('pointermove', e => {
          mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`;
          const now = performance.now(); if (now - last > 45) { petal(FX, mx, my); last = now; }
        });
        const follow = () => { rx += (mx - rx) * .14; ry += (my - ry) * .14; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(follow); }; follow();
        document.addEventListener('pointerover', e => ring.classList.toggle('big', !!e.target.closest('a,button,[role=button],input,select,textarea,label')));
      } else {
        addEventListener('pointermove', e => { if (Math.random() < .2) petal(FX, e.clientX, e.clientY); }, { passive: true });
      }
    },
    burst(FX, x, y, n) { for (let i = 0; i < Math.ceil(n * .8); i++) petal(FX, x, y, true); }
  };
})();
