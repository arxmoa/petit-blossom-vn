import { HEROINES, HEROINE_LIST, EXPRESSIONS, EXPRESSION_LABELS } from '../data/heroines.js';
import { SCENES, SCENE_LIST } from '../data/scenes.js';
import { ENDING_LIST } from '../data/endings.js';
import { localAssetStore } from '../visual/localAssetStore.js';

export class DropPreviewController {
  constructor({ stage, titleView, vnEngine, galleryView }) {
    this.stage = stage;
    this.titleView = titleView;
    this.vnEngine = vnEngine;
    this.galleryView = galleryView;

    this.dropOverlay = document.getElementById('drop-overlay');
    this.assignBar = document.getElementById('drop-assign-bar');
    this.assignThumb = document.getElementById('drop-assign-thumb');
    this.assignTitle = document.getElementById('drop-assign-title');
    this.assignQuickBtns = document.getElementById('drop-assign-quick-btns');
    this.assignSelect = document.getElementById('drop-assign-select');
    this.fileInput = document.getElementById('local-asset-file-input');
    this.statusBadge = document.getElementById('local-asset-badge');

    this.dragDepth = 0;
    this.pendingFile = null;
    this.pendingPreviewUrl = null;

    this.populateAllSlotsSelect();
    this.bindEvents();
  }

  populateAllSlotsSelect() {
    if (!this.assignSelect) return;
    this.assignSelect.innerHTML = '<option value="">-- 직접 슬롯 선택 --</option>';

    const charGroup = document.createElement('optgroup');
    charGroup.label = '캐릭터 일러스트 (PNG / WebP)';
    for (const h of HEROINE_LIST) {
      for (const expr of EXPRESSIONS) {
        const opt = document.createElement('option');
        opt.value = `char:${h.id}:${expr}`;
        opt.textContent = `${h.name} · ${EXPRESSION_LABELS[expr]} (${h.id}_${expr})`;
        charGroup.appendChild(opt);
      }
    }
    this.assignSelect.appendChild(charGroup);

    const sceneGroup = document.createElement('optgroup');
    sceneGroup.label = '배경 씬 (16:9)';
    for (const sc of SCENE_LIST) {
      const opt = document.createElement('option');
      opt.value = `scene:${sc.id}`;
      opt.textContent = `${sc.name} (${sc.id})`;
      sceneGroup.appendChild(opt);
    }
    this.assignSelect.appendChild(sceneGroup);

    const endGroup = document.createElement('optgroup');
    endGroup.label = '엔딩 CG (16:9)';
    for (const end of ENDING_LIST) {
      const opt = document.createElement('option');
      opt.value = `ending:${end.id}`;
      opt.textContent = `${end.title} (${end.id})`;
      endGroup.appendChild(opt);
    }
    this.assignSelect.appendChild(endGroup);
  }

  bindEvents() {
    window.addEventListener('dragenter', (e) => {
      if (!this.hasFiles(e)) return;
      e.preventDefault();
      this.dragDepth += 1;
      this.dropOverlay.classList.remove('is-hidden');
    });

    window.addEventListener('dragover', (e) => {
      if (!this.hasFiles(e)) return;
      e.preventDefault();
    });

    window.addEventListener('dragleave', (e) => {
      if (!this.hasFiles(e)) return;
      this.dragDepth = Math.max(0, this.dragDepth - 1);
      if (this.dragDepth === 0) {
        this.dropOverlay.classList.add('is-hidden');
      }
    });

    window.addEventListener('drop', async (e) => {
      if (!this.hasFiles(e)) return;
      e.preventDefault();
      this.dragDepth = 0;
      this.dropOverlay.classList.add('is-hidden');

      const files = Array.from(e.dataTransfer?.files || []).filter((f) => f.type.startsWith('image/'));
      if (files.length > 0) {
        await this.handleIncomingFiles(files);
      }
    });

    if (this.fileInput) {
      this.fileInput.addEventListener('change', async () => {
        const files = Array.from(this.fileInput.files || []).filter((f) => f.type.startsWith('image/'));
        this.fileInput.value = '';
        if (files.length > 0) {
          await this.handleIncomingFiles(files);
        }
      });
    }

    document.getElementById('btn-drop-assign-apply')?.addEventListener('click', async () => {
      const key = this.assignSelect.value;
      if (key && this.pendingFile) {
        await this.applyFileToSlot(key, this.pendingFile);
        this.closeAssignBar();
      }
    });

    document.getElementById('btn-drop-assign-close')?.addEventListener('click', () => {
      this.closeAssignBar();
    });

    document.getElementById('btn-clear-local-assets')?.addEventListener('click', async () => {
      await localAssetStore.clearAll();
      await this.refreshAllViews();
    });

    localAssetStore.subscribe((count) => this.updateStatusBadge(count));
    this.updateStatusBadge(localAssetStore.getCount());
  }

