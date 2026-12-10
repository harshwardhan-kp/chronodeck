import type { KeyboardEvent } from "react";
import { CALENDAR_VIEWS, type CalendarViewMode } from "./types";

const LABELS: Record<CalendarViewMode, string> = { day: "Day", week: "Week", month: "Month" };

export function ViewToggle({ value, onChange }: { value: CalendarViewMode; onChange: (v: CalendarViewMode) => void }) {
  // Roving tabindex: only the selected tab is in the Tab order; arrow keys move between tabs.
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = CALENDAR_VIEWS.length - 1;
    const current = CALENDAR_VIEWS.indexOf(value);
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = current === 0 ? last : current - 1;
        break;
      case "ArrowRight":
        next = current === last ? 0 : current + 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    onChange(CALENDAR_VIEWS[next]);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label="Calendar view"
      onKeyDown={handleKeyDown}
      className="inline-flex rounded-full bg-canvas p-1"
    >
      {CALENDAR_VIEWS.map((v) => (
        <button
          key={v}
          role="tab"
          aria-selected={value === v}
          tabIndex={value === v ? 0 : -1}
          onClick={() => onChange(v)}
          className={`rounded-full px-4 py-1.5 text-sm transition ${
            value === v ? "bg-white font-medium text-ink shadow-sm" : "text-muted hover:text-ink"
          }`}
        >
          {LABELS[v]}
        </button>
      ))}
    </div>
  );
}
