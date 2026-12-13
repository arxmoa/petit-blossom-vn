import { HEROINES, EXPRESSIONS } from '../data/heroines.js';

function renderBackHair(spec, uid) {
  const { hairMain, hairShadow, hairStyle } = spec;
  switch (hairStyle) {
    case 'sidePonytail':
      return `
        <g class="sd-hair-sway">
          <path d="M98 155 C62 195 66 285 95 335 C122 308 135 260 132 198 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
          <path d="M126 140 C120 220 126 270 155 292 L285 292 C314 270 320 220 314 140 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
        </g>`;
    case 'longStraight':
      return `
        <g class="sd-hair-sway">
          <path d="M114 138 C98 240 100 370 116 442 C158 462 282 462 324 442 C340 370 342 240 326 138 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
        </g>`;
    case 'twinTails':
      return `
        <g class="sd-hair-sway">
          <path d="M110 150 C52 175 46 288 84 360 C115 338 128 270 126 200 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
          <path d="M330 150 C388 175 394 288 356 360 C325 338 312 270 314 200 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
          <path d="M132 150 L308 150 L300 265 L140 265 Z" fill="url(#hairGrad-${uid})" />
        </g>`;
    case 'wavyBob':
      return `
        <g class="sd-hair-sway">
          <path d="M114 146 C96 205 102 278 134 316 C175 330 265 330 306 316 C338 278 344 205 326 146 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
        </g>`;
    case 'highPonytail':
      return `
        <g class="sd-hair-sway">
          <path d="M220 56 C295 48 366 132 346 268 C332 332 308 354 286 350 C295 270 296 180 250 118 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
          <path d="M126 140 C122 212 132 260 158 282 L282 282 C308 260 318 212 314 140 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
        </g>`;
    case 'softCurl':
    default:
      return `
        <g class="sd-hair-sway">
          <path d="M112 145 C86 215 92 318 122 372 C164 394 276 394 318 372 C348 318 354 215 328 145 Z" fill="url(#hairGrad-${uid})" stroke="${hairShadow}" stroke-width="3" />
          <circle cx="114" cy="346" r="24" fill="${hairMain}" stroke="${hairShadow}" stroke-width="2.5" />
          <circle cx="326" cy="346" r="24" fill="${hairMain}" stroke="${hairShadow}" stroke-width="2.5" />
        </g>`;
  }
}

