import { GameState } from './engine/state.js';
import { StageController } from './visual/stageController.js';
import { VNEngine } from './engine/vnEngine.js';
import { TitleView } from './ui/titleView.js';
import { GalleryView } from './ui/galleryView.js';
import { HeroineModal } from './ui/heroineModal.js';

function bootstrap() {
  const state = new GameState();
  const stage = new StageController();
  const heroineModal = new HeroineModal({ state });

  let titleView = null;
  let vnEngine = null;

  const galleryView = new GalleryView({
    state,
    onClose: (returnTarget) => {
      if (returnTarget === 'title') {
        titleView.show();
      }
    }
  });

  vnEngine = new VNEngine({
    state,
    stage,
    onOpenGallery: (from, tab) => galleryView.open(from, tab),
    onReturnTitle: () => {
      document.getElementById('screen-vn').classList.add('is-hidden');
      titleView.show();
    },
    onOpenHeroines: () => heroineModal.open()
  });

  titleView = new TitleView({
    state,
    stage,
    onNewGame: () => vnEngine.start(true),
    onContinue: () => vnEngine.start(false),
    onOpenGallery: (from) => galleryView.open(from),
    onOpenCast: () => heroineModal.open()
  });

  // Global keyboard shortcuts for visual novel comfort
  window.addEventListener('keydown', (e) => {
    const vnVisible = !document.getElementById('screen-vn').classList.contains('is-hidden');
    const galleryVisible = !document.getElementById('screen-gallery').classList.contains('is-hidden');
    const heroinesVisible = !document.getElementById('modal-heroines').classList.contains('is-hidden');
    const backlogVisible = !document.getElementById('modal-backlog').classList.contains('is-hidden');

    if (e.key === 'Escape') {
      if (galleryVisible) {
        galleryView.close();
        return;
      }
      if (heroinesVisible) {
        heroineModal.close();
        return;
      }
      if (backlogVisible) {
        document.getElementById('modal-backlog').classList.add('is-hidden');
        return;
      }
      if (vnVisible && vnEngine.uiHidden) {
        vnEngine.setUiHidden(false);
      }
      return;
    }

    if (!vnVisible || galleryVisible || heroinesVisible || backlogVisible) return;

    if (e.key === 'h' || e.key === 'H') {
      vnEngine.setUiHidden(!vnEngine.uiHidden);
    } else if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      e.preventDefault();
      vnEngine.handleAdvance();
    }
  });

  titleView.show();
}

bootstrap();
