import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { HEROINES, HEROINE_LIST, EXPRESSIONS, getAffectionLevel } from '../src/data/heroines.js';
import { SCENES, SCENE_LIST } from '../src/data/scenes.js';
import { ENDINGS, ENDING_LIST } from '../src/data/endings.js';
import { STORY_NODES, STORY_START_NODE, EMOTION_FX_TYPES } from '../src/data/story.js';
import { createSDHeroineSvg } from '../src/visual/sdCharacterSvg.js';
import { createSceneSvg, createEndingCgSvg } from '../src/visual/sceneSvg.js';
import {
  getCharacterAssetCandidates,
  getSceneAssetCandidates,
  getEndingAssetCandidates
} from '../src/visual/assetLoader.js';
import { buildEmotionFxMarkup } from '../src/visual/stageController.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const errors = [];
const assert = (cond, msg) => {
  if (!cond) errors.push(msg);
};

// 1. Required files check
const requiredFiles = [
  'index.html',
  'styles/main.css',
  'src/main.js',
  'assets/art/README.md'
];
for (const rel of requiredFiles) {
  assert(fs.existsSync(path.join(rootDir, rel)), `Missing required file: ${rel}`);
}

// 2. Heroines & modern anime SD SVG fallback checks
assert(HEROINE_LIST.length === 6, `Expected 6 heroines, got ${HEROINE_LIST.length}`);
assert(EXPRESSIONS.length === 6, `Expected 6 expressions, got ${EXPRESSIONS.length}`);

for (const h of HEROINE_LIST) {
  assert(Boolean(SCENES[h.favoriteScene]), `Heroine ${h.id} has invalid favoriteScene: ${h.favoriteScene}`);
  for (const expr of EXPRESSIONS) {
    const candidates = getCharacterAssetCandidates(h.id, expr);
    assert(
      candidates[0] === `./assets/art/characters/${h.id}_${expr}.webp`,
      `Unexpected character webp path for ${h.id}_${expr}: ${candidates[0]}`
    );
    const svg = createSDHeroineSvg(h.id, expr);
    assert(svg.includes('<svg') && svg.includes('</svg>'), `Invalid SD SVG for ${h.id}_${expr}`);
  }
}

// 3. Scenes, Anime lightingPreset & Endings SVG fallback checks
const requiredLightingKeys = ['id', 'label', 'godRay', 'bloom', 'vignette', 'charFilter', 'rimColor', 'rimOpacity'];
for (const scene of SCENE_LIST) {
  const candidates = getSceneAssetCandidates(scene.id);
  assert(
    candidates[0] === `./assets/art/scenes/${scene.id}.webp`,
    `Unexpected scene webp path for ${scene.id}: ${candidates[0]}`
  );
  assert(Boolean(scene.lightingPreset), `Scene ${scene.id} is missing lightingPreset`);
  if (scene.lightingPreset) {
    for (const key of requiredLightingKeys) {
      assert(scene.lightingPreset[key] !== undefined, `Scene ${scene.id} lightingPreset missing key: ${key}`);
    }
  }
  const svg = createSceneSvg(scene.id);
  assert(svg.includes('<svg') && svg.includes('</svg>'), `Invalid scene SVG for ${scene.id}`);
}

for (const ending of ENDING_LIST) {
  const candidates = getEndingAssetCandidates(ending.id);
  assert(
    candidates[0] === `./assets/art/endings/${ending.id}.webp`,
    `Unexpected ending webp path for ${ending.id}: ${candidates[0]}`
  );
  assert(Boolean(SCENES[ending.sceneId]), `Ending ${ending.id} references invalid scene: ${ending.sceneId}`);
  const svg = createEndingCgSvg(ending.id);
  assert(svg.includes('<svg') && svg.includes('</svg>'), `Invalid ending CG SVG for ${ending.id}`);
}

// 4. Emotion FX builder check
for (const fxKey of EMOTION_FX_TYPES) {
  const markup = buildEmotionFxMarkup(fxKey, 'center');
  if (fxKey === 'none') {
    assert(markup === '', 'FX "none" should produce empty markup');
  } else {
    assert(markup.includes('fx-anchor'), `FX "${fxKey}" did not produce valid overlay markup`);
  }
}

