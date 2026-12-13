import { HEROINES } from '../data/heroines.js';
import { SCENES } from '../data/scenes.js';
import { ENDINGS } from '../data/endings.js';
import { STORY_NODES, STORY_START_NODE } from '../data/story.js';

export class VNEngine {
  constructor({ state, stage, onOpenGallery, onReturnTitle, onOpenHeroines }) {
    this.state = state;
    this.stage = stage;
    this.onOpenGallery = onOpenGallery;
    this.onReturnTitle = onReturnTitle;
    this.onOpenHeroines = onOpenHeroines;

    this.screenVn = document.getElementById('screen-vn');
    this.screenEnding = document.getElementById('screen-ending');

    this.hudChapter = document.getElementById('hud-chapter');
    this.hudTime = document.getElementById('hud-time');
    this.hudSceneName = document.getElementById('hud-scene-name');

    this.speakerRow = document.getElementById('speaker-row');
    this.speakerBadge = document.getElementById('speaker-badge');
    this.speakerName = document.getElementById('speaker-name');
    this.speakerRole = document.getElementById('speaker-role');
    this.speakerAffection = document.getElementById('speaker-affection');

    this.dialogueBox = document.getElementById('dialogue-box');
    this.dialogueText = document.getElementById('dialogue-text');
    this.nextIndicator = document.getElementById('dialogue-next-indicator');
    this.choiceContainer = document.getElementById('choice-container');
    this.toastEl = document.getElementById('affection-toast');

    this.btnAuto = document.getElementById('btn-hud-auto');
    this.btnHide = document.getElementById('btn-hud-hide');
    this.btnRestoreUi = document.getElementById('btn-restore-ui');
    this.btnLog = document.getElementById('btn-hud-log');
    this.modalBacklog = document.getElementById('modal-backlog');
    this.backlogList = document.getElementById('backlog-list');

    // Ending elements
    this.endingTypeBadge = document.getElementById('ending-type-badge');
    this.endingCard = document.getElementById('ending-card');
    this.endingTitle = document.getElementById('ending-title');
    this.endingSubtitle = document.getElementById('ending-subtitle');
    this.endingQuote = document.getElementById('ending-quote');
    this.btnEndingToggleUi = document.getElementById('btn-ending-toggle-ui');

    this.currentNode = null;
    this.isTyping = false;
    this.fullText = '';
    this.typeTimer = null;
    this.autoPlay = false;
    this.autoTimer = null;
    this.uiHidden = false;
    this.toastTimer = null;

    this.bindEvents();
  }

