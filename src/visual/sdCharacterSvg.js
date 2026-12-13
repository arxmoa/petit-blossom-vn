import { HEROINES, EXPRESSIONS } from '../data/heroines.js';

function renderBackHair(spec, uid) {
  const { hairMain, hairShadow, hairStyle } = spec;
  const line = hairShadow;
  switch (hairStyle) {
    case 'sidePonytail':
      return `
        <g class="sd-hair-sway">
          <path d="M98 154 C60 198 64 290 95 342 C124 314 136 264 133 198 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M126 140 C120 220 126 270 155 292 L285 292 C314 270 320 220 314 140 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" />
        </g>`;
    case 'longStraight':
      return `
        <g class="sd-hair-sway">
          <path d="M114 138 C98 242 100 374 116 446 C158 466 282 466 324 446 C340 374 342 242 326 138 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" />
          <path d="M134 330 Q220 356 306 330 L314 434 Q220 452 126 434 Z" fill="${hairShadow}" opacity="0.22" />
        </g>`;
    case 'twinTails':
      return `
        <g class="sd-hair-sway">
          <path d="M110 150 C50 176 44 292 84 364 C116 340 128 272 126 200 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" />
          <path d="M330 150 C390 176 396 292 356 364 C324 340 312 272 314 200 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" />
          <path d="M132 150 L308 150 L300 265 L140 265 Z" fill="url(#hairGrad-${uid})" />
        </g>`;
    case 'wavyBob':
      return `
        <g class="sd-hair-sway">
          <path d="M114 146 C96 205 102 278 134 316 C175 330 265 330 306 316 C338 278 344 205 326 146 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" />
        </g>`;
    case 'highPonytail':
      return `
        <g class="sd-hair-sway">
          <path d="M220 56 C296 48 368 134 348 270 C334 334 308 356 286 350 C295 270 296 180 250 118 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" />
          <path d="M126 140 C122 212 132 260 158 282 L282 282 C308 260 318 212 314 140 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" />
        </g>`;
    case 'softCurl':
    default:
      return `
        <g class="sd-hair-sway">
          <path d="M112 145 C86 215 92 318 122 372 C164 394 276 394 318 372 C348 318 354 215 328 145 Z" fill="url(#hairGrad-${uid})" stroke="${line}" stroke-width="2.6" />
          <circle cx="114" cy="346" r="24" fill="${hairMain}" stroke="${line}" stroke-width="2.4" />
          <circle cx="326" cy="346" r="24" fill="${hairMain}" stroke="${line}" stroke-width="2.4" />
        </g>`;
  }
}

