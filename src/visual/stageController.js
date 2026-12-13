import { SCENES } from '../data/scenes.js';
import { HEROINES } from '../data/heroines.js';
import {
  loadCharacterVisual,
  loadSceneVisual,
  loadEndingVisual,
  renderVisualInto
} from './assetLoader.js';

export function buildEmotionFxMarkup(fxType, position = 'center') {
  if (!fxType || fxType === 'none') return '';

  let inner = '';
  switch (fxType) {
    case 'hearts':
      inner = `
        <div class="fx-aura-pink"></div>
        <span class="fx-heart" style="left:16%; top:32%; --sz:24px; --dur:2.1s; --delay:0s;">♥</span>
        <span class="fx-heart" style="left:78%; top:24%; --sz:28px; --dur:2.4s; --delay:0.45s;">♥</span>
        <span class="fx-heart" style="left:64%; top:12%; --sz:18px; --dur:1.9s; --delay:0.9s;">♡</span>
        <span class="fx-heart" style="left:26%; top:14%; --sz:20px; --dur:2.3s; --delay:1.2s;">♡</span>`;
      break;
    case 'sparkles':
      inner = `
        <span class="fx-star" style="left:12%; top:22%; --sz:26px; --dur:1.5s; --delay:0s;">✦</span>
        <span class="fx-star" style="left:82%; top:18%; --sz:30px; --dur:1.8s; --delay:0.35s;">✦</span>
        <span class="fx-star" style="left:72%; top:46%; --sz:18px; --dur:1.4s; --delay:0.75s;">✧</span>
        <span class="fx-star" style="left:22%; top:48%; --sz:20px; --dur:1.7s; --delay:1.05s;">✧</span>`;
      break;
    case 'blushAura':
      inner = `<div class="fx-aura-pink"></div>`;
      break;
    case 'sweat':
      inner = `<span class="fx-sweat"></span>`;
      break;
    case 'exclaim':
      inner = `<span class="fx-exclaim">!</span>`;
      break;
    default:
      return '';
  }

  return `<div class="fx-anchor pos-${position}">${inner}</div>`;
}

