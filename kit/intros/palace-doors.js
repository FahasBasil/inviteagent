/* Intro: palace doors
   Two carved doors with gold arches and a gold seal with the couple's monogram.
   On open, the doors slide apart and the seal fades away. */
Kit.intros['palace-doors'] = {
  css: `
#intro{display:grid;place-items:center;overflow:hidden;background:var(--deep)}
#intro .door{position:absolute;top:0;bottom:0;width:50.5%;background:linear-gradient(90deg,var(--band2),var(--red) 60%,var(--band2));transition:transform 1.6s cubic-bezier(.7,0,.2,1)}
#intro .door.l{left:0;border-right:2px solid var(--gold-lo)}
#intro .door.r{right:0;border-left:2px solid var(--gold-lo)}
#intro .door svg{position:absolute;inset:0;width:100%;height:100%}
#intro .knob{position:absolute;top:86%;width:16px;height:16px;margin-top:-8px;border-radius:50%;background:radial-gradient(circle at 35% 30%,var(--gold-hi),var(--gold-lo));box-shadow:0 2px 6px rgba(0,0,0,.4)}
#intro .l .knob{right:22px}#intro .r .knob{left:22px}
#intro.open .l{transform:translateX(-102%)}
#intro.open .r{transform:translateX(102%)}
#intro .seal{position:relative;z-index:2;text-align:center;padding:20px;max-width:520px;transition:opacity .6s,transform .6s}
#intro.open .seal{opacity:0;transform:scale(.85)}
#intro .medal{width:150px;height:150px;margin:0 auto 18px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,var(--gold-hi),var(--gold-lo) 60%,var(--gold-dk));box-shadow:0 0 0 6px color-mix(in srgb,var(--gold2) 18%,transparent),0 14px 30px rgba(0,0,0,.45);animation:breathe 3.5s ease-in-out infinite}
@keyframes breathe{50%{box-shadow:0 0 0 14px color-mix(in srgb,var(--gold2) 10%,transparent),0 14px 30px rgba(0,0,0,.45)}}
#intro .medal b{font:400 46px/1 Allura,cursive;color:var(--wine)}
#intro .ar{font-family:Amiri,serif;direction:rtl;font-size:clamp(20px,4.6vw,26px);color:var(--gold2);margin:0}
#intro .t{margin:8px 0 2px;font:500 20px "Cormorant Garamond",serif;color:var(--soft)}
#intro .nm{font-size:clamp(52px,12vw,78px);line-height:1.1;color:var(--ink)}
#intro .nm span{color:var(--gold)}
#intro .btn{margin-top:18px}
#intro small{display:block;margin-top:14px;color:var(--soft);font-size:14px}`,
  html: () => `
  <div class="door l" aria-hidden="true"><svg viewBox="0 0 200 600" preserveAspectRatio="none"><path d="M30 580V170C30 100 80 60 170 40V580Z" fill="none" style="stroke:var(--gold)" stroke-opacity=".75" stroke-width="2"/><path d="M46 560V180C46 120 88 86 156 70V560Z" fill="none" style="stroke:var(--gold)" stroke-opacity=".35"/><path d="M60 540V190C60 140 96 112 142 98V540Z" fill="none" style="stroke:var(--gold)" stroke-opacity=".2"/></svg><i class="knob"></i></div>
  <div class="door r" aria-hidden="true"><svg viewBox="0 0 200 600" preserveAspectRatio="none"><path d="M170 580V170C170 100 120 60 30 40V580Z" fill="none" style="stroke:var(--gold)" stroke-opacity=".75" stroke-width="2"/><path d="M154 560V180C154 120 112 86 44 70V560Z" fill="none" style="stroke:var(--gold)" stroke-opacity=".35"/><path d="M140 540V190C140 140 104 112 58 98V540Z" fill="none" style="stroke:var(--gold)" stroke-opacity=".2"/></svg><i class="knob"></i></div>
  <div class="seal">
    <div class="medal"><b data-k="monogram">A&amp;S</b></div>
    <p class="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
    <p class="t">The Nikkah of</p>
    <div class="nm script"><b data-k="groom" style="font-weight:400"></b> <span>&amp;</span> <b data-k="bride" style="font-weight:400"></b></div>
    <button class="btn" id="open">Open the doors</button>
    <small id="tapm">Tap anywhere for music</small>
  </div>`,
  open(el) { el.classList.add('open'); return 1700; },
  reset(el) { el.classList.remove('open'); }
};
