import { CATEGORIES, type CalendarEvent, type CategoryId } from "@/lib/events";
import { EVENT_COLOR_CLASSES } from "./colors";

interface CategoryChipsProps {
  value: CategoryId | null;
  onChange: (value: CategoryId | null) => void;
  /** Events used for the counts (already filtered by range and search). */
  events: readonly CalendarEvent[];
}

export function CategoryChips({ value, onChange, events }: CategoryChipsProps) {
  const count = (id: CategoryId | null) => (id ? events.filter((e) => e.category === id).length : events.length);
  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition ${
      active ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-black/20"
    }`;

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
      <button className={chip(value === null)} aria-pressed={value === null} onClick={() => onChange(null)}>
        All <span className={value === null ? "text-white/60" : "text-muted"}>{count(null)}</span>
      </button>
      {CATEGORIES.map((c) => {
        const active = value === c.id;
        return (
          <button key={c.id} className={chip(active)} aria-pressed={active} onClick={() => onChange(active ? null : c.id)}>
            <span className={`size-2 rounded-full ${EVENT_COLOR_CLASSES[c.color].dot}`} />
            {c.label}
            <span className={active ? "text-white/60" : "text-muted"}>{count(c.id)}</span>
          </button>
        );
      })}
    </div>
  );
}
