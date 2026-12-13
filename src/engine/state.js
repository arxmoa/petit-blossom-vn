import { HEROINE_LIST, EXPRESSIONS, getAffectionLevel } from '../data/heroines.js';
import { SCENE_LIST } from '../data/scenes.js';
import { ENDING_LIST } from '../data/endings.js';
import { STORY_START_NODE } from '../data/story.js';

const SAVE_KEY = 'petit_blossom_vn_save_v1';

function createDefaultAffection() {
  const map = {};
  for (const h of HEROINE_LIST) {
    map[h.id] = 0;
  }
  return map;
}

function createDefaultGallery() {
  const expressions = {};
  for (const h of HEROINE_LIST) {
    expressions[h.id] = ['neutral'];
  }
  return {
    expressions,
    scenes: ['campus_gate'],
    endings: []
  };
}

export class GameState {
  constructor() {
    this.playthrough = null;
    this.gallery = createDefaultGallery();
    this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed.gallery) {
        this.gallery = {
          expressions: { ...createDefaultGallery().expressions, ...(parsed.gallery.expressions || {}) },
          scenes: Array.from(new Set(['campus_gate', ...(parsed.gallery.scenes || [])])),
          endings: Array.from(new Set(parsed.gallery.endings || []))
        };
      }
      if (parsed.playthrough && parsed.playthrough.currentNodeId) {
        this.playthrough = {
          currentNodeId: parsed.playthrough.currentNodeId,
          affection: { ...createDefaultAffection(), ...(parsed.playthrough.affection || {}) },
          choiceHistory: Array.isArray(parsed.playthrough.choiceHistory) ? parsed.playthrough.choiceHistory : [],
          backlog: Array.isArray(parsed.playthrough.backlog) ? parsed.playthrough.backlog : [],
          updatedAt: parsed.playthrough.updatedAt || Date.now()
        };
      }
    } catch {
      // Fallback safely if localStorage is unavailable or corrupted
    }
  }

  save() {
    try {
      const payload = {
        playthrough: this.playthrough,
        gallery: this.gallery
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }

  hasContinueSave() {
    return Boolean(this.playthrough && this.playthrough.currentNodeId);
  }

  startNewGame() {
    this.playthrough = {
      currentNodeId: STORY_START_NODE,
      affection: createDefaultAffection(),
      choiceHistory: [],
      backlog: [],
      updatedAt: Date.now()
    };
    this.save();
    return this.playthrough;
  }

  setCurrentNode(nodeId) {
    if (!this.playthrough) this.startNewGame();
    this.playthrough.currentNodeId = nodeId;
    this.playthrough.updatedAt = Date.now();
    this.save();
  }

  addAffection(deltaMap = {}) {
    if (!this.playthrough) this.startNewGame();
    const updates = [];
    for (const [heroineId, amount] of Object.entries(deltaMap)) {
      if (typeof this.playthrough.affection[heroineId] !== 'number') continue;
      const before = this.playthrough.affection[heroineId];
      const after = Math.max(0, before + amount);
      this.playthrough.affection[heroineId] = after;
      updates.push({
        heroineId,
        amount,
        beforeLv: getAffectionLevel(before),
        afterLv: getAffectionLevel(after)
      });
    }
    this.save();
    return updates;
  }

  getAffectionPoints(heroineId) {
    if (!this.playthrough) return 0;
    return this.playthrough.affection[heroineId] || 0;
  }

  getAffectionLevel(heroineId) {
    return getAffectionLevel(this.getAffectionPoints(heroineId));
  }

  recordChoice(nodeId, label) {
    if (!this.playthrough) return;
    this.playthrough.choiceHistory.push({ nodeId, label, at: Date.now() });
    this.save();
  }

  pushBacklog(speakerName, text) {
    if (!this.playthrough) return;
    const list = this.playthrough.backlog;
    const last = list[list.length - 1];
    if (last && last.speakerName === speakerName && last.text === text) return;
    list.push({ speakerName, text });
    if (list.length > 60) {
      list.shift();
    }
    this.save();
  }

  unlockExpression(heroineId, expression) {
    if (!this.gallery.expressions[heroineId]) {
      this.gallery.expressions[heroineId] = ['neutral'];
    }
    if (!this.gallery.expressions[heroineId].includes(expression)) {
      this.gallery.expressions[heroineId].push(expression);
      this.save();
    }
  }

  unlockScene(sceneId) {
    if (sceneId && !this.gallery.scenes.includes(sceneId)) {
      this.gallery.scenes.push(sceneId);
      this.save();
    }
  }

  unlockEnding(endingId) {
    if (endingId && !this.gallery.endings.includes(endingId)) {
      this.gallery.endings.push(endingId);
      this.save();
    }
  }

  getGalleryStats() {
    const totalExpr = HEROINE_LIST.length * EXPRESSIONS.length;
    let unlockedExpr = 0;
    for (const h of HEROINE_LIST) {
      unlockedExpr += (this.gallery.expressions[h.id] || []).length;
    }
    const totalScenes = SCENE_LIST.length;
    const unlockedScenes = this.gallery.scenes.length;
    const totalEndings = ENDING_LIST.length;
    const unlockedEndings = this.gallery.endings.length;

    const total = totalExpr + totalScenes + totalEndings;
    const unlocked = unlockedExpr + unlockedScenes + unlockedEndings;
    const percent = Math.round((unlocked / total) * 100);

    return {
      unlockedExpr,
      totalExpr,
      unlockedScenes,
      totalScenes,
      unlockedEndings,
      totalEndings,
      percent
    };
  }

  evaluateDynamicEnding() {
    const entries = HEROINE_LIST.map((h) => ({
      id: h.id,
      points: this.getAffectionPoints(h.id),
      lv: this.getAffectionLevel(h.id)
    })).sort((a, b) => b.points - a.points);

    const highBondCount = entries.filter((e) => e.lv >= 3).length;
    if (highBondCount >= 2) {
      return 'ending_harmony';
    }
    if (entries[0] && entries[0].lv >= 3) {
      return `ending_${entries[0].id}`;
    }
    return 'ending_tomorrow';
  }
}
