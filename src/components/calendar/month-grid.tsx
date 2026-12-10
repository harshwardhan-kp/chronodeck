import type { CalendarEvent } from "@/lib/events";
import { addDays, formatTime, isSameDay, monthGrid } from "@/lib/calendar/date";
import { filterEvents } from "@/lib/events";
import { EVENT_COLOR_CLASSES } from "./colors";

const MAX_PER_DAY = 3;

interface MonthGridProps {
  anchor: Date;
  events: readonly CalendarEvent[];
  now: Date | null;
  onDayClick: (day: Date) => void;
}

/** A month at a glance: one cell per day with up to three event pills. */
export function MonthGrid({ anchor, events, now, onDayClick }: MonthGridProps) {
  const weeks = monthGrid(anchor);
  return (
    <div className="flex min-h-0 flex-1 flex-col px-2 pb-2">
      <div className="grid grid-cols-7 border-b border-line">
        {weeks[0].map((d) => (
          <div key={d.toISOString()} className="py-3 text-center text-xs font-medium uppercase tracking-wide text-muted">
            {d.toLocaleDateString(undefined, { weekday: "short" })}
          </div>
        ))}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-7" style={{ gridTemplateRows: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
        {weeks.flat().map((day) => {
          const inMonth = day.getMonth() === anchor.getMonth();
          const today = now ? isSameDay(day, now) : false;
          const dayEvents = filterEvents(events, { from: day, to: addDays(day, 1) });
          return (
            <button
              key={day.toISOString()}
              onClick={() => onDayClick(day)}
              className={`flex min-h-24 flex-col gap-1 overflow-hidden border-b border-r border-line p-1.5 text-left transition first:border-l hover:bg-canvas/60 [&:nth-child(7n+1)]:border-l ${
                inMonth ? "" : "bg-canvas/40 text-muted"
              }`}
            >
              <span
                className={`grid size-6 place-items-center rounded-full text-xs ${today ? "bg-ink font-semibold text-white" : ""}`}
              >
                {day.getDate()}
              </span>
              {dayEvents.slice(0, MAX_PER_DAY).map((e) => {
                const c = EVENT_COLOR_CLASSES[e.color];
                return (
                  <span key={e.id} className={`truncate rounded-md px-1.5 py-0.5 text-[11px] ${c.card} ${c.ink}`}>
                    <span className="opacity-70">{formatTime(new Date(e.start))}</span> {e.title}
                  </span>
                );
              })}
              {dayEvents.length > MAX_PER_DAY && (
                <span className="px-1.5 text-[11px] text-muted">+{dayEvents.length - MAX_PER_DAY} more</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