function renderAccessory(spec) {
  const { accessory, ribbon, outfitSub } = spec;
  switch (accessory) {
    case 'sakuraPin':
      return `
        <g class="sd-accent-sway" transform="translate(132 132) rotate(-14)">
          <circle cx="0" cy="-12" r="9" fill="#ffd9e8" stroke="#e86f99" stroke-width="1.8" />
          <circle cx="11" cy="-3" r="9" fill="#ffd9e8" stroke="#e86f99" stroke-width="1.8" />
          <circle cx="7" cy="10" r="9" fill="#ffd9e8" stroke="#e86f99" stroke-width="1.8" />
          <circle cx="-7" cy="10" r="9" fill="#ffd9e8" stroke="#e86f99" stroke-width="1.8" />
          <circle cx="-11" cy="-3" r="9" fill="#ffd9e8" stroke="#e86f99" stroke-width="1.8" />
          <circle cx="0" cy="0" r="5.5" fill="#ffe680" />
        </g>`;
    case 'catBeret':
      return `
        <g class="sd-accent-sway">
          <path d="M132 104 L152 46 L192 86 Z" fill="#463a75" stroke="#2c2352" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M144 92 L156 60 L178 84 Z" fill="#ffc4d9" />
          <path d="M308 104 L288 46 L248 86 Z" fill="#463a75" stroke="#2c2352" stroke-width="2.5" stroke-linejoin="round" />
          <path d="M296 92 L284 60 L262 84 Z" fill="#ffc4d9" />
          <ellipse cx="220" cy="96" rx="96" ry="29" fill="#51448a" stroke="#2c2352" stroke-width="2.5" />
          <circle cx="272" cy="88" r="6.5" fill="${ribbon}" />
        </g>`;
    case 'twinRibbons':
      return `
        <g class="sd-accent-sway">
          <g transform="translate(112 146) rotate(-22)">
            <path d="M0 0 L-26 -14 L-22 14 Z" fill="${ribbon}" stroke="#c2254b" stroke-width="2.2" />
            <path d="M0 0 L26 -14 L22 14 Z" fill="${ribbon}" stroke="#c2254b" stroke-width="2.2" />
            <circle cx="0" cy="0" r="6.5" fill="#fff5f7" stroke="#c2254b" stroke-width="1.8" />
          </g>
          <g transform="translate(328 146) rotate(22)">
            <path d="M0 0 L-26 -14 L-22 14 Z" fill="${ribbon}" stroke="#c2254b" stroke-width="2.2" />
            <path d="M0 0 L26 -14 L22 14 Z" fill="${ribbon}" stroke="#c2254b" stroke-width="2.2" />
            <circle cx="0" cy="0" r="6.5" fill="#fff5f7" stroke="#c2254b" stroke-width="1.8" />
          </g>
        </g>`;
    case 'moonClip':
      return `
        <g class="sd-accent-sway" transform="translate(302 128) rotate(12)">
          <path d="M6 -18 A20 20 0 1 0 6 18 A14 14 0 1 1 6 -18 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="2" />
          <circle cx="14" cy="-8" r="3.5" fill="#ffffff" />
        </g>`;
    case 'redRibbon':
      return `
        <g class="sd-accent-sway" transform="translate(268 78) rotate(18)">
          <path d="M0 0 L-32 -16 L-26 16 Z" fill="${ribbon}" stroke="#9f1239" stroke-width="2.2" />
          <path d="M0 0 L32 -16 L26 16 Z" fill="${ribbon}" stroke="#9f1239" stroke-width="2.2" />
          <path d="M-4 6 L-18 42 L-2 36 Z" fill="${ribbon}" stroke="#9f1239" stroke-width="1.8" />
          <path d="M4 6 L20 42 L4 36 Z" fill="${ribbon}" stroke="#9f1239" stroke-width="1.8" />
          <circle cx="0" cy="0" r="7.5" fill="#ffe8ec" stroke="#9f1239" stroke-width="1.8" />
        </g>`;
    case 'bunnyEars':
      return `
        <g class="sd-accent-sway">
          <path d="M168 88 C154 20 184 12 198 78 Z" fill="#ffffff" stroke="${outfitSub}" stroke-width="2.6" />
          <path d="M174 78 C166 34 182 30 190 74 Z" fill="#ffd6e6" />
          <path d="M272 88 C286 20 256 12 242 78 Z" fill="#ffffff" stroke="${outfitSub}" stroke-width="2.6" />
          <path d="M266 78 C274 34 258 30 250 74 Z" fill="#ffd6e6" />
          <path d="M148 92 Q220 68 292 92" fill="none" stroke="${ribbon}" stroke-width="7.5" stroke-linecap="round" />
        </g>`;
    default:
      return '';
  }
}

function renderAnimeEye(cx, spec, uid, isExcited = false) {
  const { eyeMain, eyeDeep } = spec;
  return `
    <g>
      <!-- Sclera with soft top shadow -->
      <ellipse cx="${cx}" cy="222" rx="23.5" ry="27.5" fill="#ffffff" />
      <path d="M${cx - 23} 214 Q${cx} 200 ${cx + 23} 214 Q${cx} 206 ${cx - 23} 214 Z" fill="#d8cfe8" opacity="0.55" />
      <!-- Luminous Multi-Layered Anime Iris -->
      <ellipse cx="${cx}" cy="224" rx="19.5" ry="23.5" fill="url(#eyeGrad-${uid})" />
      <!-- Deep Upper Iris Shadow -->
      <path d="M${cx - 19} 218 A19.5 23.5 0 0 1 ${cx + 19} 218 Q${cx} 225 ${cx - 19} 218 Z" fill="${eyeDeep}" opacity="0.62" />
      <!-- Pupil -->
      <ellipse cx="${cx}" cy="226" rx="8.8" ry="11.2" fill="${eyeDeep}" />
      <!-- Luminous Lower Crescent Reflection -->
      <path d="M${cx - 11} 237 Q${cx} 246 ${cx + 11} 237 Q${cx} 242 ${cx - 11} 237 Z" fill="#ffffff" opacity="0.88" />
      <!-- Crisp Dual Catchlights -->
      <circle cx="${cx - 7.5}" cy="213" r="6.2" fill="#ffffff" />
      <circle cx="${cx + 8}" cy="232" r="2.8" fill="#ffffff" opacity="0.94" />
      <circle cx="${cx - 11}" cy="226" r="1.8" fill="#ffffff" opacity="0.82" />
      ${isExcited ? `<path d="M${cx} 214 L${cx + 2.8} 220.5 L${cx + 9.5} 223.5 L${cx + 2.8} 226.5 L${cx} 233 L${cx - 2.8} 226.5 L${cx - 9.5} 223.5 L${cx - 2.8} 220.5 Z" fill="#fff9c4" opacity="0.96" />` : ''}
      <!-- Colored Eyelash Lineart -->
      <path d="M${cx - 26} 207 Q${cx} 189 ${cx + 26} 208" fill="none" stroke="#472d4c" stroke-width="5.2" stroke-linecap="round" />
      <path d="M${cx - 22} 204 Q${cx} 191 ${cx + 22} 205" fill="none" stroke="${eyeMain}" stroke-width="1.6" stroke-linecap="round" opacity="0.55" />
    </g>`;
}

