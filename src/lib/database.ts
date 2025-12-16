import { AppDataSource } from '../data-source';

let initializationPromise: Promise<void> | null = null;

export async function ensureDataSource() {
  if (AppDataSource.isInitialized) {
    return;
  }

  if (initializationPromise) {
    return initializationPromise;
  }

  initializationPromise = (async () => {
    try {
      await AppDataSource.initialize();
    } catch (error) {
      initializationPromise = null;
      throw error;
    }
  })();

  return initializationPromise;
}