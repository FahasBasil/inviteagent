/* InviteAgent kit — core engine
   1. reads wedding.json
   2. loads the chosen theme, intro and cursor from wedding.json "design"
   3. fills every [data-k], [data-href], [data-src] on the page
   4. runs the shared parts: calendar, countdown, flip card, music, RSVP, falling petals */
window.Kit = { intros: {}, cursors: {} };

(() => {
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DEFAULT_DESIGN = { theme: 'crimson', intro: 'dervish', cursor: 'gold-dust' };

  // ---------- loaders ----------
  const loadCSS = href => new Promise((ok, fail) => { const l = $('theme'); l.onload = ok; l.onerror = () => fail(new Error('theme ' + href)); l.href = href; });
  const loadJS = src => new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => fail(new Error('script ' + src)); document.head.appendChild(s); });
  const addStyle = css => { if (!css) return; const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); };
  const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  // shared ornament: a ring of 8-point stars (used by the hero and some intros)
  Kit.mandala = () => {
    let m = ''; for (let i = 0; i < 12; i++) m += `<use href="#star" x="-50" y="-250" width="100" height="100" transform="rotate(${i * 30})"/>`;
    return m + '<use href="#star" x="-160" y="-160" width="320" height="320"/><circle r="290" fill="none" style="stroke:var(--gold)" stroke-opacity=".4"/><circle r="200" fill="none" style="stroke:var(--gold)" stroke-opacity=".3" stroke-dasharray="2 8"/>';
  };

  async function main() {
    const res = await fetch('wedding.json');
    if (!res.ok) throw new Error('wedding.json ' + res.status);
    const WD = await res.json();
    const design = Object.assign({}, DEFAULT_DESIGN, WD.design);

    // ---------- 1. load the chosen kit parts ----------
    await loadCSS(`kit/themes/${design.theme}.css`);
    await Promise.all([loadJS(`kit/intros/${design.intro}.js`), loadJS(`kit/cursors/${design.cursor}.js`)]);
    const INTRO = Kit.intros[design.intro], CURSOR = Kit.cursors[design.cursor];
    if (!INTRO || !CURSOR) throw new Error('unknown intro or cursor in wedding.json design');
    addStyle(INTRO.css); addStyle(CURSOR.css);
    const intro = $('intro');
    intro.innerHTML = INTRO.html(WD);
    document.querySelectorAll('[data-mandala]').forEach(el => el.innerHTML = Kit.mandala());

    // ---------- 2. fill the page from wedding.json ----------
    const tz = WD.timezone, N = new Date(WD.nikah.start), RS = new Date(WD.reception.start), RE = new Date(WD.reception.end);
    const f = (d, o, loc = 'en-GB') => new Intl.DateTimeFormat(loc, { timeZone: tz, ...o }).format(d);
    const time = d => f(d, { hour: 'numeric', minute: '2-digit', hour12: true }, 'en-US');
    const longDate = d => f(d, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(/^(\w+) /, '$1, ');
    const part = (d, p) => f(d, { [p]: p === 'year' ? 'numeric' : p === 'weekday' || p === 'month' ? 'long' : 'numeric' });
    const mlDays = { Sunday: 'ഞായറാഴ്ച', Monday: 'തിങ്കളാഴ്ച', Tuesday: 'ചൊവ്വാഴ്ച', Wednesday: 'ബുധനാഴ്ച', Thursday: 'വ്യാഴാഴ്ച', Friday: 'വെള്ളിയാഴ്ച', Saturday: 'ശനിയാഴ്ച' };
    const K = {
      groom: WD.groom.name, bride: WD.bride.name, groomParent: WD.groom.parent, brideParent: WD.bride.parent,
      monogram: WD.monogram, tzLabel: WD.timezoneLabel, nikahNote: WD.nikah.note, nikahVenue: WD.nikah.venue, receptionPlace: WD.reception.place,
      weekday: part(N, 'weekday'), day: part(N, 'day'), monthYear: f(N, { month: 'long', year: 'numeric' }), time: time(N),
      dateDots: f(N, { day: '2-digit', month: '2-digit', year: 'numeric' }).replace(/\//g, ' · '),
      nikahLong: `${longDate(N)} · ${time(N)}`, receptionLong: `${longDate(RS)} · ${time(RS)} – ${time(RE)}`,
      cardCaption: `Nikkah · ${f(N, { day: 'numeric', month: 'long', year: 'numeric' })}`,
      mlLine: `നിക്കാഹ് · ${mlDays[part(N, 'weekday')] || ''}`
    };
    const get = p => p.split('.').reduce((o, k) => o && o[k], WD);
    document.querySelectorAll('[data-k]').forEach(el => { if (K[el.dataset.k] != null) el.textContent = K[el.dataset.k]; });
    document.querySelectorAll('[data-href]').forEach(el => { const v = get(el.dataset.href); if (v) el.href = v; });
    document.querySelectorAll('[data-src]').forEach(el => { const v = get(el.dataset.src); if (v) el.src = v; });
    document.querySelector('.hero .bgi').style.backgroundImage = `url(${WD.images.hero})`;
    document.title = `${WD.groom.name} & ${WD.bride.name} Nikkah`;
    $('names').setAttribute('aria-label', `${WD.groom.name} and ${WD.bride.name}`);

    // names appear letter by letter, each word kept on one line
    const txt = `${WD.groom.name} & ${WD.bride.name}`; let li = 0;
    $('names').innerHTML = txt.split(' ').map(w => '<span class="w">' + [...w].map(c => `<span class="l${c === '&' ? ' amp' : ''}" style="transition-delay:${(.9 + (li++) * .07).toFixed(2)}s" aria-hidden="true">${c === '&' ? '&amp;' : c}</span>`).join('') + '</span>').join(' ');

    // small stars over the Nikah venue picture
    let vs = '', seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 30; i++) vs += `<circle cx="${(rnd() * 400).toFixed(0)}" cy="${(rnd() * 150).toFixed(0)}" r="${(rnd() * 1.4 + .4).toFixed(1)}"/>`;
    $('vstars').innerHTML = vs;

    // ---------- 3. calendar for the Nikah's month, event days circled ----------
    const localMonth = d => new Date(d.toLocaleString('en-US', { timeZone: tz })).getMonth();
    const y = +part(N, 'year'), mo = localMonth(N);
    const first = new Date(Date.UTC(y, mo, 1)).getUTCDay(), days = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
    const evDays = [N, RS].filter(d => localMonth(d) === mo).map(d => +part(d, 'day'));
    const cells = Array(first).fill('<td></td>');
    for (let d = 1; d <= days; d++) cells.push(evDays.includes(d) ? `<td class="ev"><span>${d}</span></td>` : `<td>${d}</td>`);
    while (cells.length % 7) cells.push('<td></td>');
    let rows = ''; for (let i = 0; i < cells.length; i += 7) rows += '<tr>' + cells.slice(i, i + 7).join('') + '</tr>';
    $('calb').innerHTML = rows;
    const utc = d => new Date(d).toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    $('gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(`Nikkah of ${WD.groom.name} & ${WD.bride.name}`) + '&dates=' + utc(WD.nikah.start) + '/' + utc(WD.nikah.end) + '&location=' + encodeURIComponent(WD.nikah.venue) + '&details=' + encodeURIComponent(`${WD.nikah.note}. Reception: ${WD.reception.place}, ${time(RS)} – ${time(RE)}.`);

    // ---------- 4. countdown rings ----------
    const units = [['Days', 864e5, 30], ['Hours', 36e5, 24], ['Mins', 6e4, 60], ['Secs', 1e3, 60]];
    const C = 2 * Math.PI * 46, pad = n => String(n).padStart(2, '0');
    $('cdg').innerHTML = units.map((u, i) => `<div class="ringc"><svg viewBox="0 0 100 100"><circle class="tr" cx="50" cy="50" r="46"/><circle class="pg" id="p${i}" cx="50" cy="50" r="46" stroke-dasharray="${C.toFixed(1)}"/></svg><div><b id="v${i}">0</b><span>${u[0]}</span></div></div>`).join('');
    const tick = () => {
      const ms = Math.max(0, N.getTime() - Date.now()); const v = []; let r = ms;
      for (const u of units) { const q = Math.floor(r / u[1]); v.push(q); r -= q * u[1]; }
      v.forEach((x, i) => { $('v' + i).textContent = i ? pad(x) : x; $('p' + i).style.strokeDashoffset = (C * (1 - Math.min(x, units[i][2]) / units[i][2])).toFixed(1); });
      $('cline').textContent = ms ? `${v[0]} days, ${v[1]} hours and ${v[2]} minutes until the Nikkah, in shaa Allah.` : 'Alhamdulillah, the day has come.';
    };
    tick(); setInterval(tick, 1000);

    // ---------- 5. flip card and reveal-on-scroll ----------
    const card = $('card'), flip = () => card.classList.toggle('on');
    card.addEventListener('click', flip);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
    $('turn').addEventListener('click', flip);
    const rvs = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window && !reduce) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
      rvs.forEach(el => io.observe(el));
    } else rvs.forEach(el => el.classList.add('in'));

    // ---------- 6. effects canvas: shared by petals and the chosen cursor ----------
    const cv = $('fx'), cx = cv.getContext('2d'); let W = 0, H = 0;
    const size = () => { const dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
    const parts = [];
    const FX = { cx, reduce, get W() { return W; }, get H() { return H; }, color: cssVar, add(p) { if (parts.length < 900) parts.push(p); } };
    // a petal shape any module can draw
    FX.petal = (x, y, s, a, squash, c1, c2) => {
      cx.save(); cx.translate(x, y); cx.rotate(a); cx.scale(1, squash);
      const g = cx.createLinearGradient(-s, 0, s, 0); g.addColorStop(0, c1); g.addColorStop(1, c2); cx.fillStyle = g;
      cx.beginPath(); cx.moveTo(0, -s); cx.bezierCurveTo(s, -s * .6, s * .8, s * .7, 0, s); cx.bezierCurveTo(-s * .8, s * .7, -s, -s * .6, 0, -s); cx.fill(); cx.restore();
    };
    // ambient falling petals, coloured by the theme
    const PA = cssVar('--petal-a'), PB = cssVar('--petal-b'), PC = cssVar('--petal-c');
    const petals = [], NP = innerWidth < 600 ? 14 : 22;
    const mk = y0 => ({ x: Math.random() * W, y: y0 ?? -20 - Math.random() * H, s: 6 + Math.random() * 7, vy: .35 + Math.random() * .6, a: Math.random() * 6.28, va: (Math.random() - .5) * .03, ph: Math.random() * 6.28, light: Math.random() < .2 });
    for (let i = 0; i < NP; i++) petals.push(mk(Math.random() * H));
    const frame = () => {
      cx.clearRect(0, 0, W, H);
      if (!reduce) {
        cx.globalAlpha = .75;
        for (const p of petals) { p.y += p.vy; p.ph += .03; p.x += Math.sin(p.ph) * .5; p.a += p.va; if (p.y > H + 20) Object.assign(p, mk(-20)); FX.petal(p.x, p.y, p.s, p.a, .55 + .45 * Math.sin(p.ph), p.light ? PC : PA, p.light ? PB : PB); }
        cx.globalAlpha = 1;
      }
      for (let i = parts.length - 1; i >= 0; i--) if (!parts[i].step(cx)) parts.splice(i, 1);
      cx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    CURSOR.init(FX);
    const burst = (x, y, n) => CURSOR.burst(FX, x, y, n);
    addEventListener('pointerdown', e => burst(e.clientX, e.clientY, e.pointerType === 'mouse' ? 8 : 14));

    // ---------- 7. music ----------
    let playing = false, fadeT = null; const mus = $('mus');
    const au = WD.song ? new Audio(WD.song) : null;
    if (au) { au.loop = true; au.preload = 'auto'; au.volume = 0; } else mus.hidden = true;
    const fade = (to, ms) => { clearInterval(fadeT); const from = au.volume, st = performance.now(); fadeT = setInterval(() => { const k = Math.min(1, (performance.now() - st) / ms); au.volume = from + (to - from) * k; if (k >= 1) { clearInterval(fadeT); if (to === 0) au.pause(); } }, 50); };
    const startMusic = () => { if (!au || playing) return; au.play().then(() => { playing = true; fade(.85, 2500); mus.classList.add('on'); mus.setAttribute('aria-pressed', 'true'); const t = $('tapm'); if (t) t.textContent = 'Now playing · tap the music button to pause'; }).catch(() => {}); };
    const stopMusic = () => { playing = false; fade(0, 600); mus.classList.remove('on'); mus.setAttribute('aria-pressed', 'false'); };
    mus.addEventListener('click', () => playing ? stopMusic() : startMusic());
    if (!au && $('tapm')) $('tapm').hidden = true;

    // ---------- 8. open the intro ----------
    intro.addEventListener('pointerdown', e => { if (!e.target.closest('#open')) startMusic(); });
    $('open').addEventListener('click', () => {
      startMusic();
      const ms = INTRO.open(intro);
      document.body.classList.remove('lock'); document.body.classList.add('opened');
      burst(innerWidth / 2, innerHeight / 2, 60);
      setTimeout(() => intro.classList.add('gone'), reduce ? 0 : ms);
    });
    $('replay').addEventListener('click', () => {
      scrollTo({ top: 0 }); document.body.classList.remove('opened'); document.body.classList.add('lock');
      intro.classList.remove('gone'); requestAnimationFrame(() => requestAnimationFrame(() => INTRO.reset(intro)));
    });

    // ---------- 9. RSVP (demo: replies are not sent anywhere yet) ----------
    const dlg = $('dlg');
    $('rsvpBtn').addEventListener('click', () => { $('formwrap').style.display = ''; $('thanks').style.display = 'none'; try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } });
    $('cancel').addEventListener('click', () => dlg.close()); $('tclose').addEventListener('click', () => dlg.close());
    $('f').addEventListener('submit', e => {
      e.preventDefault(); const n = $('nm').value.trim() || 'Dear guest';
      $('tk').textContent = $('y').checked ? `${n}, we’ve noted ${$('ct').value} guest(s). We look forward to celebrating with you. (Demo: on the live site this reply reaches the family.)` : `${n}, thank you for letting us know. Please keep us in your duas. (Demo: on the live site this reply reaches the family.)`;
      $('formwrap').style.display = 'none'; $('thanks').style.display = 'block'; burst(innerWidth / 2, innerHeight / 2, 40);
    });
  }

  main().catch(err => {
    console.error(err);
    document.body.classList.remove('lock');
    const i = $('intro'); if (i) i.remove();
    document.body.insertAdjacentHTML('afterbegin', `<p style="position:relative;z-index:99;margin:0;padding:14px 18px;background:#fbf3e6;color:#4a0812;font:15px Jost,sans-serif">This invitation could not load (${String(err.message).replace(/[<>&]/g, '')}). If you are testing locally, open it through a web server (see README).</p>`);
  });
})();
