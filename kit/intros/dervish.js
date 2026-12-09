/* Intro: whirling dervish
   A Sufi dervish spins in front of a turning gold star pattern.
   On open, the cover closes in a shrinking circle. */
Kit.intros['dervish'] = {
  css: `#intro{display:grid;place-items:center;text-align:center;padding:24px;background:radial-gradient(70% 60% at 50% 45%,var(--crim),var(--bg) 60%,var(--deep));clip-path:circle(150% at 50% 50%);transition:clip-path 1.5s cubic-bezier(.7,0,.2,1)}
#intro.go{clip-path:circle(0% at 50% 50%)}
.mandala{position:absolute;left:50%;top:46%;width:min(150vw,900px);aspect-ratio:1;transform:translate(-50%,-50%);opacity:.32;animation:spin 90s linear infinite}
.mandala svg{width:100%;height:100%}
@keyframes spin{to{transform:translate(-50%,-50%) rotate(360deg)}}
.ii{position:relative;max-width:520px}
.dervish{width:170px;height:230px;margin:0 auto 4px;display:block;overflow:visible}
.upper{transform-box:view-box;transform-origin:100px 0;animation:turn .64s ease-in-out infinite alternate}
@keyframes turn{from{transform:scaleX(1)}to{transform:scaleX(-1)}}
.orbit{animation:orb .9s linear infinite}.o2{animation-duration:.6s}
@keyframes orb{to{stroke-dashoffset:-70}}
.ii .ar{font-size:clamp(22px,5vw,30px);color:var(--gold2);margin:0}
.ii .t{margin:8px 0 2px;font:500 20px "Cormorant Garamond",serif;color:var(--soft)}
.ii .nm{font-size:clamp(56px,13vw,84px);line-height:1.1;color:var(--ink)}
.ii .nm span{color:var(--gold)}
.ii .btn{margin-top:18px}
.ii small{display:block;margin-top:14px;color:var(--soft);font-size:14px}`,
  html: () => `<div class="mandala" aria-hidden="true"><svg viewBox="-300 -300 600 600" data-mandala></svg></div>
  <div class="ii">
    <svg class="dervish" viewBox="0 0 200 270" aria-hidden="true">
      <defs>
        <pattern id="pleat" width="22" height="270" patternUnits="userSpaceOnUse">
          <rect width="22" height="270" fill="#fbf3e6"/>
          <rect x="15" width="7" height="270" fill="#d9c7ad"/>
          <rect x="13" width="2" height="270" fill="#efe2cc"/>
          <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="-22 0" dur=".32s" repeatCount="indefinite"/>
        </pattern>
        <linearGradient id="cyl" x1="0" x2="1"><stop offset="0" stop-color="#3a050d" stop-opacity=".55"/><stop offset=".3" stop-color="#3a050d" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#3a050d" stop-opacity=".6"/></linearGradient>
        <radialGradient id="shad"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
        <linearGradient id="hat" x1="0" x2="1"><stop offset="0" stop-color="#5a3a1e"/><stop offset=".55" stop-color="#9a6c3e"/><stop offset="1" stop-color="#4a2e16"/></linearGradient>
      </defs>
      <ellipse cx="100" cy="258" rx="92" ry="10" fill="url(#shad)"/>
      <g fill="none" stroke="#f5dc9e" stroke-opacity=".35" stroke-width="1.2"><ellipse class="orbit" cx="100" cy="196" rx="96" ry="16" stroke-dasharray="40 30"/><ellipse class="orbit o2" cx="100" cy="150" rx="70" ry="10" stroke-dasharray="20 40"/></g>
      <path id="sk" d="M88 118 H112 C128 160 160 205 186 244 Q143 256 100 250 Q57 256 14 244 C40 205 72 160 88 118Z" fill="url(#pleat)">
        <animate attributeName="d" dur="1.3s" repeatCount="indefinite" values="M88 118 H112 C128 160 160 205 186 244 Q143 256 100 250 Q57 256 14 244 C40 205 72 160 88 118Z;M88 118 H112 C128 160 162 203 190 238 Q145 258 100 246 Q55 254 12 248 C40 205 72 160 88 118Z;M88 118 H112 C128 160 160 205 186 244 Q143 256 100 250 Q57 256 14 244 C40 205 72 160 88 118Z"/>
      </path>
      <path d="M88 118 H112 C128 160 160 205 186 244 Q143 256 100 250 Q57 256 14 244 C40 205 72 160 88 118Z" fill="url(#cyl)">
        <animate attributeName="d" dur="1.3s" repeatCount="indefinite" values="M88 118 H112 C128 160 160 205 186 244 Q143 256 100 250 Q57 256 14 244 C40 205 72 160 88 118Z;M88 118 H112 C128 160 162 203 190 238 Q145 258 100 246 Q55 254 12 248 C40 205 72 160 88 118Z;M88 118 H112 C128 160 160 205 186 244 Q143 256 100 250 Q57 256 14 244 C40 205 72 160 88 118Z"/>
      </path>
      <path d="M186 244 Q143 256 100 250 Q57 256 14 244" fill="none" stroke="#d9b064" stroke-width="3">
        <animate attributeName="d" dur="1.3s" repeatCount="indefinite" values="M186 244 Q143 256 100 250 Q57 256 14 244;M190 238 Q145 258 100 246 Q55 254 12 248;M186 244 Q143 256 100 250 Q57 256 14 244"/>
      </path>
      <g class="upper">
        <path d="M89 70 Q100 64 111 70 L114 120 H86Z" fill="#fbf3e6"/>
        <path d="M100 70 V120" stroke="#d9c7ad" stroke-width="1.5"/>
        <rect x="86" y="114" width="28" height="6" rx="2" fill="#d9b064"/>
        <path d="M108 76 Q126 64 140 46 L146 38" stroke="#fbf3e6" stroke-width="9" stroke-linecap="round" fill="none"/>
        <ellipse cx="149" cy="34" rx="5" ry="6.5" fill="#e8c4a0" transform="rotate(25 149 34)"/>
        <path d="M92 78 Q74 90 62 98 L52 103" stroke="#fbf3e6" stroke-width="9" stroke-linecap="round" fill="none"/>
        <ellipse cx="48" cy="105" rx="5" ry="6.5" fill="#e8c4a0" transform="rotate(-60 48 105)"/>
        <g transform="rotate(14 100 60)">
          <ellipse cx="100" cy="58" rx="9" ry="10.5" fill="#e8c4a0"/>
          <path d="M92 50 Q91 22 100 14 Q109 22 108 50Z" fill="url(#hat)"/>
        </g>
      </g>
    </svg>
    <p class="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
    <p class="t">The Nikkah of</p>
    <div class="nm script"><b data-k="groom" style="font-weight:400">Abdulla</b> <span>&amp;</span> <b data-k="bride" style="font-weight:400">Sahar</b></div>
    <button class="btn" id="open">Open invitation</button>
    <small id="tapm">Tap anywhere for music</small>
  </div>`,
  open(el) { el.classList.add('go'); return 1550; },   // returns how long the animation takes (ms)
  reset(el) { el.classList.remove('go'); }
};