function renderAccessory(spec) {
  const { accessory, ribbon, outfitSub } = spec;
  switch (accessory) {
    case 'sakuraPin':
      return `
        <g class="sd-accent-sway" transform="translate(132 132) rotate(-14)">
          <circle cx="0" cy="-12" r="9" fill="#ffd1e3" stroke="#ff7aa2" stroke-width="2" />
          <circle cx="11" cy="-3" r="9" fill="#ffd1e3" stroke="#ff7aa2" stroke-width="2" />
          <circle cx="7" cy="10" r="9" fill="#ffd1e3" stroke="#ff7aa2" stroke-width="2" />
          <circle cx="-7" cy="10" r="9" fill="#ffd1e3" stroke="#ff7aa2" stroke-width="2" />
          <circle cx="-11" cy="-3" r="9" fill="#ffd1e3" stroke="#ff7aa2" stroke-width="2" />
          <circle cx="0" cy="0" r="6" fill="#ffe066" />
        </g>`;
    case 'catBeret':
      return `
        <g class="sd-accent-sway">
          <path d="M132 104 L152 46 L192 86 Z" fill="#3a3163" stroke="#241d42" stroke-width="3" stroke-linejoin="round" />
          <path d="M144 92 L156 60 L178 84 Z" fill="#ffb8d1" />
          <path d="M308 104 L288 46 L248 86 Z" fill="#3a3163" stroke="#241d42" stroke-width="3" stroke-linejoin="round" />
          <path d="M296 92 L284 60 L262 84 Z" fill="#ffb8d1" />
          <ellipse cx="220" cy="96" rx="96" ry="30" fill="#433875" stroke="#241d42" stroke-width="3" />
          <circle cx="272" cy="88" r="7" fill="${ribbon}" />
        </g>`;
    case 'twinRibbons':
      return `
        <g class="sd-accent-sway">
          <g transform="translate(112 146) rotate(-22)">
            <path d="M0 0 L-26 -14 L-22 14 Z" fill="${ribbon}" stroke="#be123c" stroke-width="2.5" />
            <path d="M0 0 L26 -14 L22 14 Z" fill="${ribbon}" stroke="#be123c" stroke-width="2.5" />
            <circle cx="0" cy="0" r="7" fill="#fff1f2" stroke="#be123c" stroke-width="2" />
          </g>
          <g transform="translate(328 146) rotate(22)">
            <path d="M0 0 L-26 -14 L-22 14 Z" fill="${ribbon}" stroke="#be123c" stroke-width="2.5" />
            <path d="M0 0 L26 -14 L22 14 Z" fill="${ribbon}" stroke="#be123c" stroke-width="2.5" />
            <circle cx="0" cy="0" r="7" fill="#fff1f2" stroke="#be123c" stroke-width="2" />
          </g>
        </g>`;
    case 'moonClip':
      return `
        <g class="sd-accent-sway" transform="translate(302 128) rotate(12)">
          <path d="M6 -18 A20 20 0 1 0 6 18 A14 14 0 1 1 6 -18 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2.5" />
          <circle cx="14" cy="-8" r="3.5" fill="#ffffff" />
        </g>`;
    case 'redRibbon':
      return `
        <g class="sd-accent-sway" transform="translate(268 78) rotate(18)">
          <path d="M0 0 L-32 -16 L-26 16 Z" fill="${ribbon}" stroke="#881337" stroke-width="2.5" />
          <path d="M0 0 L32 -16 L26 16 Z" fill="${ribbon}" stroke="#881337" stroke-width="2.5" />
          <path d="M-4 6 L-18 42 L-2 36 Z" fill="${ribbon}" stroke="#881337" stroke-width="2" />
          <path d="M4 6 L20 42 L4 36 Z" fill="${ribbon}" stroke="#881337" stroke-width="2" />
          <circle cx="0" cy="0" r="8" fill="#ffe4e6" stroke="#881337" stroke-width="2" />
        </g>`;
    case 'bunnyEars':
      return `
        <g class="sd-accent-sway">
          <path d="M168 88 C154 20 184 12 198 78 Z" fill="#ffffff" stroke="${outfitSub}" stroke-width="3" />
          <path d="M174 78 C166 34 182 30 190 74 Z" fill="#ffd1e3" />
          <path d="M272 88 C286 20 256 12 242 78 Z" fill="#ffffff" stroke="${outfitSub}" stroke-width="3" />
          <path d="M266 78 C274 34 258 30 250 74 Z" fill="#ffd1e3" />
          <path d="M148 92 Q220 68 292 92" fill="none" stroke="${ribbon}" stroke-width="8" stroke-linecap="round" />
        </g>`;
    default:
      return '';
  }
}

