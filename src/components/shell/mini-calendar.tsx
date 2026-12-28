"use client";

import { Suspense, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNow } from "@/hooks/use-now";
import { addMonths, isSameDay, monthGrid, parseDateInput, startOfMonth, toDateInput } from "@/lib/calendar/date";

const PLACEHOLDER = <div className="mt-5 h-[231px] rounded-2xl border border-line bg-white/75 p-2.5" aria-busy="true" />;

function MiniCalendarInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const nowMs = useNow();
  const now = useMemo(() => (nowMs === null ? null : new Date(nowMs)), [nowMs]);

  const rawDateParam = pathname === "/calendar" ? searchParams.get("date") : null;
  const selectedDate = useMemo(() => parseDateInput(rawDateParam), [rawDateParam]);
  const selectedKey = selectedDate ? toDateInput(selectedDate) : null;

  const [prevSelectedKey, setPrevSelectedKey] = useState<string | null>(selectedKey);
  const [monthState, setMonthState] = useState<Date | null>(() =>
    selectedDate ? startOfMonth(selectedDate) : null,
  );

  // Sync the displayed month whenever the URL's selected date changes.
  if (selectedKey !== prevSelectedKey) {
    setPrevSelectedKey(selectedKey);
    setMonthState(selectedDate ? startOfMonth(selectedDate) : null);
  }

  const displayMonth = useMemo(() => monthState ?? (now ? startOfMonth(now) : null), [monthState, now]);

  if (!displayMonth) return PLACEHOLDER;

  const weeks = monthGrid(displayMonth);
  const monthLabel = displayMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  return (
    <section aria-label="Mini calendar" className="mt-5 rounded-2xl border border-line bg-white/75 p-2.5">
      <div className="mb-2 flex items-center justify-between gap-1 pl-1">
        <span className="truncate text-xs font-medium text-ink" aria-live="polite">
          {monthLabel}
        </span>
        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => setMonthState(addMonths(displayMonth, -1))}
            className="grid size-6 place-items-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
          >
            <ChevronLeft className="size-3.5" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => setMonthState(addMonths(displayMonth, 1))}
            className="grid size-6 place-items-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center">
        {weeks[0].map((day) => (
          <span key={toDateInput(day)} className="py-1 text-[10px] font-medium text-muted">
            {day.toLocaleDateString(undefined, { weekday: "narrow" })}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 grid-rows-6 gap-y-0.5">
        {weeks.flat().map((day) => {
          const inMonth = day.getMonth() === displayMonth.getMonth();
          const today = now ? isSameDay(day, now) : false;
          const selected = selectedDate ? isSameDay(day, selectedDate) : false;
          const dateParam = toDateInput(day);

          const tone =
            today && selected
              ? "bg-ink font-semibold text-white ring-2 ring-lavender-ink/50 ring-offset-1 ring-offset-white hover:bg-black"
              : today
                ? "bg-ink font-semibold text-white hover:bg-black"
                : selected
                  ? "bg-lavender font-semibold text-lavender-ink ring-1 ring-lavender-line hover:bg-lavender"
                  : inMonth
                    ? "text-ink hover:bg-canvas"
                    : "text-muted/45 hover:bg-canvas hover:text-muted";

          return (
            <button
              key={dateParam}
              type="button"
              onClick={() => router.push(`/calendar?view=day&date=${dateParam}`)}
              aria-label={day.toLocaleDateString(undefined, {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
              aria-pressed={selected}
              aria-current={today ? "date" : undefined}
              className={`mx-auto grid size-6 place-items-center rounded-full text-[11px] tabular-nums transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 ${tone}`}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** Compact month picker in the sidebar for jumping to any day in day view. */
export function MiniCalendar() {
  return (
    <Suspense fallback={PLACEHOLDER}>
      <MiniCalendarInner />
    </Suspense>
  );
}
