"use client";

import { useSyncExternalStore } from "react";
import { eventStore, type CalendarEvent } from "@/lib/events";

const EMPTY: readonly CalendarEvent[] = [];

/** All stored events, re-rendering when they change (also across tabs). */
export function useEvents(): readonly CalendarEvent[] {
  return useSyncExternalStore(eventStore.subscribe, eventStore.getAll, () => EMPTY);
}