function renderEyesAndFace(spec, expression, uid) {
  const { eyeMain, eyeDeep } = spec;
  const blushOpacity = expression === 'blush' ? 0.92 : expression === 'shy' ? 0.78 : expression === 'excited' ? 0.65 : 0.42;

  const standardEye = (cx, isExcited = false) => `
    <g>
      <ellipse cx="${cx}" cy="222" rx="23" ry="27" fill="#ffffff" />
      <ellipse cx="${cx}" cy="224" rx="19" ry="23" fill="url(#eyeGrad-${uid})" />
      <ellipse cx="${cx}" cy="227" rx="10" ry="12" fill="${eyeDeep}" />
      <circle cx="${cx - 7}" cy="214" r="6.5" fill="#ffffff" />
      <circle cx="${cx + 7}" cy="233" r="3.2" fill="#ffffff" opacity="0.92" />
      ${isExcited ? `<path d="M${cx} 214 L${cx + 3} 221 L${cx + 10} 224 L${cx + 3} 227 L${cx} 234 L${cx - 3} 227 L${cx - 10} 224 L${cx - 3} 221 Z" fill="#fff9c4" opacity="0.95" />` : ''}
      <path d="M${cx - 25} 206 Q${cx} 190 ${cx + 25} 207" fill="none" stroke="#36243b" stroke-width="5.5" stroke-linecap="round" />
    </g>`;

  const happyArcEye = (cx) => `
    <path d="M${cx - 22} 224 Q${cx} 202 ${cx + 22} 224" fill="none" stroke="#36243b" stroke-width="5.5" stroke-linecap="round" />
    <path d="M${cx - 16} 229 Q${cx} 216 ${cx + 16} 229" fill="none" stroke="${eyeMain}" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />`;

  let eyesMarkup = '';
  let browsMarkup = '';
  let mouthMarkup = '';
  let extraMarkup = '';

  switch (expression) {
    case 'smile':
      eyesMarkup = happyArcEye(172) + happyArcEye(268);
      browsMarkup = `
        <path d="M150 186 Q172 178 192 185" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />
        <path d="M248 185 Q268 178 290 186" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />`;
      mouthMarkup = `<path d="M207 264 Q220 278 233 264" fill="#ff9eb5" stroke="#6b344b" stroke-width="3" stroke-linecap="round" />`;
      break;

    case 'blush':
      eyesMarkup = standardEye(172) + standardEye(268);
      browsMarkup = `
        <path d="M150 189 Q172 182 192 190" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />
        <path d="M248 190 Q268 182 290 189" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />`;
      mouthMarkup = `<path d="M210 266 Q215 272 220 266 Q225 272 230 266" fill="none" stroke="#6b344b" stroke-width="3.2" stroke-linecap="round" />`;
      extraMarkup = `
        <g class="sd-sparkle-pulse" fill="#ff6b9d">
          <path d="M318 168 C318 161 329 161 329 168 C329 175 318 182 318 186 C318 182 307 175 307 168 C307 161 318 161 318 168 Z" />
        </g>`;
      break;

    case 'shy':
      eyesMarkup = standardEye(172) + standardEye(268);
      browsMarkup = `
        <path d="M152 192 Q174 186 194 182" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />
        <path d="M246 182 Q266 186 288 192" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />`;
      mouthMarkup = `<ellipse cx="220" cy="267" rx="5.5" ry="4" fill="#ff9eb5" stroke="#6b344b" stroke-width="2.6" />`;
      extraMarkup = `
        <path d="M306 188 Q314 202 306 208 Q298 202 306 188 Z" fill="#93c5fd" opacity="0.85" />`;
      break;

    case 'excited':
      eyesMarkup = standardEye(172, true) + standardEye(268, true);
      browsMarkup = `
        <path d="M150 182 Q172 172 192 182" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />
        <path d="M248 182 Q268 172 290 182" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />`;
      mouthMarkup = `<path d="M204 261 Q220 284 236 261 Z" fill="#ff8ba7" stroke="#6b344b" stroke-width="3" stroke-linejoin="round" />`;
      extraMarkup = `
        <g class="sd-sparkle-pulse" fill="#ffe066">
          <path d="M108 168 L113 180 L125 185 L113 190 L108 202 L103 190 L91 185 L103 180 Z" />
          <path d="M330 156 L334 166 L344 170 L334 174 L330 184 L326 174 L316 170 L326 166 Z" />
        </g>`;
      break;

    case 'sad':
      eyesMarkup = standardEye(172) + standardEye(268);
      browsMarkup = `
        <path d="M150 194 Q172 189 192 180" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />
        <path d="M248 180 Q268 189 290 194" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />`;
      mouthMarkup = `<path d="M210 271 Q220 262 230 271" fill="none" stroke="#6b344b" stroke-width="3.2" stroke-linecap="round" />`;
      extraMarkup = `
        <circle cx="154" cy="244" r="4" fill="#bae6fd" opacity="0.9" />
        <circle cx="286" cy="244" r="4" fill="#bae6fd" opacity="0.9" />`;
      break;

    case 'neutral':
    default:
      eyesMarkup = standardEye(172) + standardEye(268);
      browsMarkup = `
        <path d="M150 186 Q172 181 192 186" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />
        <path d="M248 186 Q268 181 290 186" fill="none" stroke="#4a314f" stroke-width="3.2" stroke-linecap="round" />`;
      mouthMarkup = `<path d="M211 266 Q220 272 229 266" fill="none" stroke="#6b344b" stroke-width="3" stroke-linecap="round" />`;
      break;
  }

  return `
    <g class="sd-face-layer">
      <!-- Cheeks -->
      <ellipse cx="150" cy="252" rx="22" ry="11" fill="#ff8fab" opacity="${blushOpacity}" />
      <ellipse cx="290" cy="252" rx="22" ry="11" fill="#ff8fab" opacity="${blushOpacity}" />
      ${expression === 'blush' || expression === 'shy' ? `
        <line x1="142" y1="252" x2="147" y2="246" stroke="#ff5c8a" stroke-width="2" opacity="0.65" />
        <line x1="152" y1="252" x2="157" y2="246" stroke="#ff5c8a" stroke-width="2" opacity="0.65" />
        <line x1="284" y1="252" x2="289" y2="246" stroke="#ff5c8a" stroke-width="2" opacity="0.65" />
        <line x1="294" y1="252" x2="299" y2="246" stroke="#ff5c8a" stroke-width="2" opacity="0.65" />
      ` : ''}
      ${browsMarkup}
      ${eyesMarkup}
      <!-- Tiny Cute Nose -->
      <circle cx="220" cy="249" r="2" fill="#d99b8c" opacity="0.7" />
      ${mouthMarkup}
      ${extraMarkup}
    </g>`;
}

