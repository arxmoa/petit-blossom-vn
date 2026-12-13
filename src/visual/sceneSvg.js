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
        <circle cx="1220" cy="180" r="110" fill="#fff7e6" opacity="0.85" />
        <!-- Distant Campus Building -->
        <rect x="520" y="420" width="560" height="240" rx="12" fill="#f9eaf2" opacity="0.82" />
        <path d="M500 420 L800 320 L1100 420 Z" fill="#d989a7" opacity="0.75" />
        <!-- Sakura Trees -->
        <circle cx="210" cy="240" r="220" fill="#ffb8d1" opacity="0.88" />
        <circle cx="380" cy="180" r="160" fill="#ffd6e7" opacity="0.86" />
        <circle cx="1390" cy="230" r="230" fill="#ffb8d1" opacity="0.88" />
        <circle cx="1210" cy="170" r="160" fill="#ffd6e7" opacity="0.82" />
        <!-- Gate Pillars -->
        <rect x="260" y="460" width="90" height="320" rx="8" fill="#efe2ec" />
        <rect x="1250" y="460" width="90" height="320" rx="8" fill="#efe2ec" />
        <!-- Pathway -->
        <path d="M580 660 L1020 660 L1320 900 L280 900 Z" fill="#f7e6ee" opacity="0.88" />`;
      break;

    case 'sunlit_cafe':
      sceneryMarkup = `
        <!-- Warm Window Light Beams -->
        <polygon points="120,0 560,0 780,900 220,900" fill="#fff5d6" opacity="0.22" />
        <rect x="160" y="110" width="460" height="420" rx="18" fill="#fff9e8" opacity="0.78" stroke="#c88d5c" stroke-width="14" />
        <line x1="390" y1="110" x2="390" y2="530" stroke="#c88d5c" stroke-width="10" />
        <line x1="160" y1="320" x2="620" y2="320" stroke="#c88d5c" stroke-width="10" />
        <!-- Bakery Counter & Showcase -->
        <rect x="0" y="610" width="1600" height="290" fill="#8b5a3c" opacity="0.86" />
        <rect x="760" y="490" width="680" height="140" rx="14" fill="rgba(255,255,255,0.45)" stroke="#d99b66" stroke-width="8" />
        <!-- Pendant Lights -->
        <line x1="940" y1="0" x2="940" y2="210" stroke="#7c4a2d" stroke-width="5" />
        <circle cx="940" cy="225" r="46" fill="#ffe699" opacity="0.9" />
        <line x1="1260" y1="0" x2="1260" y2="180" stroke="#7c4a2d" stroke-width="5" />
        <circle cx="1260" cy="195" r="46" fill="#ffe699" opacity="0.9" />`;
      break;

    case 'library_window':
      sceneryMarkup = `
        <!-- Tall Arched Window -->
        <path d="M520 680 L520 260 A280 280 0 0 1 1080 260 L1080 680 Z" fill="#f7f5ff" opacity="0.76" stroke="#5b4b8a" stroke-width="14" />
        <line x1="800" y1="0" x2="800" y2="680" stroke="#5b4b8a" stroke-width="10" />
        <!-- Bookshelves Left & Right -->
        <rect x="40" y="90" width="380" height="720" rx="10" fill="#43346b" opacity="0.88" />
        <rect x="1180" y="90" width="380" height="720" rx="10" fill="#43346b" opacity="0.88" />
        <rect x="70" y="180" width="320" height="16" fill="#6b599e" />
        <rect x="70" y="340" width="320" height="16" fill="#6b599e" />
        <rect x="70" y="500" width="320" height="16" fill="#6b599e" />
        <rect x="1210" y="180" width="320" height="16" fill="#6b599e" />
        <rect x="1210" y="340" width="320" height="16" fill="#6b599e" />
        <rect x="1210" y="500" width="320" height="16" fill="#6b599e" />
        <!-- Desk -->
        <rect x="0" y="710" width="1600" height="190" fill="#352857" opacity="0.9" />`;
      break;

    case 'botanical_garden':
      sceneryMarkup = `
        <!-- Glass Dome Arches -->
        <path d="M120 820 Q800 -120 1480 820" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="10" />
        <path d="M360 820 Q800 40 1240 820" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="8" />
        <line x1="800" y1="60" x2="800" y2="820" stroke="rgba(255,255,255,0.45)" stroke-width="6" />
        <!-- Lush Foliage & Flowers -->
        <circle cx="190" cy="680" r="210" fill="#6ee7b7" opacity="0.72" />
        <circle cx="1410" cy="680" r="220" fill="#6ee7b7" opacity="0.72" />
        <circle cx="340" cy="760" r="140" fill="#34d399" opacity="0.75" />
        <circle cx="1260" cy="760" r="150" fill="#34d399" opacity="0.75" />
        <!-- Chamomile Blossoms -->
        <circle cx="240" cy="640" r="18" fill="#ffffff" />
        <circle cx="240" cy="640" r="7" fill="#fde047" />
        <circle cx="1340" cy="620" r="18" fill="#ffffff" />
        <circle cx="1340" cy="620" r="7" fill="#fde047" />`;
      break;

    case 'student_council':
      sceneryMarkup = `
        <!-- Tall Windows & Red Curtains -->
        <rect x="260" y="90" width="1080" height="460" rx="12" fill="#fff5f7" opacity="0.75" />
        <path d="M180 60 L380 60 L340 620 L180 620 Z" fill="#9f1239" opacity="0.82" />
        <path d="M1420 60 L1220 60 L1260 620 L1420 620 Z" fill="#9f1239" opacity="0.82" />
        <!-- Meeting Table -->
        <rect x="0" y="640" width="1600" height="260" fill="#5b2338" opacity="0.9" />
        <rect x="540" y="610" width="520" height="44" rx="10" fill="#7c2d48" />`;
      break;

    case 'rooftop_sunset':
      sceneryMarkup = `
        <!-- Setting Sun -->
        <circle cx="800" cy="490" r="170" fill="#fff0c2" opacity="0.88" />
        <circle cx="800" cy="490" r="250" fill="#ffb899" opacity="0.34" />
        <!-- Soft Clouds -->
        <ellipse cx="320" cy="270" rx="220" ry="52" fill="#ffd8c9" opacity="0.55" />
        <ellipse cx="1240" cy="230" rx="260" ry="58" fill="#ffd8c9" opacity="0.52" />
        <!-- Rooftop Fence -->
        <line x1="0" y1="590" x2="1600" y2="590" stroke="#4c355c" stroke-width="10" />
        <line x1="0" y1="680" x2="1600" y2="680" stroke="#4c355c" stroke-width="6" />
        <rect x="0" y="730" width="1600" height="170" fill="#3a284a" opacity="0.88" />`;
      break;

    case 'lantern_festival':
      sceneryMarkup = `
        <!-- Fireworks -->
        <g opacity="0.78">
          <circle cx="340" cy="220" r="95" fill="none" stroke="#ffd166" stroke-width="4" stroke-dasharray="10 14" />
          <circle cx="340" cy="220" r="55" fill="none" stroke="#ff7aa2" stroke-width="3" stroke-dasharray="8 12" />
          <circle cx="1260" cy="190" r="110" fill="none" stroke="#a5f3fc" stroke-width="4" stroke-dasharray="10 16" />
          <circle cx="1260" cy="190" r="65" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="8 12" />
        </g>
        <!-- Hanging Lantern Strings -->
        <path d="M0 150 Q800 320 1600 150" fill="none" stroke="#fde68a" stroke-width="4" opacity="0.7" />
        <g fill="#ffb703">
          <ellipse cx="240" cy="215" rx="28" ry="38" fill="#ff9f43" />
          <ellipse cx="520" cy="258" rx="28" ry="38" fill="#ff7aa2" />
          <ellipse cx="800" cy="272" rx="30" ry="40" fill="#ffd166" />
          <ellipse cx="1080" cy="258" rx="28" ry="38" fill="#ff7aa2" />
          <ellipse cx="1360" cy="215" rx="28" ry="38" fill="#ff9f43" />
        </g>
        <!-- Festival Street Silhouette -->
        <rect x="0" y="700" width="1600" height="200" fill="#1b1230" opacity="0.92" />`;
      break;

    case 'starlight_observatory':
    default:
      sceneryMarkup = `
        <!-- Milky Way Band -->
        <path d="M-80 620 Q720 260 1680 80" fill="none" stroke="rgba(186, 230, 253, 0.24)" stroke-width="190" stroke-linecap="round" />
        <circle cx="310" cy="160" r="4" fill="#ffffff" />
        <circle cx="520" cy="220" r="3" fill="#e0f2fe" />
        <circle cx="760" cy="130" r="5" fill="#fde047" />
        <circle cx="1060" cy="210" r="4" fill="#ffffff" />
        <circle cx="1280" cy="140" r="3.5" fill="#c4b5fd" />
        <circle cx="1410" cy="280" r="4.5" fill="#ffffff" />
        <!-- Crescent Moon -->
        <path d="M1240 160 A65 65 0 1 0 1240 280 A50 50 0 1 1 1240 160 Z" fill="#fef08a" opacity="0.9" />
        <!-- Observatory Dome Frame -->
        <path d="M0 900 L0 380 Q800 580 1600 380 L1600 900 Z" fill="#101833" opacity="0.72" />`;
      break;
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${scene.name} 배경">
      <defs>
        <linearGradient id="sky-${scene.id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="55%" stop-color="${c2}" />
          <stop offset="100%" stop-color="${c3}" />
        </linearGradient>
        <radialGradient id="glow-${scene.id}" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stop-color="${c4}" stop-opacity="0.35" />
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
      <!-- Cinematic Warm Glow & Bokeh -->
      <defs>
        <radialGradient id="cgAura-${ending.id}" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stop-color="${ending.accent}" stop-opacity="0.34" />
          <stop offset="100%" stop-color="#0b0816" stop-opacity="0.45" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#cgAura-${ending.id})" />
      <circle cx="280" cy="240" r="46" fill="#ffffff" opacity="0.16" />
      <circle cx="1310" cy="290" r="64" fill="#ffffff" opacity="0.14" />
      <circle cx="1180" cy="620" r="34" fill="${ending.accent}" opacity="0.22" />
      <circle cx="420" cy="590" r="28" fill="${ending.accent}" opacity="0.22" />
      ${heroineLayer}
      <!-- Subtle Letterbox Frame -->
      <rect x="0" y="0" width="1600" height="28" fill="rgba(10, 7, 18, 0.55)" />
      <rect x="0" y="872" width="1600" height="28" fill="rgba(10, 7, 18, 0.55)" />
    </svg>
  `;
}
