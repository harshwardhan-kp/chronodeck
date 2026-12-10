import { CALENDAR_VIEWS, type CalendarViewMode } from "./types";

const LABELS: Record<CalendarViewMode, string> = { day: "Day", week: "Week", month: "Month" };

export function ViewToggle({ value, onChange }: { value: CalendarViewMode; onChange: (v: CalendarViewMode) => void }) {
  return (
    <div role="tablist" aria-label="Calendar view" className="inline-flex rounded-full bg-canvas p-1">
      {CALENDAR_VIEWS.map((v) => (
        <button
          key={v}
          role="tab"
          aria-selected={value === v}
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