function renderBrows(expression, color) {
  switch (expression) {
    case 'smile':
      return `
        <path d="M150 185 Q172 177 192 184" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />
        <path d="M248 184 Q268 177 290 185" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />`;
    case 'shy':
      return `
        <path d="M152 192 Q174 186 194 181" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />
        <path d="M246 181 Q266 186 288 192" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />`;
    case 'excited':
      return `
        <path d="M150 181 Q172 171 192 181" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />
        <path d="M248 181 Q268 171 290 181" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />`;
    case 'sad':
      return `
        <path d="M150 194 Q172 189 192 180" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />
        <path d="M248 180 Q268 189 290 194" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />`;
    case 'blush':
      return `
        <path d="M150 189 Q172 182 192 189" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />
        <path d="M248 189 Q268 182 290 189" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />`;
    case 'neutral':
    default:
      return `
        <path d="M150 186 Q172 181 192 186" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />
        <path d="M248 186 Q268 181 290 186" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round" />`;
  }
}

function renderEyesAndMouth(spec, expression, uid) {
  const { eyeMain } = spec;
  const blushOpacity = expression === 'blush' ? 0.96 : expression === 'shy' ? 0.82 : expression === 'excited' ? 0.68 : 0.48;

  const happyArcEye = (cx) => `
    <path d="M${cx - 22} 224 Q${cx} 201 ${cx + 22} 224" fill="none" stroke="#472d4c" stroke-width="5.2" stroke-linecap="round" />
    <path d="M${cx - 16} 229 Q${cx} 215 ${cx + 16} 229" fill="none" stroke="${eyeMain}" stroke-width="2.2" stroke-linecap="round" opacity="0.55" />`;

  let eyesMarkup = '';
  let mouthMarkup = '';
  let extraMarkup = '';

  switch (expression) {
    case 'smile':
      eyesMarkup = happyArcEye(172) + happyArcEye(268);
      mouthMarkup = `<path d="M207 264 Q220 279 233 264" fill="#ff9eb5" stroke="#85435c" stroke-width="2.6" stroke-linecap="round" />`;
      break;
    case 'blush':
      eyesMarkup = renderAnimeEye(172, spec, uid) + renderAnimeEye(268, spec, uid);
      mouthMarkup = `<path d="M210 266 Q215 272 220 266 Q225 272 230 266" fill="none" stroke="#85435c" stroke-width="2.8" stroke-linecap="round" />`;
      break;
    case 'shy':
      eyesMarkup = renderAnimeEye(172, spec, uid) + renderAnimeEye(268, spec, uid);
      mouthMarkup = `<ellipse cx="220" cy="267" rx="5.2" ry="3.8" fill="#ffa3b9" stroke="#85435c" stroke-width="2.3" />`;
      break;
    case 'excited':
      eyesMarkup = renderAnimeEye(172, spec, uid, true) + renderAnimeEye(268, spec, uid, true);
      mouthMarkup = `<path d="M204 261 Q220 284 236 261 Z" fill="#ff8ba7" stroke="#85435c" stroke-width="2.6" stroke-linejoin="round" />`;
      break;
    case 'sad':
      eyesMarkup = renderAnimeEye(172, spec, uid) + renderAnimeEye(268, spec, uid);
      mouthMarkup = `<path d="M210 271 Q220 262 230 271" fill="none" stroke="#85435c" stroke-width="2.8" stroke-linecap="round" />`;
      extraMarkup = `
        <circle cx="154" cy="244" r="4" fill="#bae6fd" opacity="0.92" />
        <circle cx="286" cy="244" r="4" fill="#bae6fd" opacity="0.92" />`;
      break;
    case 'neutral':
    default:
      eyesMarkup = renderAnimeEye(172, spec, uid) + renderAnimeEye(268, spec, uid);
      mouthMarkup = `<path d="M211 266 Q220 272 229 266" fill="none" stroke="#85435c" stroke-width="2.6" stroke-linecap="round" />`;
      break;
  }

  return `
    <g class="sd-face-layer">
      <!-- Soft Anime Radial Blush -->
      <ellipse cx="149" cy="252" rx="26" ry="13" fill="url(#blushGrad-${uid})" opacity="${blushOpacity}" />
      <ellipse cx="291" cy="252" rx="26" ry="13" fill="url(#blushGrad-${uid})" opacity="${blushOpacity}" />
      ${expression === 'blush' || expression === 'shy' ? `
        <line x1="142" y1="252" x2="147" y2="246" stroke="#ff5c8a" stroke-width="1.8" opacity="0.65" />
        <line x1="152" y1="252" x2="157" y2="246" stroke="#ff5c8a" stroke-width="1.8" opacity="0.65" />
        <line x1="284" y1="252" x2="289" y2="246" stroke="#ff5c8a" stroke-width="1.8" opacity="0.65" />
        <line x1="294" y1="252" x2="299" y2="246" stroke="#ff5c8a" stroke-width="1.8" opacity="0.65" />
      ` : ''}
      ${eyesMarkup}
      <!-- Subtle Anime Nose Highlight -->
      <circle cx="220" cy="248" r="1.8" fill="#d99688" opacity="0.72" />
      ${mouthMarkup}
      ${extraMarkup}
    </g>`;
}

