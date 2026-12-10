/**
 * A tiny key/value storage contract.
 *
 * Everything that persists data goes through this interface, so the
 * localStorage implementation can later be swapped for IndexedDB, a sync
 * server or an MCP-backed store without touching features.
 */
export interface StorageAdapter {
  read<T>(key: string): T | null;
  write<T>(key: string, value: T): void;
  remove(key: string): void;
}
