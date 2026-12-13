import { HEROINE_LIST, HEROINES, EXPRESSIONS, EXPRESSION_LABELS } from '../data/heroines.js';
import { SCENE_LIST, SCENES } from '../data/scenes.js';
import { ENDING_LIST } from '../data/endings.js';
import { EMOTION_FX_TYPES } from '../data/story.js';
import {
  loadCharacterVisual,
  loadSceneVisual,
  loadEndingVisual,
  renderVisualInto
} from '../visual/assetLoader.js';
import { localAssetStore } from '../visual/localAssetStore.js';
import { buildEmotionFxMarkup } from '../visual/stageController.js';

const FX_LABELS = {
  none: '없음',
  hearts: '♥ 하트',
  sparkles: '✦ 반짝임',
  blushAura: '✿ 홍조 오라',
  sweat: '💧 땀방울',
  exclaim: '! 깜짝'
};

export class GalleryView {
  constructor({ state, onClose, onPickLocalAsset }) {
    this.state = state;
    this.onClose = onClose;
    this.onPickLocalAsset = onPickLocalAsset;

    this.screenEl = document.getElementById('screen-gallery');
    this.progressEl = document.getElementById('gallery-progress');
    this.bodyEl = document.getElementById('gallery-body');
    this.tabButtons = Array.from(document.querySelectorAll('.gallery-tab'));

    this.lightbox = document.getElementById('gallery-lightbox');
    this.lightboxStage = document.getElementById('lightbox-stage');
    this.lightboxCaption = document.getElementById('lightbox-caption');

    this.activeTab = 'heroines';
    this.selectedHeroineId = 'hana';
    this.selectedExpression = 'neutral';
    this.studioSceneId = 'campus_gate';
    this.studioCloseup = false;
    this.studioFx = 'none';
    this.returnTarget = 'title';

    this.bindEvents();
  }

