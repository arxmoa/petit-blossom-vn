import { createSDHeroineSvg } from './sdCharacterSvg.js';
import { createSceneSvg, createEndingCgSvg } from './sceneSvg.js';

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
  const key = `char:${heroineId}:${expression}`;
  const url = await resolveFirstAvailableImage(key, getCharacterAssetCandidates(heroineId, expression));
  if (url) {
    return { type: 'image', src: url };
  }
  return { type: 'svg', markup: createSDHeroineSvg(heroineId, expression) };
}

export async function loadSceneVisual(sceneId) {
  const key = `scene:${sceneId}`;
  const url = await resolveFirstAvailableImage(key, getSceneAssetCandidates(sceneId));
  if (url) {
    return { type: 'image', src: url };
  }
  return { type: 'svg', markup: createSceneSvg(sceneId) };
}

export async function loadEndingVisual(endingId) {
  const key = `ending:${endingId}`;
  const url = await resolveFirstAvailableImage(key, getEndingAssetCandidates(endingId));
  if (url) {
    return { type: 'image', src: url };
  }
  return { type: 'svg', markup: createEndingCgSvg(endingId) };
}

export function renderVisualInto(container, visual, altText = '') {
  if (!container || !visual) return;
  if (visual.type === 'image') {
    const img = document.createElement('img');
    img.src = visual.src;
    img.alt = altText;
    img.decoding = 'async';
    container.replaceChildren(img);
  } else {
    container.innerHTML = visual.markup;
  }
}
