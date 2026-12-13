import { HEROINE_LIST, EXPRESSIONS } from '../data/heroines.js';
import { loadCharacterVisual, renderVisualInto } from '../visual/assetLoader.js';

export class HeroineModal {
  constructor({ state }) {
    this.state = state;
    this.backdrop = document.getElementById('modal-heroines');
    this.grid = document.getElementById('heroine-cards-grid');

    document.getElementById('btn-heroines-close').addEventListener('click', () => this.close());
    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });
  }

  async open() {
    this.backdrop.classList.remove('is-hidden');
    this.grid.innerHTML = '';

    for (const h of HEROINE_LIST) {
      const lv = this.state.getAffectionLevel(h.id);
      const exprCount = (this.state.gallery.expressions[h.id] || []).length;

      const card = document.createElement('article');
      card.className = 'heroine-profile-card';
      card.innerHTML = `
        <div class="heroine-mini-art"></div>
        <div class="heroine-card-info">
          <h4>
            <span style="color:${h.accent}">${h.fullName}</span>
          </h4>
          <div class="heroine-archetype">${h.role} · ${h.archetype}</div>
          <p class="heroine-intro">${h.profile}</p>
          <div class="affection-hearts">
            호감도 Lv.${lv} ${'♥'.repeat(lv)}${'♡'.repeat(5 - lv)}
            <small style="color:var(--text-muted); letter-spacing:0; margin-left:6px;">표정 ${exprCount}/${EXPRESSIONS.length}</small>
          </div>
        </div>
      `;

      const artBox = card.querySelector('.heroine-mini-art');
      const vis = await loadCharacterVisual(h.id, lv >= 3 ? 'blush' : 'smile');
      renderVisualInto(artBox, vis, h.name);

      this.grid.appendChild(card);
    }
  }

  close() {
    this.backdrop.classList.add('is-hidden');
  }
}
