import { localStorageAdapter, type StorageAdapter } from "@/lib/storage";
import { createSampleEvents } from "./sample";
import type { CalendarEvent } from "./types";

export const EVENTS_KEY = "events.v1";

export interface EventStore {
  /** Current events. Returns the same array until something changes. */
  getAll(): readonly CalendarEvent[];
  replaceAll(events: CalendarEvent[]): void;
  subscribe(listener: () => void): () => void;
}

/**
 * Event persistence on top of any StorageAdapter. The first read seeds
 * sample events so a fresh install has something to look at.
 */
export function createEventStore(storage: StorageAdapter): EventStore {
  let cache: CalendarEvent[] | null = null;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());

  const load = (): CalendarEvent[] => {
    if (cache) return cache;
    const saved = storage.read<CalendarEvent[]>(EVENTS_KEY);
    if (Array.isArray(saved)) {
      cache = saved;
    } else {
      cache = createSampleEvents(new Date());
      storage.write(EVENTS_KEY, cache);
    }
    return cache;
  };

  return {
    getAll: load,
    replaceAll(events) {
      cache = events;
      storage.write(EVENTS_KEY, events);
      emit();
    },
    subscribe(listener) {
      listeners.add(listener);
      // Keep several open tabs in sync.
      const onStorage = (e: StorageEvent) => {
        if (e.key?.endsWith(EVENTS_KEY)) {
          cache = null;
          listener();
        }
      };
      if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
      };
    },
  };
}

export const eventStore = createEventStore(localStorageAdapter);