class ForegroundAtmosphereCanvas {
  constructor(canvas, reducedMotion) {
    this.canvas = canvas;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.reducedMotion = reducedMotion;
    this.mode = 'petal';
    this.particles = [];
    this.running = false;
    this.rafId = null;

    if (!this.canvas || !this.ctx) return;

    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pause();
      } else {
        this.start();
      }
    });

    this.setMode('petal');
    this.start();
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * dpr);
    this.canvas.height = Math.floor(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setMode(mode = 'petal') {
    this.mode = mode;
    const count = this.reducedMotion ? 10 : 26;
    this.particles = Array.from({ length: count }, () => this.createParticle(true));
  }

  createParticle(randomY = false) {
    const isBokeh = Math.random() < 0.32;
    return {
      x: Math.random() * (this.width || 1280),
      y: randomY ? Math.random() * (this.height || 720) : -30,
      r: isBokeh ? 14 + Math.random() * 26 : 4 + Math.random() * 6,
      vx: (Math.random() - 0.35) * (this.mode === 'petal' ? 0.9 : 0.45),
      vy: this.mode === 'lantern'
        ? -(0.3 + Math.random() * 0.55)
        : 0.35 + Math.random() * (this.mode === 'petal' ? 0.95 : 0.45),
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      alpha: isBokeh ? 0.08 + Math.random() * 0.14 : 0.45 + Math.random() * 0.42,
      phase: Math.random() * Math.PI * 2,
      isBokeh
    };
  }

  start() {
    if (this.running || !this.ctx || document.hidden) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.drawFrame();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  pause() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  drawFrame() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (const p of this.particles) {
      p.phase += 0.025;
      p.x += p.vx + Math.sin(p.phase) * 0.35;
      p.y += p.vy;
      p.rot += p.vrot;

      if (p.y > this.height + 40) {
        p.y = -30;
        p.x = Math.random() * this.width;
      } else if (p.y < -40) {
        p.y = this.height + 30;
        p.x = Math.random() * this.width;
      }
      if (p.x > this.width + 40) p.x = -30;
      if (p.x < -40) p.x = this.width + 30;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (p.isBokeh || this.mode === 'dust' || this.mode === 'lantern') {
        const color = this.mode === 'star'
          ? '165, 226, 255'
          : this.mode === 'lantern'
            ? '255, 210, 120'
            : this.mode === 'dust'
              ? '255, 242, 200'
              : '255, 204, 224';
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.r);
        grad.addColorStop(0, `rgba(${color}, ${p.alpha})`);
        grad.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.mode === 'star') {
        ctx.fillStyle = `rgba(220, 244, 255, ${p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 2))})`;
        ctx.beginPath();
        ctx.arc(0, 0, p.r * 0.48, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(255, 188, 216, ${p.alpha})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
}

export class StageController {
  constructor() {
    this.stageEl = document.getElementById('stage');
    this.cameraRigEl = document.getElementById('camera-rig');
    this.bgSlots = [
      document.getElementById('bg-slot-a'),
      document.getElementById('bg-slot-b')
    ];
    this.activeBgIndex = 0;
    this.currentSceneId = null;
    this.currentCharacters = [];
    this.currentEnding = null;

    this.godrayEl = document.getElementById('stage-godray');
    this.bloomEl = document.getElementById('stage-bloom');
    this.vignetteEl = document.getElementById('stage-vignette');
    this.charLayerEl = document.getElementById('stage-character-layer');
    this.fxLayerEl = document.getElementById('stage-fx-layer');
    this.cgLayerEl = document.getElementById('stage-cg-layer');

    this.reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.fgCanvas = new ForegroundAtmosphereCanvas(
      document.getElementById('fg-particles-canvas'),
      this.reducedMotion
    );

    this.renderedChars = new Map();
    this.initParallax();
  }

  initParallax() {
    if (this.reducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = nx * -18;
      targetY = ny * -11;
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

  setCamera(camera = null) {
    const cam = camera || {};
    const zoom = this.reducedMotion ? 1 : (typeof cam.zoom === 'number' ? cam.zoom : 1);
    const panX = this.reducedMotion ? 0 : (typeof cam.panX === 'number' ? cam.panX : 0);
    const panY = this.reducedMotion ? 0 : (typeof cam.panY === 'number' ? cam.panY : 0);
    const bgBlur = typeof cam.bgBlur === 'number' ? cam.bgBlur : 0;

    this.stageEl.style.setProperty('--cam-zoom', String(zoom));
    this.stageEl.style.setProperty('--cam-pan-x', `${panX}%`);
    this.stageEl.style.setProperty('--cam-pan-y', `${panY}%`);
    this.stageEl.style.setProperty('--bg-blur', `${bgBlur}px`);

    if (cam.shake && !this.reducedMotion) {
      this.cameraRigEl.classList.remove('is-shaking');
      void this.cameraRigEl.offsetWidth;
      this.cameraRigEl.classList.add('is-shaking');
    }
  }

  resetCamera() {
    this.setCamera({ zoom: 1, panX: 0, panY: 0, bgBlur: 0 });
  }

  setEmotionFx(fx = null) {
    if (!fx || !fx.type || fx.type === 'none') {
      this.fxLayerEl.innerHTML = '';
      return;
    }
    this.fxLayerEl.innerHTML = buildEmotionFxMarkup(fx.type, fx.position || 'center');
  }

  async setScene(sceneId, forceReload = false) {
    const scene = SCENES[sceneId] || SCENES.campus_gate;
    if (!forceReload && this.currentSceneId === scene.id) return;
    this.currentSceneId = scene.id;

    const nextIdx = this.activeBgIndex === 0 ? 1 : 0;
    const nextSlot = this.bgSlots[nextIdx];
    const prevSlot = this.bgSlots[this.activeBgIndex];

    const visual = await loadSceneVisual(scene.id);
    renderVisualInto(nextSlot, visual, scene.name);

    nextSlot.classList.add('is-active');
    prevSlot.classList.remove('is-active');
    this.activeBgIndex = nextIdx;

    const preset = scene.lightingPreset;
    if (preset) {
      this.godrayEl.style.background = preset.godRay;
      this.bloomEl.style.background = preset.bloom;
      this.vignetteEl.style.background = preset.vignette;
      this.stageEl.style.setProperty('--scene-char-filter', preset.charFilter);
      this.stageEl.style.setProperty('--scene-rim-color', preset.rimColor);
      this.stageEl.style.setProperty('--scene-rim-opacity', String(preset.rimOpacity));
    }

    this.fgCanvas.setMode(scene.particleType);
  }

  async setCharacters(characters = [], forceReload = false) {
    this.currentCharacters = characters;
    const incomingIds = new Set(characters.map((c) => c.id));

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
      if (isNew || forceReload || prevExpr !== ch.expression) {
        slot.dataset.expression = ch.expression;
        const frame = slot.querySelector('.char-art-frame');
        const visual = await loadCharacterVisual(ch.id, ch.expression);
        const heroine = HEROINES[ch.id];
        frame.classList.toggle('is-placeholder-mode', visual.type !== 'image');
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
    this.currentCharacters = [];
    this.charLayerEl.innerHTML = '';
    this.renderedChars.clear();
  }

  async showEndingCg(endingId, title = '') {
    this.currentEnding = { endingId, title };
    this.resetCamera();
    this.setEmotionFx(null);
    const visual = await loadEndingVisual(endingId);
    renderVisualInto(this.cgLayerEl, visual, title);
    this.cgLayerEl.classList.remove('is-hidden');
  }

  hideEndingCg() {
    this.currentEnding = null;
    this.cgLayerEl.classList.add('is-hidden');
    this.cgLayerEl.innerHTML = '';
  }

  async refreshCurrentStage() {
    if (this.currentSceneId) {
      await this.setScene(this.currentSceneId, true);
    }
    if (this.currentCharacters.length > 0) {
      await this.setCharacters(this.currentCharacters, true);
    }
    if (this.currentEnding) {
      await this.showEndingCg(this.currentEnding.endingId, this.currentEnding.title);
    }
  }
}