// 5. Affection threshold sanity check
assert(getAffectionLevel(0) === 1, 'Affection 0 should be Lv.1');
assert(getAffectionLevel(12) === 5, 'Affection 12 should be Lv.5');

// 6. Story graph, camera & fx schema integrity check
assert(Boolean(STORY_NODES[STORY_START_NODE]), `STORY_START_NODE not found: ${STORY_START_NODE}`);
const validPositions = ['left', 'center', 'right', 'title-right'];

for (const [id, node] of Object.entries(STORY_NODES)) {
  assert(node.id === id, `Node key "${id}" does not match node.id "${node.id}"`);
  assert(Boolean(SCENES[node.scene]), `Node "${id}" references invalid scene "${node.scene}"`);

  if (node.speaker && node.speaker !== 'narrator' && node.speaker !== 'player') {
    assert(Boolean(HEROINES[node.speaker]), `Node "${id}" references invalid speaker "${node.speaker}"`);
  }

  if (node.camera) {
    if (node.camera.zoom !== undefined) {
      assert(typeof node.camera.zoom === 'number' && node.camera.zoom >= 0.8 && node.camera.zoom <= 1.6, `Node "${id}" has out-of-range camera.zoom`);
    }
    if (node.camera.bgBlur !== undefined) {
      assert(typeof node.camera.bgBlur === 'number' && node.camera.bgBlur >= 0 && node.camera.bgBlur <= 16, `Node "${id}" has out-of-range camera.bgBlur`);
    }
  }

  if (node.fx) {
    assert(EMOTION_FX_TYPES.includes(node.fx.type), `Node "${id}" uses invalid fx.type "${node.fx.type}"`);
    if (node.fx.position) {
      assert(validPositions.includes(node.fx.position), `Node "${id}" uses invalid fx.position "${node.fx.position}"`);
    }
  }

  for (const ch of node.characters || []) {
    assert(Boolean(HEROINES[ch.id]), `Node "${id}" references invalid character "${ch.id}"`);
    assert(EXPRESSIONS.includes(ch.expression), `Node "${id}" uses invalid expression "${ch.expression}"`);
  }

  if (node.next) {
    assert(Boolean(STORY_NODES[node.next]), `Node "${id}" has broken next link "${node.next}"`);
  }

  if (node.forceEnding) {
    assert(Boolean(ENDINGS[node.forceEnding]), `Node "${id}" has invalid forceEnding "${node.forceEnding}"`);
  }

  if (node.choices) {
    for (const c of node.choices) {
      assert(Boolean(STORY_NODES[c.next]), `Node "${id}" choice "${c.label}" has broken next "${c.next}"`);
      if (c.affection) {
        for (const hId of Object.keys(c.affection)) {
          assert(Boolean(HEROINES[hId]), `Node "${id}" choice affection has invalid heroine "${hId}"`);
        }
      }
    }
  }
}

// BFS reachability from STORY_START_NODE
const visited = new Set();
const queue = [STORY_START_NODE];
while (queue.length > 0) {
  const cur = queue.shift();
  if (visited.has(cur)) continue;
  visited.add(cur);
  const node = STORY_NODES[cur];
  if (!node) continue;
  if (node.next) queue.push(node.next);
  for (const c of node.choices || []) {
    if (c.next) queue.push(c.next);
  }
}

for (const id of Object.keys(STORY_NODES)) {
  assert(visited.has(id), `Unreachable story node: "${id}"`);
}

if (errors.length > 0) {
  console.error('❌ Verification failed with errors:');
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('✅ Petit Blossom 2.5D Anime Hybrid VN integrity verification passed!');
console.log(
  `   Heroines: ${HEROINE_LIST.length} | Expressions: ${EXPRESSIONS.length} | Scenes/Presets: ${SCENE_LIST.length} | Endings: ${ENDING_LIST.length} | Story Nodes: ${Object.keys(STORY_NODES).length}`
);
