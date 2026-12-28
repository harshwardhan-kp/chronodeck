"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import { useEvents } from "@/hooks/use-events";
import { useNow } from "@/hooks/use-now";
import { createEvent, deleteEvent } from "@/lib/actions";
import { addDays, addMonths, monthGrid, parseDateInput, startOfDay, toDateInput, weekDays, formatWeekRange } from "@/lib/calendar/date";
import { filterEvents, type CalendarEvent, type CategoryId } from "@/lib/events";
import { PageHeader } from "@/components/shell/page-header";
import { CategoryChips } from "./category-chips";
import { MonthGrid } from "./month-grid";
import { NewEventDialog } from "./new-event-dialog";
import { TimeGrid } from "./time-grid";
import { CALENDAR_VIEWS, type CalendarViewMode } from "./types";
import { ViewToggle } from "./view-toggle";

const SUBTITLES: Record<CalendarViewMode, string> = {
  day: "Day at a glance.",
  week: "Week at a glance.",
  month: "Month at a glance.",
};

/** The Calendar page: header, toolbar, category chips and the active view. */
export function CalendarView() {
  const allEvents = useEvents();
  const nowMs = useNow();
  const now = useMemo(() => (nowMs === null ? null : new Date(nowMs)), [nowMs]);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const viewParam = searchParams.get("view");
  const view: CalendarViewMode =
    viewParam && (CALENDAR_VIEWS as readonly string[]).includes(viewParam) ? (viewParam as CalendarViewMode) : "week";
  const dateParam = useMemo(() => parseDateInput(searchParams.get("date")), [searchParams]);

  const [category, setCategory] = useState<CategoryId | null>(null);
  const [query, setQuery] = useState("");
  const [dialogStart, setDialogStart] = useState<Date | null>(null);

  const anchor = dateParam ?? (now ? startOfDay(now) : null);

  const updateParams = (nextView: CalendarViewMode, nextDate: Date | null) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("view", nextView);
    if (nextDate) {
      params.set("date", toDateInput(nextDate));
    } else {
      params.delete("date");
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Visible days and range for the current view.
  const range = useMemo(() => {
    if (!anchor) return null;
    if (view === "day") return { days: [anchor], label: anchor.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" }) };
    if (view === "week") {
      const days = weekDays(anchor);
      return { days, label: formatWeekRange(days) };
    }
    const days = monthGrid(anchor).flat();
    return { days, label: anchor.toLocaleDateString(undefined, { month: "long", year: "numeric" }) };
  }, [anchor, view]);

  const inRange = useMemo(
    () => (range ? filterEvents(allEvents, { from: range.days[0], to: addDays(range.days[range.days.length - 1], 1), query }) : []),
    [allEvents, range, query],
  );
  const visible = useMemo(() => filterEvents(inRange, { category: category ?? undefined }), [inRange, category]);

  const step = (dir: 1 | -1) => {
    if (!anchor) return;
    updateParams(view, view === "month" ? addMonths(anchor, dir) : addDays(anchor, view === "week" ? 7 * dir : dir));
  };

  const openNew = (start?: Date) => {
    if (start) return setDialogStart(start);
    const base = now ? new Date(now) : new Date(2000, 0, 1);
    base.setHours(base.getHours() + 1, 0, 0, 0);
    // Keep the default on the day being viewed.
    if (anchor) base.setFullYear(anchor.getFullYear(), anchor.getMonth(), anchor.getDate());
    setDialogStart(base);
  };

  const handlers = {
    onDuplicate: (e: CalendarEvent) => {
      void createEvent({ title: e.title, start: e.start, end: e.end, category: e.category, color: e.color, status: e.status, notes: e.notes });
    },
    onDelete: (e: CalendarEvent) => {
      void deleteEvent(e.id);
    },
  };

  return (
    <>
      <PageHeader
        breadcrumb={["Workspace", "Calendar"]}
        title="Calendar"
        subtitle={SUBTITLES[view]}
        actions={
          <>
            <label className="relative">
              <span className="sr-only">Search events</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events"
                className="h-10 w-56 rounded-full border border-line bg-white pl-9 pr-4 text-sm outline-none placeholder:text-muted focus:border-ink/30"
              />
            </label>
            <button
              onClick={() => openNew()}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium text-white transition hover:bg-black"
            >
              <Plus className="size-4" /> New
            </button>
          </>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 px-8 pb-4 pt-6">
        <div className="flex items-center gap-3">
          <ViewToggle value={view} onChange={(v) => updateParams(v, dateParam)} />
          <div className="flex items-center gap-1">
            <button aria-label="Previous" onClick={() => step(-1)} className="grid size-8 place-items-center rounded-full hover:bg-canvas">
              <ChevronLeft className="size-4" />
            </button>
            <button aria-label="Next" onClick={() => step(1)} className="grid size-8 place-items-center rounded-full hover:bg-canvas">
              <ChevronRight className="size-4" />
            </button>
          </div>
          <span className="text-sm font-medium" aria-live="polite">{range?.label}</span>
          <button
            onClick={() => updateParams(view, now ? startOfDay(now) : null)}
            className="rounded-full border border-line px-3 py-1 text-xs hover:bg-canvas"
          >
            Today
          </button>
        </div>
        <CategoryChips value={category} onChange={setCategory} events={inRange} />
      </div>

      <div className="flex min-h-0 flex-1 flex-col border-t border-line">
        {!anchor || !range ? (
          <div className="flex-1" aria-busy />
        ) : view === "month" ? (
          <MonthGrid anchor={anchor} events={visible} now={now} onDayClick={(d) => updateParams("day", d)} />
        ) : (
          <TimeGrid
            days={range.days}
            events={visible}
            now={now}
            onSlotClick={(day, hour) => {
              const start = new Date(day);
              start.setHours(hour, 0, 0, 0);
              openNew(start);
            }}
            {...handlers}
          />
        )}
      </div>

      <NewEventDialog open={dialogStart !== null} defaultStart={dialogStart ?? new Date(0)} onClose={() => setDialogStart(null)} />
    </>
  );
}
