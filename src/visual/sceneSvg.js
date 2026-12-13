import { SCENES } from '../data/scenes.js';
import { ENDINGS } from '../data/endings.js';
import { HEROINES } from '../data/heroines.js';
import { createSDHeroineSvg } from './sdCharacterSvg.js';

export function createSceneSvg(sceneId) {
  const scene = SCENES[sceneId] || SCENES.campus_gate;
  const [c1, c2, c3, c4] = scene.palette;

  let sceneryMarkup = '';

  switch (scene.id) {
    case 'campus_gate':
      sceneryMarkup = `
        <!-- Far Atmospheric Clouds & Sun Glow -->
        <circle cx="1220" cy="175" r="140" fill="#fff9ea" opacity="0.82" />
        <circle cx="1220" cy="175" r="240" fill="#ffe6f0" opacity="0.32" />
        <ellipse cx="420" cy="210" rx="260" ry="58" fill="#ffffff" opacity="0.52" />
        <ellipse cx="960" cy="160" rx="220" ry="44" fill="#ffffff" opacity="0.44" />
        <!-- Mid-distance Campus Silhouette (Atmospheric Perspective) -->
        <rect x="520" y="425" width="560" height="235" rx="14" fill="#f2dce8" opacity="0.78" />
        <path d="M495 425 L800 322 L1105 425 Z" fill="#d989a7" opacity="0.62" />
        <!-- Diagonal Anime Sunlight Shafts -->
        <polygon points="940,0 1240,0 740,900 420,900" fill="#fff8ec" opacity="0.16" />
        <!-- Near Sakura Canopy & Gate Pillars -->
        <circle cx="190" cy="230" r="230" fill="#ffbad4" opacity="0.9" />
        <circle cx="380" cy="170" r="165" fill="#ffd9e9" opacity="0.86" />
        <circle cx="1410" cy="220" r="235" fill="#ffbad4" opacity="0.9" />
        <circle cx="1210" cy="165" r="165" fill="#ffd9e9" opacity="0.82" />
        <rect x="255" y="455" width="92" height="325" rx="8" fill="#ebd8e6" />
        <rect x="1253" y="455" width="92" height="325" rx="8" fill="#ebd8e6" />
        <path d="M580 660 L1020 660 L1340 900 L260 900 Z" fill="#f7e8f0" opacity="0.9" />`;
      break;

    case 'sunlit_cafe':
      sceneryMarkup = `
        <!-- Window Daylight & God-Ray -->
        <polygon points="100,0 590,0 860,900 240,900" fill="#fff5d6" opacity="0.28" />
        <rect x="160" y="105" width="460" height="425" rx="18" fill="#fffaf0" opacity="0.84" stroke="#c28352" stroke-width="14" />
        <line x1="390" y1="105" x2="390" y2="530" stroke="#c28352" stroke-width="10" />
        <line x1="160" y1="315" x2="620" y2="315" stroke="#c28352" stroke-width="10" />
        <!-- Warm Bakery Counter & Glass Showcase -->
        <rect x="0" y="610" width="1600" height="290" fill="#7c4f35" opacity="0.9" />
        <rect x="760" y="490" width="680" height="140" rx="14" fill="rgba(255,255,255,0.48)" stroke="#d99b66" stroke-width="8" />
        <!-- Glowing Pendant Lamps -->
        <line x1="940" y1="0" x2="940" y2="210" stroke="#6c3e24" stroke-width="5" />
        <circle cx="940" cy="225" r="68" fill="#ffe699" opacity="0.32" />
        <circle cx="940" cy="225" r="42" fill="#fff0b8" opacity="0.94" />
        <line x1="1260" y1="0" x2="1260" y2="180" stroke="#6c3e24" stroke-width="5" />
        <circle cx="1260" cy="195" r="68" fill="#ffe699" opacity="0.32" />
        <circle cx="1260" cy="195" r="42" fill="#fff0b8" opacity="0.94" />`;
      break;

    case 'library_window':
      sceneryMarkup = `
        <!-- Tall Arched Window with Anime Backlight -->
        <path d="M510 680 L510 260 A290 290 0 0 1 1090 260 L1090 680 Z" fill="#f7f5ff" opacity="0.82" stroke="#534482" stroke-width="14" />
        <polygon points="560,180 1040,180 1240,900 360,900" fill="#ece8ff" opacity="0.18" />
        <line x1="800" y1="0" x2="800" y2="680" stroke="#534482" stroke-width="10" />
        <!-- Near Bookshelves with Depth -->
        <rect x="30" y="80" width="380" height="740" rx="10" fill="#3a2c61" opacity="0.92" />
        <rect x="1190" y="80" width="380" height="740" rx="10" fill="#3a2c61" opacity="0.92" />
        <rect x="65" y="180" width="310" height="16" fill="#635196" />
        <rect x="65" y="340" width="310" height="16" fill="#635196" />
        <rect x="65" y="500" width="310" height="16" fill="#635196" />
        <rect x="1225" y="180" width="310" height="16" fill="#635196" />
        <rect x="1225" y="340" width="310" height="16" fill="#635196" />
        <rect x="1225" y="500" width="310" height="16" fill="#635196" />
        <rect x="0" y="710" width="1600" height="190" fill="#2c204a" opacity="0.94" />`;
      break;

    case 'botanical_garden':
      sceneryMarkup = `
        <!-- Glass Dome Arches & Overhead Light -->
        <polygon points="580,0 1020,0 1280,900 320,900" fill="#e8fff5" opacity="0.2" />
        <path d="M120 820 Q800 -120 1480 820" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="10" />
        <path d="M360 820 Q800 40 1240 820" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="8" />
        <line x1="800" y1="60" x2="800" y2="820" stroke="rgba(255,255,255,0.45)" stroke-width="6" />
        <!-- Mid & Near Lush Foliage -->
        <circle cx="180" cy="680" r="220" fill="#6ee7b7" opacity="0.72" />
        <circle cx="1420" cy="680" r="230" fill="#6ee7b7" opacity="0.72" />
        <circle cx="340" cy="765" r="145" fill="#2cb887" opacity="0.78" />
        <circle cx="1260" cy="765" r="155" fill="#2cb887" opacity="0.78" />
        <circle cx="240" cy="640" r="18" fill="#ffffff" />
        <circle cx="240" cy="640" r="7" fill="#fde047" />
        <circle cx="1340" cy="620" r="18" fill="#ffffff" />
        <circle cx="1340" cy="620" r="7" fill="#fde047" />`;
      break;

    case 'student_council':
      sceneryMarkup = `
        <rect x="260" y="90" width="1080" height="460" rx="12" fill="#fff5f7" opacity="0.8" />
        <polygon points="900,90 1320,90 960,900 480,900" fill="#ffe4ec" opacity="0.22" />
        <path d="M170 55 L385 55 L345 625 L170 625 Z" fill="#9f1239" opacity="0.86" />
        <path d="M1430 55 L1215 55 L1255 625 L1430 625 Z" fill="#9f1239" opacity="0.86" />
        <rect x="0" y="640" width="1600" height="260" fill="#521d32" opacity="0.92" />
        <rect x="540" y="610" width="520" height="44" rx="10" fill="#782a45" />`;
      break;

    case 'rooftop_sunset':
      sceneryMarkup = `
        <!-- Dramatic Anime Sunset Halo -->
        <circle cx="800" cy="495" r="165" fill="#fff4cc" opacity="0.92" />
        <circle cx="800" cy="495" r="290" fill="#ffad85" opacity="0.34" />
        <circle cx="800" cy="495" r="440" fill="#ff7aa8" opacity="0.16" />
        <!-- Sunset Clouds with Rim Highlights -->
        <ellipse cx="320" cy="260" rx="240" ry="52" fill="#ffd4c4" opacity="0.62" />
        <ellipse cx="1240" cy="220" rx="270" ry="58" fill="#ffd4c4" opacity="0.58" />
        <!-- Rooftop Fence Silhouette -->
        <line x1="0" y1="590" x2="1600" y2="590" stroke="#3c264c" stroke-width="10" />
        <line x1="0" y1="680" x2="1600" y2="680" stroke="#3c264c" stroke-width="6" />
        <rect x="0" y="730" width="1600" height="170" fill="#2c1b3b" opacity="0.92" />`;
      break;

    case 'lantern_festival':
      sceneryMarkup = `
        <!-- Fireworks & Soft Bokeh Orbs -->
        <g opacity="0.82">
          <circle cx="340" cy="215" r="102" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="10 14" />
          <circle cx="340" cy="215" r="58" fill="none" stroke="#ff7aa8" stroke-width="3" stroke-dasharray="8 12" />
          <circle cx="1260" cy="185" r="115" fill="none" stroke="#a5f3fc" stroke-width="4" stroke-dasharray="10 16" />
          <circle cx="1260" cy="185" r="68" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="8 12" />
        </g>
        <circle cx="240" cy="215" r="68" fill="#ff9f43" opacity="0.22" />
        <circle cx="800" cy="272" r="78" fill="#ffd166" opacity="0.25" />
        <circle cx="1360" cy="215" r="68" fill="#ff9f43" opacity="0.22" />
        <!-- Hanging Lantern Strings -->
        <path d="M0 150 Q800 320 1600 150" fill="none" stroke="#fde68a" stroke-width="4" opacity="0.72" />
        <g>
          <ellipse cx="240" cy="215" rx="28" ry="38" fill="#ff9f43" />
          <ellipse cx="520" cy="258" rx="28" ry="38" fill="#ff7aa8" />
          <ellipse cx="800" cy="272" rx="30" ry="40" fill="#ffd166" />
          <ellipse cx="1080" cy="258" rx="28" ry="38" fill="#ff7aa8" />
          <ellipse cx="1360" cy="215" rx="28" ry="38" fill="#ff9f43" />
        </g>
        <rect x="0" y="700" width="1600" height="200" fill="#160d29" opacity="0.94" />`;
      break;

    case 'starlight_observatory':
    default:
      sceneryMarkup = `
        <!-- Luminous Milky Way Band -->
        <path d="M-80 620 Q720 250 1680 70" fill="none" stroke="rgba(162, 224, 255, 0.28)" stroke-width="210" stroke-linecap="round" />
        <path d="M-40 600 Q720 265 1640 95" fill="none" stroke="rgba(196, 181, 253, 0.2)" stroke-width="90" stroke-linecap="round" />
        <circle cx="310" cy="160" r="4" fill="#ffffff" />
        <circle cx="520" cy="220" r="3" fill="#e0f2fe" />
        <circle cx="760" cy="130" r="5" fill="#fde047" />
        <circle cx="1060" cy="210" r="4" fill="#ffffff" />
        <circle cx="1280" cy="140" r="3.5" fill="#c4b5fd" />
        <circle cx="1410" cy="280" r="4.5" fill="#ffffff" />
        <!-- Crescent Moon & Glow -->
        <circle cx="1220" cy="220" r="110" fill="#fef08a" opacity="0.16" />
        <path d="M1240 160 A65 65 0 1 0 1240 280 A50 50 0 1 1 1240 160 Z" fill="#fef08a" opacity="0.94" />
        <path d="M0 900 L0 380 Q800 580 1600 380 L1600 900 Z" fill="#0d142c" opacity="0.78" />`;
      break;
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${scene.name} 배경">
      <defs>
        <linearGradient id="sky-${scene.id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="56%" stop-color="${c2}" />
          <stop offset="100%" stop-color="${c3}" />
        </linearGradient>
        <radialGradient id="glow-${scene.id}" cx="50%" cy="28%" r="62%">
          <stop offset="0%" stop-color="${c4}" stop-opacity="0.38" />
          <stop offset="100%" stop-color="${c4}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#sky-${scene.id})" />
      <rect width="1600" height="900" fill="url(#glow-${scene.id})" />
      ${sceneryMarkup}
    </svg>
  `;
}

export function createEndingCgSvg(endingId) {
  const ending = ENDINGS[endingId] || ENDINGS.ending_tomorrow;
  const bgSvg = createSceneSvg(ending.sceneId);

  let heroineLayer = '';
  if (ending.heroineId && HEROINES[ending.heroineId]) {
    const hSvg = createSDHeroineSvg(ending.heroineId, 'blush')
      .replace('<svg ', '<svg x="540" y="130" width="520" height="685" ');
    heroineLayer = hSvg;
  } else if (ending.id === 'ending_harmony') {
    const ids = ['hana', 'sera', 'yuzu', 'mio', 'rin', 'koko'];
    heroineLayer = ids.map((id, idx) => {
      const x = 140 + idx * 215;
      const y = idx % 2 === 0 ? 220 : 250;
      return createSDHeroineSvg(id, 'excited')
        .replace('<svg ', `<svg x="${x}" y="${y}" width="260" height="342" `);
    }).join('');
  } else {
    const hSvg = createSDHeroineSvg('hana', 'smile')
      .replace('<svg ', '<svg x="560" y="160" width="480" height="632" ');
    heroineLayer = hSvg;
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${ending.title} 엔딩 CG">
      ${bgSvg.replace('<svg ', '<svg width="1600" height="900" ')}
      <defs>
        <radialGradient id="cgAura-${ending.id}" cx="50%" cy="46%" r="50%">
          <stop offset="0%" stop-color="${ending.accent}" stop-opacity="0.36" />
          <stop offset="100%" stop-color="#0b0816" stop-opacity="0.48" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#cgAura-${ending.id})" />
      <circle cx="280" cy="240" r="52" fill="#ffffff" opacity="0.18" />
      <circle cx="1310" cy="290" r="70" fill="#ffffff" opacity="0.16" />
      <circle cx="1180" cy="620" r="38" fill="${ending.accent}" opacity="0.26" />
      <circle cx="420" cy="590" r="32" fill="${ending.accent}" opacity="0.26" />
      ${heroineLayer}
      <rect x="0" y="0" width="1600" height="28" fill="rgba(10, 7, 18, 0.56)" />
      <rect x="0" y="872" width="1600" height="28" fill="rgba(10, 7, 18, 0.56)" />
    </svg>
  `;
}
