import { HEROINE_LIST, HEROINES, EXPRESSIONS, EXPRESSION_LABELS } from '../data/heroines.js';
import { SCENE_LIST, SCENES } from '../data/scenes.js';
import { ENDING_LIST } from '../data/endings.js';
import {
  loadCharacterVisual,
  loadSceneVisual,
  loadEndingVisual,
  renderVisualInto
} from '../visual/assetLoader.js';

export class GalleryView {
  constructor({ state, onClose }) {
    this.state = state;
    this.onClose = onClose;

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
    if (!unlockedExprs.includes(this.selectedExpression)) {
      this.selectedExpression = unlockedExprs[0] || 'neutral';
    }

    this.bodyEl.innerHTML = `
      <div class="studio-layout">
        <div class="studio-sidebar" id="studio-sidebar"></div>
        <div class="studio-stage-card">
          <div class="studio-backdrop" id="studio-backdrop"></div>
          <div class="studio-character-wrap">
            <div class="char-art-frame" id="studio-char-frame"></div>
          </div>
          <div class="studio-controls">
            <div>
              <strong style="color:${h.accent}; font-size:1.05rem;">${h.fullName}</strong>
              <span style="color:var(--text-muted); font-size:0.84rem; margin-left:8px;">${h.role}</span>
              <p style="margin:6px 0 0; font-size:0.86rem; color:var(--text-soft);">${h.profile}</p>
            </div>
            <div class="expr-pills" id="studio-expr-pills"></div>
          </div>
        </div>
      </div>
    `;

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
        this.renderHeroineStudio();
      });
      sidebar.appendChild(btn);
    });

    const exprPills = document.getElementById('studio-expr-pills');
    EXPRESSIONS.forEach((expr) => {
      const unlocked = unlockedExprs.includes(expr);
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = `expr-pill ${expr === this.selectedExpression ? 'is-active' : ''}`;
      pill.disabled = !unlocked;
      pill.textContent = unlocked ? EXPRESSION_LABELS[expr] : `🔒 ${EXPRESSION_LABELS[expr]}`;
      pill.addEventListener('click', () => {
        this.selectedExpression = expr;
        this.renderHeroineStudio();
      });
      exprPills.appendChild(pill);
    });

    const backdropEl = document.getElementById('studio-backdrop');
    const charFrameEl = document.getElementById('studio-char-frame');
    const [sceneVis, charVis] = await Promise.all([
      loadSceneVisual(h.favoriteScene),
      loadCharacterVisual(h.id, this.selectedExpression)
    ]);
    renderVisualInto(backdropEl, sceneVis, SCENES[h.favoriteScene]?.name || '');
    renderVisualInto(charFrameEl, charVis, `${h.name} (${this.selectedExpression})`);
  }

  async renderScenesGrid() {
    this.bodyEl.innerHTML = '<div class="cg-grid" id="scenes-grid"></div>';
    const grid = document.getElementById('scenes-grid');

    for (const scene of SCENE_LIST) {
      const unlocked = this.state.gallery.scenes.includes(scene.id);
      const card = document.createElement('article');
      card.className = `cg-card ${unlocked ? 'is-unlocked' : ''}`;
      card.innerHTML = `
        <div class="cg-thumb"></div>
        <div class="cg-meta">
          <h4>${unlocked ? scene.name : '???'} <small style="color:var(--text-muted)">· ${scene.timeLabel}</small></h4>
          <p>${unlocked ? scene.description : '스토리에서 해당 장소에 방문하면 해금됩니다.'}</p>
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
      const unlocked = this.state.gallery.endings.includes(ending.id);
      const card = document.createElement('article');
      card.className = `cg-card ${unlocked ? 'is-unlocked' : ''}`;
      card.innerHTML = `
        <div class="cg-thumb"></div>
        <div class="cg-meta">
          <h4 style="color:${unlocked ? ending.accent : 'var(--text-muted)'}">${unlocked ? ending.title : '???'}</h4>
          <p>${unlocked ? ending.subtitle : `${ending.type} · 엔딩에 도달하면 CG와 명대사가 해금됩니다.`}</p>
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
