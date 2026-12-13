import { HEROINE_LIST } from '../data/heroines.js';
import { SCENES } from '../data/scenes.js';
import { STORY_NODES } from '../data/story.js';

export class TitleView {
  constructor({ state, stage, onNewGame, onContinue, onOpenGallery, onOpenCast }) {
    this.state = state;
    this.stage = stage;
    this.onNewGame = onNewGame;
    this.onContinue = onContinue;
    this.onOpenGallery = onOpenGallery;
    this.onOpenCast = onOpenCast;

    this.screenEl = document.getElementById('screen-title');
    this.btnContinue = document.getElementById('btn-continue');
    this.continueMeta = document.getElementById('continue-meta');
    this.btnNewGame = document.getElementById('btn-new-game');
    this.btnGallery = document.getElementById('btn-title-gallery');
    this.galleryCount = document.getElementById('title-gallery-count');
    this.btnCast = document.getElementById('btn-title-cast');

    this.tabsEl = document.getElementById('title-heroine-tabs');
    this.quoteEl = document.getElementById('title-heroine-quote');

    this.activeHeroineIndex = 0;
    this.bindEvents();
  }

  bindEvents() {
    this.btnContinue.addEventListener('click', () => {
      this.hide();
      this.onContinue();
    });
    this.btnNewGame.addEventListener('click', () => {
      this.hide();
      this.onNewGame();
    });
    this.btnGallery.addEventListener('click', () => {
      this.onOpenGallery('title');
    });
    this.btnCast.addEventListener('click', () => {
      this.onOpenCast();
    });
  }

  async show() {
    this.stage.hideEndingCg();
    this.stage.resetCamera();
    this.screenEl.classList.remove('is-hidden');

    const hasSave = this.state.hasContinueSave();
    this.btnContinue.classList.toggle('is-hidden', !hasSave);
    if (hasSave) {
      const node = STORY_NODES[this.state.playthrough.currentNodeId];
      const sceneName = node && SCENES[node.scene] ? SCENES[node.scene].name : '';
      this.continueMeta.textContent = node ? `${node.chapter} · ${sceneName}` : '';
    }

    const stats = this.state.getGalleryStats();
    this.galleryCount.textContent = `${stats.percent}%`;

    this.renderTabs();
    await this.spotlightHeroine(this.activeHeroineIndex);
  }

  hide() {
    this.stage.setEmotionFx(null);
    this.screenEl.classList.add('is-hidden');
  }

  renderTabs() {
    this.tabsEl.innerHTML = '';
    HEROINE_LIST.forEach((h, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `heroine-tab-pill ${idx === this.activeHeroineIndex ? 'is-active' : ''}`;
      btn.innerHTML = `<span class="dot" style="background:${h.accent}"></span><span>${h.name}</span>`;
      btn.addEventListener('click', () => this.spotlightHeroine(idx));
      this.tabsEl.appendChild(btn);
    });
  }

  async spotlightHeroine(index) {
    this.activeHeroineIndex = index;
    const h = HEROINE_LIST[index] || HEROINE_LIST[0];

    this.tabsEl.querySelectorAll('.heroine-tab-pill').forEach((el, idx) => {
      el.classList.toggle('is-active', idx === index);
    });

    this.quoteEl.innerHTML = `<strong style="color:${h.accent}">${h.fullName} · ${h.role}</strong>${h.introLine}`;

    await this.stage.setScene(h.favoriteScene);
    this.stage.setCamera({ zoom: 1.03, panX: 0, panY: 0.5, bgBlur: 1 });
    this.stage.setEmotionFx({ type: 'sparkles', position: 'title-right' });
    await this.stage.setCharacters([
      { id: h.id, expression: 'smile', position: 'title-right', focus: true, bounce: true }
    ]);
  }
}
