import { formatTime, minutesSinceMidnight } from "@/lib/calendar/date";
import { HOUR_HEIGHT } from "./types";

/**
 * The current-time line across the grid, with a time pill in the hour
 * gutter. `todayIndex` is the column of today, which gets a stronger line.
 */
export function NowLine({ now, todayIndex, columns }: { now: Date; todayIndex: number; columns: number }) {
  const top = (minutesSinceMidnight(now) / 60) * HOUR_HEIGHT;
  return (
    <div className="pointer-events-none absolute inset-x-0 z-10" style={{ top }} aria-hidden>
      <span className="absolute left-1 -translate-y-1/2 rounded-full bg-ink px-1.5 py-0.5 text-[10px] font-medium text-white">
        {formatTime(now)}
      </span>
      <div className="absolute left-14 right-0 border-t border-ink/20" />
      <div
        className="absolute border-t-2 border-ink"
        style={{
          left: `calc(3.5rem + (100% - 3.5rem) * ${todayIndex / columns})`,
          width: `calc((100% - 3.5rem) / ${columns})`,
          top: -1,
        }}
      >
        <span className="absolute -left-1 -top-[5px] size-2 rounded-full bg-ink" />
      </div>
    </div>
  );
}
