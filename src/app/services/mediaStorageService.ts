import { AudioProgress, VideoProgress } from '../types/multimedia';

const DB_NAME = 'MediaProgressDB';
const DB_VERSION = 1;

class MediaStorageService {
  private db: IDBDatabase | null = null;
  private initPromise: Promise<void> | null = null;

  async init() {
    if (this.initPromise) return this.initPromise;
    if (this.db) return Promise.resolve();

    this.initPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains('audioProgress')) {
          db.createObjectStore('audioProgress', { keyPath: 'audioId' });
        }
        if (!db.objectStoreNames.contains('videoProgress')) {
          db.createObjectStore('videoProgress', { keyPath: 'videoId' });
        }
      };
    });

    return this.initPromise;
  }

  async saveAudioProgress(progress: AudioProgress): Promise<void> {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db!.transaction('audioProgress', 'readwrite');
      const store = tx.objectStore('audioProgress');
      const req = store.put(progress);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async getAudioProgress(audioId: string): Promise<AudioProgress | undefined> {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db!.transaction('audioProgress', 'readonly');
      const store = tx.objectStore('audioProgress');
      const req = store.get(audioId);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async getAllAudioProgress(): Promise<AudioProgress[]> {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db!.transaction('audioProgress', 'readonly');
      const store = tx.objectStore('audioProgress');
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async saveVideoProgress(progress: VideoProgress): Promise<void> {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db!.transaction('videoProgress', 'readwrite');
      const store = tx.objectStore('videoProgress');
      const req = store.put(progress);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async getVideoProgress(videoId: string): Promise<VideoProgress | undefined> {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db!.transaction('videoProgress', 'readonly');
      const store = tx.objectStore('videoProgress');
      const req = store.get(videoId);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async getAllVideoProgress(): Promise<VideoProgress[]> {
    await this.init();
    return new Promise((resolve, reject) => {
      const tx = this.db!.transaction('videoProgress', 'readonly');
      const store = tx.objectStore('videoProgress');
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
}

export const mediaStorage = new MediaStorageService();