export function createSDHeroineSvg(heroineId, expression = 'neutral') {
  const heroine = HEROINES[heroineId] || HEROINES.hana;
  const safeExpr = EXPRESSIONS.includes(expression) ? expression : 'neutral';
  const spec = heroine.styleSpec;
  const uid = `${heroine.id}-${safeExpr}`;
  const skinLine = '#cf988d';
  const outfitLine = '#674e75';

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 580" role="img" aria-label="${heroine.name} (${safeExpr}) SD 일러스트">
      <defs>
        <linearGradient id="hairGrad-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${spec.hairHighlight}" />
          <stop offset="28%" stop-color="${spec.hairMain}" />
          <stop offset="100%" stop-color="${spec.hairShadow}" />
        </linearGradient>
        <linearGradient id="eyeGrad-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${spec.eyeDeep}" />
          <stop offset="50%" stop-color="${spec.eyeMain}" />
          <stop offset="100%" stop-color="#ffffff" />
        </linearGradient>
        <linearGradient id="outfitGrad-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${spec.outfitMain}" />
          <stop offset="100%" stop-color="${spec.outfitSub}" />
        </linearGradient>
        <radialGradient id="blushGrad-${uid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ff7ea5" stop-opacity="0.88" />
          <stop offset="100%" stop-color="#ff7ea5" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Soft Floor Shadow -->
      <ellipse cx="220" cy="548" rx="94" ry="15" fill="rgba(18, 10, 34, 0.22)" />

      <!-- Back Hair -->
      ${renderBackHair(spec, uid)}

      <!-- Cute Chibi Body & Outfit (Colored Lineart) -->
      <g class="sd-body-layer">
        <rect x="184" y="458" width="26" height="72" rx="13" fill="${spec.skin}" stroke="${skinLine}" stroke-width="1.8" />
        <rect x="230" y="458" width="26" height="72" rx="13" fill="${spec.skin}" stroke="${skinLine}" stroke-width="1.8" />
        <rect x="184" y="492" width="26" height="36" rx="8" fill="#ffffff" stroke="#d5cde0" stroke-width="1.8" />
        <rect x="230" y="492" width="26" height="36" rx="8" fill="#ffffff" stroke="#d5cde0" stroke-width="1.8" />
        <ellipse cx="196" cy="534" rx="20" ry="11.5" fill="${spec.hairShadow}" />
        <ellipse cx="244" cy="534" rx="20" ry="11.5" fill="${spec.hairShadow}" />

        <!-- Arms -->
        <path d="M168 334 C136 364 134 408 152 426 C164 434 178 424 180 404" fill="${spec.outfitMain}" stroke="${outfitLine}" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="156" cy="422" r="10.5" fill="${spec.skin}" stroke="${skinLine}" stroke-width="1.8" />
        <path d="M272 334 C304 364 306 408 288 426 C276 434 262 424 260 404" fill="${spec.outfitMain}" stroke="${outfitLine}" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="284" cy="422" r="10.5" fill="${spec.skin}" stroke="${skinLine}" stroke-width="1.8" />

        <!-- Torso & Pleated Dress -->
        <path d="M166 320 L274 320 L294 468 Q220 486 146 468 Z" fill="url(#outfitGrad-${uid})" stroke="${outfitLine}" stroke-width="2.6" stroke-linejoin="round" />
        <!-- Sailor / Cute Collar -->
        <path d="M172 320 L220 364 L268 320 L254 312 L220 342 L186 312 Z" fill="${spec.outfitSub}" stroke="${outfitLine}" stroke-width="2.2" stroke-linejoin="round" />
        <!-- Chest Ribbon -->
        <g transform="translate(220 356)">
          <path d="M0 0 L-24 -12 L-20 12 Z" fill="${spec.ribbon}" stroke="#832849" stroke-width="1.8" />
          <path d="M0 0 L24 -12 L20 12 Z" fill="${spec.ribbon}" stroke="#832849" stroke-width="1.8" />
          <path d="M-4 6 L-14 34 L-2 28 Z" fill="${spec.ribbon}" stroke="#832849" stroke-width="1.6" />
          <path d="M4 6 L14 34 L2 28 Z" fill="${spec.ribbon}" stroke="#832849" stroke-width="1.6" />
          <circle cx="0" cy="0" r="6" fill="#fff7fa" stroke="#832849" stroke-width="1.8" />
        </g>
        <!-- Skirt Pleats -->
        <line x1="186" y1="418" x2="178" y2="468" stroke="rgba(103, 78, 117, 0.24)" stroke-width="2.2" />
        <line x1="220" y1="420" x2="220" y2="474" stroke="rgba(103, 78, 117, 0.24)" stroke-width="2.2" />
        <line x1="254" y1="418" x2="262" y2="468" stroke="rgba(103, 78, 117, 0.24)" stroke-width="2.2" />
      </g>

      <!-- Neck & Chin Shadow -->
      <rect x="205" y="294" width="30" height="30" rx="12" fill="${spec.skin}" />
      <path d="M206 298 Q220 310 234 298 L234 307 Q220 316 206 307 Z" fill="#e6b6ab" opacity="0.55" />

      <!-- SD Head & Face -->
      <g class="sd-head-layer">
        <circle cx="122" cy="226" r="13.5" fill="${spec.skin}" stroke="${skinLine}" stroke-width="2" />
        <circle cx="318" cy="226" r="13.5" fill="${spec.skin}" stroke="${skinLine}" stroke-width="2" />

        <!-- Soft Chibi Face Contour -->
        <path d="M126 178 C126 106 168 82 220 82 C272 82 314 106 314 178 C314 258 276 304 220 304 C164 304 126 258 126 178 Z" fill="${spec.skin}" stroke="${skinLine}" stroke-width="2.5" />

        <!-- Subtle Forehead Shadow Cast by Bangs -->
        <path d="M132 178 Q176 196 220 198 Q264 196 308 178 L302 152 L138 152 Z" fill="#e5b3b0" opacity="0.24" />

        <!-- Face Expression (Eyes, Blush, Mouth) -->
        ${renderEyesAndMouth(spec, safeExpr, uid)}

        <!-- Front Hair & Side Locks -->
        <path d="M116 184 C114 96 164 66 220 66 C276 66 326 96 324 184 C312 162 298 148 286 144 L276 188 L260 144 L236 196 L220 146 L200 194 L180 144 L164 188 L154 144 C142 148 128 162 116 184 Z" fill="url(#hairGrad-${uid})" stroke="${spec.hairShadow}" stroke-width="2.6" stroke-linejoin="round" />

        <!-- Framing Side Locks -->
        <path d="M118 176 C112 226 118 276 138 308 C144 278 142 230 140 184 Z" fill="url(#hairGrad-${uid})" stroke="${spec.hairShadow}" stroke-width="2.2" />
        <path d="M322 176 C328 226 322 276 302 308 C296 278 298 230 300 184 Z" fill="url(#hairGrad-${uid})" stroke="${spec.hairShadow}" stroke-width="2.2" />

        <!-- Anime Translucent Eyebrows Over Bangs -->
        <g opacity="0.72">
          ${renderBrows(safeExpr, spec.hairShadow)}
        </g>

        <!-- Glossy Modern Anime Hair Halo Highlight -->
        <path d="M154 128 Q186 111 213 126 M235 125 Q264 111 289 130" fill="none" stroke="${spec.hairHighlight}" stroke-width="6.5" stroke-linecap="round" opacity="0.82" />
        <path d="M168 136 Q188 127 204 135 M246 134 Q264 127 278 136" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.72" />

        <!-- Distinct Heroine Headpiece / Ears / Ribbon -->
        ${renderAccessory(spec)}
      </g>
    </svg>
  `;
}
