import { HEROINES, EXPRESSIONS, EXPRESSION_LABELS } from '../data/heroines.js';
import { SCENES } from '../data/scenes.js';
import { ENDINGS } from '../data/endings.js';
import { localAssetStore } from './localAssetStore.js';

const probeCache = new Map();

export function getCharacterAssetCandidates(heroineId, expression = 'neutral') {
  return [
    `./assets/art/characters/${heroineId}_${expression}.webp`,
    `./assets/art/characters/${heroineId}_${expression}.png`
  ];
}

export function getSceneAssetCandidates(sceneId) {
  return [
    `./assets/art/scenes/${sceneId}.webp`,
    `./assets/art/scenes/${sceneId}.png`
  ];
}

export function getEndingAssetCandidates(endingId) {
  return [
    `./assets/art/endings/${endingId}.webp`,
    `./assets/art/endings/${endingId}.png`
  ];
}

function probeImage(url) {
  if (typeof Image === 'undefined') {
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

async function resolveFirstAvailableImage(cacheKey, candidates) {
  if (probeCache.has(cacheKey)) {
    return probeCache.get(cacheKey);
  }
  for (const url of candidates) {
    const ok = await probeImage(url);
    if (ok) {
      probeCache.set(cacheKey, url);
      return url;
    }
  }
  probeCache.set(cacheKey, null);
  return null;
}

export async function loadCharacterVisual(heroineId, expression = 'neutral') {
  const heroine = HEROINES[heroineId] || HEROINES.hana;
  const safeExpr = EXPRESSIONS.includes(expression) ? expression : 'neutral';

  // 1. Local drag-and-drop override for exact expression
  const exactLocal = localAssetStore.get(`char:${heroine.id}:${safeExpr}`);
  if (exactLocal) {
    return { type: 'image', src: exactLocal, isLocalOverride: true };
  }

  // 2. Repository static file for exact expression (.webp -> .png)
  const exactStatic = await resolveFirstAvailableImage(
    `char:${heroine.id}:${safeExpr}`,
    getCharacterAssetCandidates(heroine.id, safeExpr)
  );
  if (exactStatic) {
    return { type: 'image', src: exactStatic };
  }

  // 3. Fallback to heroine's neutral portrait if a base portrait was provided
  if (safeExpr !== 'neutral') {
    const neutralLocal = localAssetStore.get(`char:${heroine.id}:neutral`);
    if (neutralLocal) {
      return { type: 'image', src: neutralLocal, isLocalOverride: true, isFallbackExpr: true };
    }
    const neutralStatic = await resolveFirstAvailableImage(
      `char:${heroine.id}:neutral`,
      getCharacterAssetCandidates(heroine.id, 'neutral')
    );
    if (neutralStatic) {
      return { type: 'image', src: neutralStatic, isFallbackExpr: true };
    }
  }

  // 4. Clean Anime VN Asset Slot Card (zero geometric SVG dolls)
  return {
    type: 'char-placeholder',
    heroine,
    expression: safeExpr,
    expressionLabel: EXPRESSION_LABELS[safeExpr] || safeExpr,
    expectedFile: `${heroine.id}_${safeExpr}.webp`
  };
}

export async function loadSceneVisual(sceneId) {
  const scene = SCENES[sceneId] || SCENES.campus_gate;

  const localUrl = localAssetStore.get(`scene:${scene.id}`);
  if (localUrl) {
    return { type: 'image', src: localUrl, isLocalOverride: true };
  }

  const staticUrl = await resolveFirstAvailableImage(
    `scene:${scene.id}`,
    getSceneAssetCandidates(scene.id)
  );
  if (staticUrl) {
    return { type: 'image', src: staticUrl };
  }

  return {
    type: 'scene-atmosphere',
    scene,
    expectedFile: `${scene.id}.webp`
  };
}

export async function loadEndingVisual(endingId) {
  const ending = ENDINGS[endingId] || ENDINGS.ending_tomorrow;

  const localUrl = localAssetStore.get(`ending:${ending.id}`);
  if (localUrl) {
    return { type: 'image', src: localUrl, isLocalOverride: true };
  }

  const staticUrl = await resolveFirstAvailableImage(
    `ending:${ending.id}`,
    getEndingAssetCandidates(ending.id)
  );
  if (staticUrl) {
    return { type: 'image', src: staticUrl };
  }

  const scene = SCENES[ending.sceneId] || SCENES.campus_gate;
  return {
    type: 'cg-placeholder',
    ending,
    scene,
    expectedFile: `${ending.id}.webp`
  };
}

export function renderVisualInto(container, visual, altText = '') {
  if (!container || !visual) return;

  if (visual.type === 'image') {
    const img = document.createElement('img');
    img.src = visual.src;
    img.alt = altText;
    img.decoding = 'async';
    if (visual.isFallbackExpr) {
      img.classList.add('is-fallback-expr');
    }
    container.replaceChildren(img);
    return;
  }

  if (visual.type === 'scene-atmosphere') {
    const [c1, c2, c3, c4] = visual.scene.palette;
    const div = document.createElement('div');
    div.className = 'scene-atmosphere-fallback';
    div.style.background = `
      radial-gradient(circle at 50% 28%, ${c4}55 0%, transparent 62%),
      linear-gradient(180deg, ${c1} 0%, ${c2} 54%, ${c3} 100%)
    `;
    container.replaceChildren(div);
    return;
  }

  if (visual.type === 'cg-placeholder') {
    const [c1, c2, c3] = visual.scene.palette;
    const div = document.createElement('div');
    div.className = 'cg-placeholder-card';
    div.style.background = `
      radial-gradient(circle at 50% 42%, ${visual.ending.accent}44 0%, rgba(12, 8, 24, 0.85) 75%),
      linear-gradient(180deg, ${c1} 0%, ${c2} 52%, ${c3} 100%)
    `;
    div.innerHTML = `
      <div class="cg-placeholder-inner" style="--slot-accent:${visual.ending.accent}">
        <span class="slot-pill">ENDING CG SLOT</span>
        <h3>${visual.ending.title}</h3>
        <p><code>assets/art/endings/${visual.expectedFile}</code> 또는 이미지를 드래그앤드롭하세요</p>
      </div>
    `;
    container.replaceChildren(div);
    return;
  }

  if (visual.type === 'char-placeholder') {
    const { heroine, expressionLabel, expectedFile } = visual;
    const card = document.createElement('div');
    card.className = 'char-placeholder-card';
    card.style.setProperty('--slot-accent', heroine.accent);
    card.innerHTML = `
      <div class="char-slot-header">
        <span class="char-slot-dot"></span>
        <span class="char-slot-expr">${expressionLabel}</span>
      </div>
      <div class="char-slot-body">
        <div class="char-slot-name">${heroine.name}</div>
        <div class="char-slot-role">${heroine.role}</div>
        <p class="char-slot-note">${heroine.visualNote}</p>
      </div>
      <div class="char-slot-footer">
        <code>${expectedFile}</code>
        <span>PNG / WebP 드롭 미리보기</span>
      </div>
    `;
    container.replaceChildren(card);
  }
}