  bindEvents() {
    document.getElementById('btn-gallery-close').addEventListener('click', () => this.close());
    document.getElementById('btn-lightbox-close').addEventListener('click', () => this.closeLightbox());
    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) this.closeLightbox();
    });

    this.tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.tab;
        this.render();
      });
    });
  }

  open(returnTarget = 'title', initialTab = 'heroines') {
    this.returnTarget = returnTarget;
    this.activeTab = initialTab;
    this.screenEl.classList.remove('is-hidden');
    this.render();
  }

  close() {
    this.closeLightbox();
    this.screenEl.classList.add('is-hidden');
    this.onClose(this.returnTarget);
  }

  closeLightbox() {
    this.lightbox.classList.add('is-hidden');
    this.lightboxStage.innerHTML = '';
  }

  render() {
    const stats = this.state.getGalleryStats();
    this.progressEl.textContent = `수집률 ${stats.percent}% · 표정 ${stats.unlockedExpr}/${stats.totalExpr} · 배경 ${stats.unlockedScenes}/${stats.totalScenes} · 엔딩 CG ${stats.unlockedEndings}/${stats.totalEndings}`;

    this.tabButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === this.activeTab);
    });

    if (this.activeTab === 'heroines') {
      this.renderHeroineStudio();
    } else if (this.activeTab === 'scenes') {
      this.renderScenesGrid();
    } else {
      this.renderEndingsGrid();
    }
  }

  async renderHeroineStudio() {
    const h = HEROINES[this.selectedHeroineId] || HEROINE_LIST[0];
    const unlockedExprs = this.state.gallery.expressions[h.id] || ['neutral'];

    const activeScene = SCENES[this.studioSceneId] || SCENES[h.favoriteScene] || SCENE_LIST[0];
    const preset = activeScene.lightingPreset;
    const currentSlotKey = `char:${h.id}:${this.selectedExpression}`;

    this.bodyEl.innerHTML = `
      <div class="studio-layout">
        <div class="studio-sidebar" id="studio-sidebar"></div>
        <div class="studio-stage-card">
          <div class="studio-viewport">
            <div class="studio-camera-layer ${this.studioCloseup ? 'is-closeup' : ''}" id="studio-camera-layer">
              <div class="studio-backdrop" id="studio-backdrop"></div>
              <div class="studio-lighting-overlay" id="studio-lighting-overlay"></div>
              <div class="studio-character-wrap">
                <div class="char-art-frame" id="studio-char-frame"></div>
              </div>
              <div class="studio-fx-wrap" id="studio-fx-wrap"></div>
            </div>
          </div>
          <div class="studio-controls">
            <div>
              <strong style="color:${h.accent}; font-size:1.05rem;">${h.fullName}</strong>
              <span style="color:var(--text-muted); font-size:0.84rem; margin-left:8px;">${h.role}</span>
              <p style="margin:6px 0 0; font-size:0.86rem; color:var(--text-soft);">${h.profile}</p>
            </div>
            <div class="expr-pills" id="studio-expr-pills"></div>
            <div class="studio-director-bar">
              <span class="director-label">배경/조명</span>
              <select id="studio-scene-select" class="director-select" aria-label="스튜디오 배경 및 조명 프리셋"></select>

              <span class="director-label">감정 FX</span>
              <select id="studio-fx-select" class="director-select" aria-label="스튜디오 감정 FX"></select>

              <button id="studio-zoom-toggle" class="expr-pill ${this.studioCloseup ? 'is-active' : ''}" type="button">
                ${this.studioCloseup ? '🔍 클로즈업 1.25x' : '🔍 기본 구도 1.0x'}
              </button>

              <button id="studio-upload-char" class="expr-pill" type="button" title="선택된 표정 슬롯에 로컬 이미지 적용">
                📂 ${h.id}_${this.selectedExpression} 넣기
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    // Sidebar Heroine Selector
    const sidebar = document.getElementById('studio-sidebar');
    HEROINE_LIST.forEach((item) => {
      const count = (this.state.gallery.expressions[item.id] || []).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `studio-heroine-btn ${item.id === h.id ? 'is-active' : ''}`;
      btn.innerHTML = `
        <span><strong style="color:${item.accent}">${item.name}</strong><br><small style="color:var(--text-muted)">${item.archetype}</small></span>
        <span class="pill-count">${count}/${EXPRESSIONS.length}</span>
      `;
      btn.addEventListener('click', () => {
        this.selectedHeroineId = item.id;
        this.selectedExpression = 'neutral';
        this.studioSceneId = item.favoriteScene;
        this.renderHeroineStudio();
      });
      sidebar.appendChild(btn);
    });

    // Expression Pills (All 6 expressions available in Director Studio for asset previewing)
    const exprPills = document.getElementById('studio-expr-pills');
    EXPRESSIONS.forEach((expr) => {
      const isStoryUnlocked = unlockedExprs.includes(expr);
      const hasLocal = localAssetStore.has(`char:${h.id}:${expr}`);
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `expr-pill ${expr === this.selectedExpression ? 'is-active' : ''}`;
      const badge = hasLocal ? '🖼 ' : isStoryUnlocked ? '' : '· ';
      pill.textContent = `${badge}${EXPRESSION_LABELS[expr]}`;
      pill.addEventListener('click', () => {
        this.selectedExpression = expr;
        this.renderHeroineStudio();
      });
      exprPills.appendChild(pill);
    });

    // Director Controls: Scene/Lighting Selector
    const sceneSelect = document.getElementById('studio-scene-select');
    SCENE_LIST.forEach((sc) => {
      const opt = document.createElement('option');
      opt.value = sc.id;
      opt.textContent = `${sc.name} (${sc.lightingPreset.label})`;
      opt.selected = sc.id === activeScene.id;
      sceneSelect.appendChild(opt);
    });
    sceneSelect.addEventListener('change', (e) => {
      this.studioSceneId = e.target.value;
      this.renderHeroineStudio();
    });

    // Director Controls: Emotion FX Selector
    const fxSelect = document.getElementById('studio-fx-select');
    EMOTION_FX_TYPES.forEach((fxKey) => {
      const opt = document.createElement('option');
      opt.value = fxKey;
      opt.textContent = FX_LABELS[fxKey] || fxKey;
      opt.selected = fxKey === this.studioFx;
      fxSelect.appendChild(opt);
    });
    fxSelect.addEventListener('change', (e) => {
      this.studioFx = e.target.value;
      this.renderHeroineStudio();
    });

    // Director Controls: Close-up Toggle
    document.getElementById('studio-zoom-toggle').addEventListener('click', () => {
      this.studioCloseup = !this.studioCloseup;
      this.renderHeroineStudio();
    });

    // Director Controls: Upload image directly to current heroine+expression slot
    document.getElementById('studio-upload-char').addEventListener('click', () => {
      if (this.onPickLocalAsset) {
        this.onPickLocalAsset(currentSlotKey);
      }
    });

    // Render 2.5D Studio Visuals + Lighting Sync + Emotion FX
    const backdropEl = document.getElementById('studio-backdrop');
    const lightingEl = document.getElementById('studio-lighting-overlay');
    const charFrameEl = document.getElementById('studio-char-frame');
    const fxWrapEl = document.getElementById('studio-fx-wrap');

    if (preset) {
      lightingEl.style.background = `${preset.godRay}, ${preset.bloom}`;
      charFrameEl.style.setProperty('--studio-char-filter', preset.charFilter);
      charFrameEl.style.setProperty('--studio-rim-color', preset.rimColor);
    }
    fxWrapEl.innerHTML = buildEmotionFxMarkup(this.studioFx, 'center');

    const [sceneVis, charVis] = await Promise.all([
      loadSceneVisual(activeScene.id),
      loadCharacterVisual(h.id, this.selectedExpression)
    ]);
    charFrameEl.classList.toggle('is-placeholder-mode', charVis.type !== 'image');
    renderVisualInto(backdropEl, sceneVis, activeScene.name);
    renderVisualInto(charFrameEl, charVis, `${h.name} (${this.selectedExpression})`);
  }

  async renderScenesGrid() {
    this.bodyEl.innerHTML = '<div class="cg-grid" id="scenes-grid"></div>';
    const grid = document.getElementById('scenes-grid');

    for (const scene of SCENE_LIST) {
      const unlocked = this.state.gallery.scenes.includes(scene.id) || localAssetStore.has(`scene:${scene.id}`);
      const card = document.createElement('article');
      card.className = `cg-card ${unlocked ? 'is-unlocked' : ''}`;
      card.innerHTML = `
        <div class="cg-thumb"></div>
        <div class="cg-meta">
          <h4>${unlocked ? scene.name : '???'} <small style="color:var(--text-muted)">· ${scene.timeLabel}</small></h4>
          <p>${unlocked ? `${scene.description} (${scene.lightingPreset.label})` : '스토리에서 방문하거나 이미지를 드롭하면 해금됩니다.'}</p>
        </div>
      `;

      const thumb = card.querySelector('.cg-thumb');
      if (unlocked) {
        const vis = await loadSceneVisual(scene.id);
        renderVisualInto(thumb, vis, scene.name);
        card.addEventListener('click', () => {
          this.openLightbox(vis, `<strong>${scene.name}</strong> — ${scene.description}`);
        });
      } else {
        thumb.innerHTML = '<div class="cg-locked-overlay"><span>🔒 미해금 배경</span></div>';
      }
      grid.appendChild(card);
    }
  }

  async renderEndingsGrid() {
    this.bodyEl.innerHTML = '<div class="cg-grid" id="endings-grid"></div>';
    const grid = document.getElementById('endings-grid');

    for (const ending of ENDING_LIST) {
      const unlocked = this.state.gallery.endings.includes(ending.id) || localAssetStore.has(`ending:${ending.id}`);
      const card = document.createElement('article');
      card.className = `cg-card ${unlocked ? 'is-unlocked' : ''}`;
      card.innerHTML = `
        <div class="cg-thumb"></div>
        <div class="cg-meta">
          <h4 style="color:${unlocked ? ending.accent : 'var(--text-muted)'}">${unlocked ? ending.title : '???'}</h4>
          <p>${unlocked ? ending.subtitle : `${ending.type} · 엔딩에 도달하거나 CG를 드롭하면 해금됩니다.`}</p>
        </div>
      `;

      const thumb = card.querySelector('.cg-thumb');
      if (unlocked) {
        const vis = await loadEndingVisual(ending.id);
        renderVisualInto(thumb, vis, ending.title);
        card.addEventListener('click', () => {
          this.openLightbox(vis, `<strong style="color:${ending.accent}">${ending.title}</strong><br>${ending.quote}`);
        });
      } else {
        thumb.innerHTML = '<div class="cg-locked-overlay"><span>🔒 미해금 엔딩 CG</span></div>';
      }
      grid.appendChild(card);
    }
  }

  openLightbox(visual, captionHtml) {
    renderVisualInto(this.lightboxStage, visual);
    this.lightboxCaption.innerHTML = captionHtml;
    this.lightbox.classList.remove('is-hidden');
  }
}
