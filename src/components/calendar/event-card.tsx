import type { CalendarEvent } from "@/lib/events";
import { formatTimeRange } from "@/lib/calendar/date";
import { EVENT_COLOR_CLASSES } from "./colors";
import { EventMenu } from "./event-menu";
import { HOUR_HEIGHT } from "./types";

export interface EventCardHandlers {
  onDuplicate: (event: CalendarEvent) => void;
  onDelete: (event: CalendarEvent) => void;
}

interface EventCardProps extends EventCardHandlers {
  event: CalendarEvent;
  startMin: number;
  endMin: number;
  lane: number;
  lanes: number;
}

/** A pastel event block positioned inside a day column of the time grid. */
export function EventCard({ event, startMin, endMin, lane, lanes, onDuplicate, onDelete }: EventCardProps) {
  const colors = EVENT_COLOR_CLASSES[event.color];
  const height = ((endMin - startMin) / 60) * HOUR_HEIGHT;
  const compact = height < 44;
  const range = formatTimeRange(new Date(event.start), new Date(event.end));

  return (
    <div
      className="group absolute px-0.5 hover:z-20 focus-within:z-20"
      style={{
        top: (startMin / 60) * HOUR_HEIGHT,
        height,
        left: `${(lane / lanes) * 100}%`,
        width: `${100 / lanes}%`,
      }}
    >
      <article
        aria-label={`${event.title}, ${range}`}
        className={`relative flex h-full flex-col overflow-hidden rounded-xl border px-2.5 ${compact ? "justify-center py-0.5" : "py-2"} ${colors.card} ${colors.ink}`}
      >
        {compact ? (
          <p className="truncate pr-6 text-xs">
            <span className="font-medium">{event.title}</span> <span className="text-xs font-normal">{range}</span>
          </p>
        ) : (
          <>
            <p className="truncate pr-6 text-[11px] opacity-75">{range}</p>
            <p className="mt-0.5 line-clamp-2 pr-2 text-[13px] font-medium leading-snug">{event.title}</p>
            {event.status === "confirmed" && height >= 72 && (
              <span className="mt-auto inline-flex w-fit items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 text-[10px] font-medium">
                <span className={`size-1.5 rounded-full ${colors.dot}`} /> Confirmed
              </span>
            )}
          </>
        )}
      </article>
      <EventMenu
        className={`absolute right-1.5 ${compact ? "top-1/2 -translate-y-1/2" : "top-1.5"} ${colors.ink} opacity-0 transition group-hover:opacity-100 focus-within:opacity-100`}
        onDuplicate={() => onDuplicate(event)}
        onDelete={() => onDelete(event)}
      />
    </div>
  );
}