  hasFiles(e) {
    return Boolean(e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files'));
  }

  openFilePicker(presetSlotKey = null) {
    this.presetSlotKey = presetSlotKey;
    if (this.fileInput) {
      this.fileInput.click();
    }
  }

  updateStatusBadge(count) {
    if (!this.statusBadge) return;
    const countEl = document.getElementById('local-asset-count');
    if (countEl) {
      countEl.textContent = String(count);
    }
    this.statusBadge.classList.toggle('is-hidden', count === 0);
  }

  async handleIncomingFiles(files) {
    // If opened from a specific Studio slot button, bind first file directly
    if (this.presetSlotKey && files.length === 1) {
      const targetKey = this.presetSlotKey;
      this.presetSlotKey = null;
      await this.applyFileToSlot(targetKey, files[0]);
      return;
    }
    this.presetSlotKey = null;

    let autoMatchedCount = 0;
    const unmatched = [];

    for (const file of files) {
      const match = localAssetStore.matchFilenameToSlot(file.name);
      if (match) {
        await localAssetStore.setFile(match.key, file);
        autoMatchedCount += 1;
      } else {
        unmatched.push(file);
      }
    }

    if (autoMatchedCount > 0) {
      await this.refreshAllViews();
    }

    if (unmatched.length > 0) {
      this.openAssignBar(unmatched[0]);
    }
  }

  getContextualSlots() {
    const slots = [];
    const galleryVisible = !document.getElementById('screen-gallery').classList.contains('is-hidden');
    const endingVisible = !document.getElementById('screen-ending').classList.contains('is-hidden');

    if (galleryVisible && this.galleryView.activeTab === 'heroines') {
      const hId = this.galleryView.selectedHeroineId;
      const expr = this.galleryView.selectedExpression;
      const h = HEROINES[hId];
      if (h) {
        slots.push({
          key: `char:${h.id}:${expr}`,
          label: `스튜디오 캐릭터 (${h.name} · ${EXPRESSION_LABELS[expr]})`
        });
      }
      const scId = this.galleryView.studioSceneId;
      if (SCENES[scId]) {
        slots.push({
          key: `scene:${scId}`,
          label: `스튜디오 배경 (${SCENES[scId].name})`
        });
      }
      return slots;
    }

    if (endingVisible && this.stage.currentEnding) {
      slots.push({
        key: `ending:${this.stage.currentEnding.endingId}`,
        label: `현재 엔딩 CG (${this.stage.currentEnding.endingId})`
      });
    }

    const focusedChar = (this.stage.currentCharacters || []).find((c) => c.focus) || (this.stage.currentCharacters || [])[0];
    if (focusedChar && HEROINES[focusedChar.id]) {
      const h = HEROINES[focusedChar.id];
      slots.push({
        key: `char:${h.id}:${focusedChar.expression}`,
        label: `현재 캐릭터 (${h.name} · ${EXPRESSION_LABELS[focusedChar.expression]})`
      });
    }

    if (this.stage.currentSceneId && SCENES[this.stage.currentSceneId]) {
      slots.push({
        key: `scene:${this.stage.currentSceneId}`,
        label: `현재 배경 (${SCENES[this.stage.currentSceneId].name})`
      });
    }

    return slots;
  }

  openAssignBar(file) {
    this.closeAssignBar();
    this.pendingFile = file;
    this.pendingPreviewUrl = URL.createObjectURL(file);

    this.assignThumb.src = this.pendingPreviewUrl;
    this.assignTitle.textContent = `“${file.name}” 적용 위치 선택`;
    this.assignQuickBtns.innerHTML = '';

    const contextual = this.getContextualSlots();
    for (const slot of contextual) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hud-btn is-active';
      btn.textContent = `✓ ${slot.label}`;
      btn.addEventListener('click', async () => {
        await this.applyFileToSlot(slot.key, file);
        this.closeAssignBar();
      });
      this.assignQuickBtns.appendChild(btn);
    }

    this.assignBar.classList.remove('is-hidden');
  }

  closeAssignBar() {
    this.assignBar.classList.add('is-hidden');
    if (this.pendingPreviewUrl) {
      URL.revokeObjectURL(this.pendingPreviewUrl);
      this.pendingPreviewUrl = null;
    }
    this.pendingFile = null;
  }

  async applyFileToSlot(key, file) {
    await localAssetStore.setFile(key, file);
    await this.refreshAllViews();
  }

  async refreshAllViews() {
    await this.stage.refreshCurrentStage();
    const galleryVisible = !document.getElementById('screen-gallery').classList.contains('is-hidden');
    if (galleryVisible) {
      this.galleryView.render();
    }
  }
}