  bindEvents() {
    this.dialogueBox.addEventListener('click', () => this.handleAdvance());
    this.dialogueBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.handleAdvance();
      }
    });

    this.btnAuto.addEventListener('click', () => this.toggleAutoPlay());
    this.btnHide.addEventListener('click', () => this.setUiHidden(true));
    this.btnRestoreUi.addEventListener('click', () => this.setUiHidden(false));

    this.btnLog.addEventListener('click', () => this.openBacklog());
    document.getElementById('btn-backlog-close').addEventListener('click', () => {
      this.modalBacklog.classList.add('is-hidden');
    });

    document.getElementById('btn-hud-heroines').addEventListener('click', () => {
      this.onOpenHeroines();
    });
    document.getElementById('btn-hud-gallery').addEventListener('click', () => {
      this.stopTimers();
      this.onOpenGallery('vn');
    });
    document.getElementById('btn-hud-title').addEventListener('click', () => {
      this.stopTimers();
      this.stage.resetCamera();
      this.stage.setEmotionFx(null);
      this.onReturnTitle();
    });

    this.btnEndingToggleUi.addEventListener('click', () => {
      const hidden = this.endingCard.classList.toggle('is-hidden-soft');
      this.btnEndingToggleUi.textContent = hidden ? '◎ 텍스트 보기' : '◎ CG만 감상';
    });
    document.getElementById('btn-ending-gallery').addEventListener('click', () => {
      this.onOpenGallery('ending', 'endings');
    });
    document.getElementById('btn-ending-replay').addEventListener('click', () => {
      this.start(true);
    });
    document.getElementById('btn-ending-title').addEventListener('click', () => {
      this.stage.hideEndingCg();
      this.stage.resetCamera();
      this.stage.setEmotionFx(null);
      this.screenEnding.classList.add('is-hidden');
      this.onReturnTitle();
    });
  }

  start(isNewGame = false) {
    this.stopTimers();
    this.setUiHidden(false);
    this.stage.hideEndingCg();
    this.stage.resetCamera();
    this.stage.setEmotionFx(null);
    this.screenEnding.classList.add('is-hidden');
    this.screenVn.classList.remove('is-hidden');

    if (isNewGame || !this.state.hasContinueSave()) {
      this.state.startNewGame();
    }
    const targetNodeId = this.state.playthrough.currentNodeId || STORY_START_NODE;
    this.renderNode(STORY_NODES[targetNodeId] ? targetNodeId : STORY_START_NODE);
  }

  async renderNode(nodeId) {
    const node = STORY_NODES[nodeId];
    if (!node) return;
    this.currentNode = node;
    this.state.setCurrentNode(nodeId);
    this.clearChoiceUI();

    const scene = SCENES[node.scene] || SCENES.campus_gate;
    this.state.unlockScene(scene.id);

    this.hudChapter.textContent = node.chapter || 'STORY';
    this.hudTime.textContent = node.time || scene.timeLabel;
    this.hudSceneName.textContent = scene.name;

    await this.stage.setScene(scene.id);

    const chars = node.characters || [];
    for (const ch of chars) {
      this.state.unlockExpression(ch.id, ch.expression);
    }
    await this.stage.setCharacters(chars);

    // Apply 2.5D Cinematic Camera & Independent Emotion FX
    this.stage.setCamera(node.camera || { zoom: 1, panX: 0, panY: 0, bgBlur: 0 });
    this.stage.setEmotionFx(node.fx || null);

    // Speaker Header & Accent Sync
    if (node.speaker && HEROINES[node.speaker]) {
      const h = HEROINES[node.speaker];
      const lv = this.state.getAffectionLevel(h.id);
      this.speakerRow.classList.remove('is-hidden');
      this.speakerBadge.style.setProperty('--speaker-accent', h.accent);
      this.dialogueBox.style.setProperty('--dialogue-accent', h.accent);
      this.speakerName.textContent = h.name;
      this.speakerRole.textContent = h.role;
      this.speakerAffection.classList.remove('is-hidden');
      this.speakerAffection.textContent = `호감도 Lv.${lv} ${'♥'.repeat(lv)}${'♡'.repeat(5 - lv)}`;
      this.state.pushBacklog(h.name, node.text);
    } else {
      this.speakerRow.classList.add('is-hidden');
      this.speakerAffection.classList.add('is-hidden');
      this.dialogueBox.style.setProperty('--dialogue-accent', 'rgba(255, 255, 255, 0.28)');
      this.state.pushBacklog('내레이션', node.text);
    }

    this.startTypewriter(node.text, () => {
      if (node.choices && node.choices.length > 0) {
        this.renderChoices(node.choices);
      } else if (this.autoPlay) {
        this.scheduleAutoAdvance();
      }
    });
  }

  startTypewriter(text, onComplete) {
    this.stopTimers();
    this.fullText = text;
    this.isTyping = true;
    this.dialogueText.textContent = '';
    this.nextIndicator.classList.add('is-hidden');

    let index = 0;
    const step = () => {
      index += 1;
      this.dialogueText.textContent = this.fullText.slice(0, index);
      if (index < this.fullText.length) {
        this.typeTimer = window.setTimeout(step, 22);
      } else {
        this.isTyping = false;
        this.nextIndicator.classList.remove('is-hidden');
        if (onComplete) onComplete();
      }
    };
    step();
  }

  completeTypewriterNow() {
    if (!this.isTyping) return;
    window.clearTimeout(this.typeTimer);
    this.isTyping = false;
    this.dialogueText.textContent = this.fullText;
    this.nextIndicator.classList.remove('is-hidden');
    if (this.currentNode && this.currentNode.choices && this.currentNode.choices.length > 0) {
      this.renderChoices(this.currentNode.choices);
    }
  }

  handleAdvance() {
    if (this.uiHidden) {
      this.setUiHidden(false);
      return;
    }
    if (!this.currentNode) return;
    if (this.isTyping) {
      this.completeTypewriterNow();
      return;
    }
    if (this.currentNode.choices && this.currentNode.choices.length > 0) {
      return;
    }

    if (this.currentNode.forceEnding) {
      this.showEnding(this.currentNode.forceEnding);
      return;
    }

    if (this.currentNode.endingRoute) {
      const evaluated = this.state.evaluateDynamicEnding();
      this.showEnding(evaluated);
      return;
    }

    if (this.currentNode.next) {
      this.renderNode(this.currentNode.next);
    }
  }

  renderChoices(choices) {
    this.choiceContainer.innerHTML = '';
    this.nextIndicator.classList.add('is-hidden');

    choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      if (choice.accent) {
        btn.style.setProperty('--choice-accent', choice.accent);
      }

      const labelSpan = document.createElement('span');
      labelSpan.textContent = choice.label;
      btn.appendChild(labelSpan);

      if (choice.tag) {
        const tagSpan = document.createElement('span');
        tagSpan.className = 'choice-tag';
        tagSpan.textContent = choice.tag;
        btn.appendChild(tagSpan);
      }

      btn.addEventListener('click', () => {
        this.state.recordChoice(this.currentNode.id, choice.label);
        if (choice.affection) {
          const updates = this.state.addAffection(choice.affection);
          this.showAffectionToast(updates);
        }
        this.renderNode(choice.next);
      });

      this.choiceContainer.appendChild(btn);
    });

    this.choiceContainer.classList.remove('is-hidden');
  }

  clearChoiceUI() {
    this.choiceContainer.innerHTML = '';
    this.choiceContainer.classList.add('is-hidden');
  }

  showAffectionToast(updates = []) {
    if (!updates.length) return;
    const first = updates[0];
    const h = HEROINES[first.heroineId];
    if (!h) return;

    const lvUp = first.afterLv > first.beforeLv ? ` · Lv.${first.afterLv} 달성!` : '';
    this.toastEl.textContent = `♡ ${h.name} 호감도 +${first.amount}${lvUp}`;
    this.toastEl.classList.remove('is-hidden');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.add('is-hidden');
    }, 2400);
  }

  async showEnding(endingId) {
    this.stopTimers();
    const ending = ENDINGS[endingId] || ENDINGS.ending_tomorrow;
    this.state.unlockEnding(ending.id);
    this.state.unlockScene(ending.sceneId);
    if (ending.heroineId) {
      this.state.unlockExpression(ending.heroineId, 'blush');
    }

    this.screenVn.classList.add('is-hidden');
    this.stage.clearCharacters();
    await this.stage.showEndingCg(ending.id, ending.title);

    this.endingTypeBadge.textContent = ending.type;
    this.endingTitle.textContent = ending.title;
    this.endingSubtitle.textContent = ending.subtitle;
    this.endingQuote.textContent = ending.quote;
    this.endingCard.classList.remove('is-hidden-soft');
    this.btnEndingToggleUi.textContent = '◎ CG만 감상';

    this.screenEnding.classList.remove('is-hidden');
  }

  toggleAutoPlay() {
    this.autoPlay = !this.autoPlay;
    this.btnAuto.classList.toggle('is-active', this.autoPlay);
    this.btnAuto.textContent = this.autoPlay ? '❚❚ 자동' : '▷ 자동';
    if (this.autoPlay && !this.isTyping && this.currentNode && !this.currentNode.choices) {
      this.scheduleAutoAdvance();
    } else {
      window.clearTimeout(this.autoTimer);
    }
  }

  scheduleAutoAdvance() {
    window.clearTimeout(this.autoTimer);
    this.autoTimer = window.setTimeout(() => {
      if (this.autoPlay) {
        this.handleAdvance();
      }
    }, 2100);
  }

  setUiHidden(hidden) {
    this.uiHidden = hidden;
    this.screenVn.classList.toggle('ui-hidden', hidden);
    this.btnRestoreUi.classList.toggle('is-hidden', !hidden);
  }

  openBacklog() {
    const entries = (this.state.playthrough && this.state.playthrough.backlog) || [];
    this.backlogList.innerHTML = '';
    if (!entries.length) {
      const empty = document.createElement('p');
      empty.className = 'backlog-text';
      empty.textContent = '아직 기록된 대화가 없습니다.';
      this.backlogList.appendChild(empty);
    } else {
      entries.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'backlog-entry';
        const sp = document.createElement('div');
        sp.className = 'backlog-speaker';
        sp.textContent = item.speakerName;
        const tx = document.createElement('p');
        tx.className = 'backlog-text';
        tx.textContent = item.text;
        row.append(sp, tx);
        this.backlogList.appendChild(row);
      });
    }
    this.modalBacklog.classList.remove('is-hidden');
    this.backlogList.scrollTop = this.backlogList.scrollHeight;
  }

  stopTimers() {
    window.clearTimeout(this.typeTimer);
    window.clearTimeout(this.autoTimer);
  }
}
