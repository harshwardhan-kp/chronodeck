"use client";

import { useEffect, useRef } from "react";
import type { CalendarEvent } from "@/lib/events";
import { formatHour, isSameDay } from "@/lib/calendar/date";
import { layoutDay } from "@/lib/calendar/layout";
import { EventCard, type EventCardHandlers } from "./event-card";
import { NowLine } from "./now-line";
import { HOUR_HEIGHT } from "./types";

const HOURS = Array.from({ length: 24 }, (_, h) => h);
const SCROLL_TO_HOUR = 7;

interface TimeGridProps extends EventCardHandlers {
  days: Date[];
  events: readonly CalendarEvent[];
  now: Date | null;
  /** Called with the clicked day and hour on an empty slot. */
  onSlotClick: (day: Date, hour: number) => void;
}

/** Days across the top, hours down the side. Used by the Day and Week views. */
export function TimeGrid({ days, events, now, onSlotClick, ...handlers }: TimeGridProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = SCROLL_TO_HOUR * HOUR_HEIGHT - 8;
  }, []);

  const todayIndex = now ? days.findIndex((d) => isSameDay(d, now)) : -1;
  const cols = { gridTemplateColumns: `3.5rem repeat(${days.length}, minmax(0, 1fr))` };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Day headers */}
      <div className="grid border-b border-line pr-2" style={cols}>
        <div />
        {days.map((day, i) => {
          const today = i === todayIndex;
          return (
            <div key={day.toISOString()} className={`flex items-center justify-center gap-2 py-3 ${today ? "text-ink" : "text-muted"}`}>
              <span className="text-xs font-medium uppercase tracking-wide">
                {day.toLocaleDateString(undefined, { weekday: "short" })}
              </span>
              <span
                className={`grid size-7 place-items-center rounded-full text-sm ${today ? "bg-ink font-semibold text-white" : "text-ink"}`}
              >
                {day.getDate()}
              </span>
            </div>
          );
        })}
      </div>

      {/* Scrollable hours */}
      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto pr-2 [scrollbar-gutter:stable]">
        <div className="relative grid" style={{ ...cols, height: 24 * HOUR_HEIGHT }}>
          <div className="relative">
            {HOURS.slice(1).map((h) => (
              <span key={h} className="absolute right-2 -translate-y-1/2 text-[11px] text-muted" style={{ top: h * HOUR_HEIGHT }}>
                {formatHour(h)}
              </span>
            ))}
          </div>

          {days.map((day, i) => (
            <div key={day.toISOString()} className={`relative border-l border-line ${i === todayIndex ? "bg-lavender/30" : ""}`}>
              {HOURS.map((h) => (
                <button
                  key={h}
                  aria-label={`Add event ${day.toLocaleDateString()} at ${formatHour(h)}`}
                  onClick={() => onSlotClick(day, h)}
                  className="absolute inset-x-0 border-t border-line first:border-t-0 hover:bg-black/[0.015]"
                  style={{ top: h * HOUR_HEIGHT, height: HOUR_HEIGHT }}
                />
              ))}
              {layoutDay(events, day).map((p) => (
                <EventCard key={p.event.id} {...p} {...handlers} />
              ))}
            </div>
          ))}

          {now && todayIndex >= 0 && <NowLine now={now} todayIndex={todayIndex} columns={days.length} />}
        </div>
      </div>
    </div>
  );
}
