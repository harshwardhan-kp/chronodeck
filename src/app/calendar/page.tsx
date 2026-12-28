import { Suspense } from "react";
import { CalendarView } from "@/components/calendar/calendar-view";

export default function CalendarPage() {
  return (
    <Suspense fallback={<div className="flex-1" aria-busy />}>
      <CalendarView />
    </Suspense>
  );
}