export function createSDHeroineSvg(heroineId, expression = 'neutral') {
  const heroine = HEROINES[heroineId] || HEROINES.hana;
  const safeExpr = EXPRESSIONS.includes(expression) ? expression : 'neutral';
  const spec = heroine.styleSpec;
  const uid = `${heroine.id}-${safeExpr}`;

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 580" role="img" aria-label="${heroine.name} (${safeExpr}) SD 일러스트">
      <defs>
        <linearGradient id="hairGrad-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${spec.hairHighlight}" />
          <stop offset="32%" stop-color="${spec.hairMain}" />
          <stop offset="100%" stop-color="${spec.hairShadow}" />
        </linearGradient>
        <linearGradient id="eyeGrad-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${spec.eyeDeep}" />
          <stop offset="52%" stop-color="${spec.eyeMain}" />
          <stop offset="100%" stop-color="#ffffff" />
        </linearGradient>
        <linearGradient id="outfitGrad-${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${spec.outfitMain}" />
          <stop offset="100%" stop-color="${spec.outfitSub}" />
        </linearGradient>
      </defs>

      <!-- Soft Floor Shadow -->
      <ellipse cx="220" cy="548" rx="95" ry="16" fill="rgba(16, 10, 28, 0.24)" />

      <!-- Back Hair -->
      ${renderBackHair(spec, uid)}

      <!-- Cute Chibi Body & Outfit -->
      <g class="sd-body-layer">
        <!-- Legs -->
        <rect x="184" y="458" width="26" height="72" rx="13" fill="${spec.skin}" stroke="#d9a79c" stroke-width="2" />
        <rect x="230" y="458" width="26" height="72" rx="13" fill="${spec.skin}" stroke="#d9a79c" stroke-width="2" />
        <!-- Socks & Shoes -->
        <rect x="184" y="492" width="26" height="36" rx="8" fill="#ffffff" stroke="#d5cde0" stroke-width="2" />
        <rect x="230" y="492" width="26" height="36" rx="8" fill="#ffffff" stroke="#d5cde0" stroke-width="2" />
        <ellipse cx="196" cy="534" rx="20" ry="12" fill="${spec.hairShadow}" />
        <ellipse cx="244" cy="534" rx="20" ry="12" fill="${spec.hairShadow}" />

        <!-- Arms -->
        <path d="M168 334 C136 364 134 408 152 426 C164 434 178 424 180 404" fill="${spec.outfitMain}" stroke="#6b5675" stroke-width="3" stroke-linecap="round" />
        <circle cx="156" cy="422" r="11" fill="${spec.skin}" stroke="#d9a79c" stroke-width="2" />
        <path d="M272 334 C304 364 306 408 288 426 C276 434 262 424 260 404" fill="${spec.outfitMain}" stroke="#6b5675" stroke-width="3" stroke-linecap="round" />
        <circle cx="284" cy="422" r="11" fill="${spec.skin}" stroke="#d9a79c" stroke-width="2" />

        <!-- Torso & Pleated Dress -->
        <path d="M166 320 L274 320 L294 468 Q220 486 146 468 Z" fill="url(#outfitGrad-${uid})" stroke="#584463" stroke-width="3.2" stroke-linejoin="round" />
        <!-- Sailor / Cute Collar -->
        <path d="M172 320 L220 364 L268 320 L254 312 L220 342 L186 312 Z" fill="${spec.outfitSub}" stroke="#584463" stroke-width="2.5" stroke-linejoin="round" />
        <!-- Chest Ribbon -->
        <g transform="translate(220 356)">
          <path d="M0 0 L-24 -12 L-20 12 Z" fill="${spec.ribbon}" stroke="#6b213a" stroke-width="2" />
          <path d="M0 0 L24 -12 L20 12 Z" fill="${spec.ribbon}" stroke="#6b213a" stroke-width="2" />
          <path d="M-4 6 L-14 34 L-2 28 Z" fill="${spec.ribbon}" stroke="#6b213a" stroke-width="1.8" />
          <path d="M4 6 L14 34 L2 28 Z" fill="${spec.ribbon}" stroke="#6b213a" stroke-width="1.8" />
          <circle cx="0" cy="0" r="6" fill="#fff7fa" stroke="#6b213a" stroke-width="2" />
        </g>
        <!-- Skirt Pleat Lines -->
        <line x1="186" y1="418" x2="178" y2="468" stroke="rgba(88, 68, 99, 0.25)" stroke-width="2.5" />
        <line x1="220" y1="420" x2="220" y2="474" stroke="rgba(88, 68, 99, 0.25)" stroke-width="2.5" />
        <line x1="254" y1="418" x2="262" y2="468" stroke="rgba(88, 68, 99, 0.25)" stroke-width="2.5" />
      </g>

      <!-- Neck -->
      <rect x="205" y="294" width="30" height="30" rx="12" fill="${spec.skin}" />

      <!-- SD Head & Face -->
      <g class="sd-head-layer">
        <!-- Cute Ears -->
        <circle cx="122" cy="226" r="14" fill="${spec.skin}" stroke="#d9a79c" stroke-width="2.2" />
        <circle cx="318" cy="226" r="14" fill="${spec.skin}" stroke="#d9a79c" stroke-width="2.2" />

        <!-- Soft Chibi Face Contour -->
        <path d="M126 178 C126 106 168 82 220 82 C272 82 314 106 314 178 C314 258 276 304 220 304 C164 304 126 258 126 178 Z" fill="${spec.skin}" stroke="#cfa095" stroke-width="3" />

        <!-- Face Expression -->
        ${renderEyesAndFace(spec, safeExpr, uid)}

        <!-- Front Hair & Side Locks -->
        <path d="M116 184 C114 96 164 66 220 66 C276 66 326 96 324 184 C312 162 298 148 286 144 L276 188 L260 144 L236 196 L220 146 L200 194 L180 144 L164 188 L154 144 C142 148 128 162 116 184 Z" fill="url(#hairGrad-${uid})" stroke="${spec.hairShadow}" stroke-width="3" stroke-linejoin="round" />

        <!-- Framing Side Locks -->
        <path d="M118 176 C112 226 118 276 138 308 C144 278 142 230 140 184 Z" fill="url(#hairGrad-${uid})" stroke="${spec.hairShadow}" stroke-width="2.5" />
        <path d="M322 176 C328 226 322 276 302 308 C296 278 298 230 300 184 Z" fill="url(#hairGrad-${uid})" stroke="${spec.hairShadow}" stroke-width="2.5" />

        <!-- Glossy Anime Hair Halo Highlight -->
        <path d="M156 128 Q186 112 212 126 M236 125 Q264 112 288 130" fill="none" stroke="${spec.hairHighlight}" stroke-width="7" stroke-linecap="round" opacity="0.78" />

        <!-- Distinct Heroine Headpiece / Ears / Ribbon -->
        ${renderAccessory(spec)}
      </g>
    </svg>
  `;
}
