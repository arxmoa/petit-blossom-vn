import { HEROINES, EXPRESSIONS, EXPRESSION_LABELS } from '../data/heroines.js';
import { SCENES } from '../data/scenes.js';
import { ENDINGS } from '../data/endings.js';

const DB_NAME = 'petit_blossom_local_assets_v1';
const STORE_NAME = 'overrides';

class LocalAssetStore {
  constructor() {
    this.memoryUrls = new Map();
    this.listeners = new Set();
    this.dbPromise = null;
  }

  openDb() {
    if (typeof indexedDB === 'undefined') {
      return Promise.resolve(null);
    }
    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve) => {
        try {
          const req = indexedDB.open(DB_NAME, 1);
          req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
              db.createObjectStore(STORE_NAME);
            }
          };
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(null);
        } catch {
          resolve(null);
        }
      });
    }
    return this.dbPromise;
  }

  async hydrate() {
    const db = await this.openDb();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const cursorReq = store.openCursor();
        cursorReq.onsuccess = (e) => {
          const cursor = e.target.result;
          if (cursor) {
            const key = String(cursor.key);
            const blob = cursor.value;
            if (blob instanceof Blob && typeof URL !== 'undefined') {
              this.memoryUrls.set(key, URL.createObjectURL(blob));
            }
            cursor.continue();
          } else {
            this.notify();
            resolve();
          }
        };
        cursorReq.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    for (const fn of this.listeners) {
      try {
        fn(this.memoryUrls.size);
      } catch {
        // Ignore subscriber errors
      }
    }
  }

  get(key) {
    return this.memoryUrls.get(key) || null;
  }

  has(key) {
    return this.memoryUrls.has(key);
  }

  getCount() {
    return this.memoryUrls.size;
  }

  async setFile(key, fileOrBlob) {
    if (!key || !fileOrBlob) return null;
    if (typeof URL !== 'undefined') {
      const prev = this.memoryUrls.get(key);
      if (prev) URL.revokeObjectURL(prev);
      const url = URL.createObjectURL(fileOrBlob);
      this.memoryUrls.set(key, url);
    }

    const db = await this.openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(fileOrBlob, key);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch {
          resolve();
        }
      });
    }

    this.notify();
    return this.memoryUrls.get(key) || null;
  }

  async clearAll() {
    if (typeof URL !== 'undefined') {
      for (const url of this.memoryUrls.values()) {
        URL.revokeObjectURL(url);
      }
    }
    this.memoryUrls.clear();

    const db = await this.openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).clear();
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        } catch {
          resolve();
        }
      });
    }

    this.notify();
  }

  matchFilenameToSlot(filename = '') {
    const stem = filename
      .replace(/\.[^.]+$/, '')
      .trim()
      .toLowerCase()
      .replace(/[\s-]+/g, '_');

    if (!stem) return null;

    // 1. Exact ending ID: e.g. ending_hana, ending_harmony
    if (ENDINGS[stem]) {
      return {
        kind: 'ending',
        key: `ending:${stem}`,
        label: `엔딩 CG · ${ENDINGS[stem].title} (${stem})`
      };
    }

    // 2. Exact scene ID: e.g. campus_gate, rooftop_sunset
    if (SCENES[stem]) {
      return {
        kind: 'scene',
        key: `scene:${stem}`,
        label: `배경 씬 · ${SCENES[stem].name} (${stem})`
      };
    }

    // 3. Character + expression: e.g. hana_smile, sera_blush
    const parts = stem.split('_');
    if (parts.length >= 2 && HEROINES[parts[0]] && EXPRESSIONS.includes(parts[1])) {
      const hId = parts[0];
      const expr = parts[1];
      return {
        kind: 'char',
        key: `char:${hId}:${expr}`,
        label: `${HEROINES[hId].name} · ${EXPRESSION_LABELS[expr]} (${hId}_${expr})`
      };
    }

    // 4. Character base name only: e.g. hana -> hana_neutral
    if (HEROINES[stem]) {
      return {
        kind: 'char',
        key: `char:${stem}:neutral`,
        label: `${HEROINES[stem].name} · 기본 (${stem}_neutral)`
      };
    }

    return null;
  }
}

export const localAssetStore = new LocalAssetStore();
