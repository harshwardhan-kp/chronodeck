import type { StorageAdapter } from "./types";

export const STORAGE_PREFIX = "chronodeck:";

/**
 * Browser localStorage adapter. Falls back to an in-memory map when
 * localStorage is unavailable (server render, private mode, quota errors).
 */
export function createLocalStorageAdapter(prefix = STORAGE_PREFIX): StorageAdapter {
  const memory = new Map<string, string>();

  const backend = (): Storage | null => {
    try {
      return typeof window === "undefined" ? null : window.localStorage;
    } catch {
      return null;
    }
  };

  return {
    read<T>(key: string): T | null {
      const raw = backend()?.getItem(prefix + key) ?? memory.get(prefix + key) ?? null;
      if (raw === null) return null;
      try {
        return JSON.parse(raw) as T;
      } catch {
        return null;
      }
    },
    write<T>(key: string, value: T) {
      const raw = JSON.stringify(value);
      memory.set(prefix + key, raw);
      try {
        backend()?.setItem(prefix + key, raw);
      } catch {
        // Quota exceeded or storage disabled: keep the in-memory copy.
      }
    },
    remove(key: string) {
      memory.delete(prefix + key);
      backend()?.removeItem(prefix + key);
    },
  };
}

export const localStorageAdapter = createLocalStorageAdapter();
