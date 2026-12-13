import { SCENES } from '../data/scenes.js';
import { HEROINES } from '../data/heroines.js';
import {
  loadCharacterVisual,
  loadSceneVisual,
  loadEndingVisual,
  renderVisualInto
} from './assetLoader.js';

export class StageController {
  constructor() {
    this.stageEl = document.getElementById('stage');
    this.bgSlots = [
      document.getElementById('bg-slot-a'),
      document.getElementById('bg-slot-b')
    ];
    this.activeBgIndex = 0;
    this.currentSceneId = null;

    this.lightingEl = document.getElementById('stage-lighting');
    this.particlesEl = document.getElementById('stage-particles');
    this.charLayerEl = document.getElementById('stage-character-layer');
    this.cgLayerEl = document.getElementById('stage-cg-layer');

    this.renderedChars = new Map();
    this.initParallax();
  }

  initParallax() {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMove = (clientX, clientY) => {
      const nx = (clientX / window.innerWidth - 0.5) * 2;
      const ny = (clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * -16;
      targetY = ny * -10;
    };

    window.addEventListener('pointermove', (e) => {
      handleMove(e.clientX, e.clientY);
    }, { passive: true });

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      this.stageEl.style.setProperty('--px-x', `${currentX.toFixed(2)}px`);
      this.stageEl.style.setProperty('--px-y', `${currentY.toFixed(2)}px`);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  async setScene(sceneId) {
    const scene = SCENES[sceneId] || SCENES.campus_gate;
    if (this.currentSceneId === scene.id) return;
    this.currentSceneId = scene.id;

    const nextIdx = this.activeBgIndex === 0 ? 1 : 0;
    const nextSlot = this.bgSlots[nextIdx];
    const prevSlot = this.bgSlots[this.activeBgIndex];

    const visual = await loadSceneVisual(scene.id);
    renderVisualInto(nextSlot, visual, scene.name);

    nextSlot.classList.add('is-active');
    prevSlot.classList.remove('is-active');
    this.activeBgIndex = nextIdx;

    this.lightingEl.style.background = scene.lighting;
    this.spawnParticles(scene.particleType);
  }

  spawnParticles(type = 'petal') {
    this.particlesEl.innerHTML = '';
    const count = 16;
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement('span');
      el.className = `stage-particle ${type}`;
      const size = type === 'petal' ? 10 + (i % 5) * 3 : 6 + (i % 4) * 3;
      el.style.width = `${size}px`;
      el.style.height = `${type === 'petal' ? size * 0.72 : size}px`;
      el.style.left = `${(i * 6.4 + (i % 3) * 2.1) % 100}%`;
      el.style.setProperty('--dur', `${9 + (i % 6) * 2.1}s`);
      el.style.setProperty('--delay', `${-(i * 1.1)}s`);
      el.style.setProperty('--drift', `${(i % 2 === 0 ? 1 : -1) * (40 + (i % 5) * 18)}px`);
      this.particlesEl.appendChild(el);
    }
  }

  async setCharacters(characters = []) {
    const incomingIds = new Set(characters.map((c) => c.id));

    // Remove characters no longer on stage
    for (const [id, slot] of this.renderedChars.entries()) {
      if (!incomingIds.has(id)) {
        slot.remove();
        this.renderedChars.delete(id);
      }
    }

    const hasFocusSpecified = characters.some((c) => c.focus);

    for (const ch of characters) {
      let slot = this.renderedChars.get(ch.id);
      const isNew = !slot;

      if (!slot) {
        slot = document.createElement('div');
        slot.className = 'char-slot is-entering';
        slot.dataset.heroineId = ch.id;
        const frame = document.createElement('div');
        frame.className = 'char-art-frame';
        slot.appendChild(frame);
        this.charLayerEl.appendChild(slot);
        this.renderedChars.set(ch.id, slot);
      }

      slot.classList.remove('pos-left', 'pos-center', 'pos-right', 'pos-title-right', 'is-focused', 'is-dimmed', 'is-bouncing');
      slot.classList.add(`pos-${ch.position || 'center'}`);

      if (hasFocusSpecified) {
        slot.classList.add(ch.focus ? 'is-focused' : 'is-dimmed');
      } else {
        slot.classList.add('is-focused');
      }

      const prevExpr = slot.dataset.expression;
      if (isNew || prevExpr !== ch.expression) {
        slot.dataset.expression = ch.expression;
        const frame = slot.querySelector('.char-art-frame');
        const visual = await loadCharacterVisual(ch.id, ch.expression);
        const heroine = HEROINES[ch.id];
        renderVisualInto(frame, visual, `${heroine ? heroine.name : ch.id} (${ch.expression})`);
        frame.classList.remove('char-expression-fade');
        void frame.offsetWidth;
        frame.classList.add('char-expression-fade');
      }

      if (ch.bounce) {
        void slot.offsetWidth;
        slot.classList.add('is-bouncing');
      }
    }
  }

  clearCharacters() {
    this.charLayerEl.innerHTML = '';
    this.renderedChars.clear();
  }

  async showEndingCg(endingId, title = '') {
    const visual = await loadEndingVisual(endingId);
    renderVisualInto(this.cgLayerEl, visual, title);
    this.cgLayerEl.classList.remove('is-hidden');
  }

  hideEndingCg() {
    this.cgLayerEl.classList.add('is-hidden');
    this.cgLayerEl.innerHTML = '';
  }
}
