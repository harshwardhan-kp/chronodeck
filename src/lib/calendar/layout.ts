import type { CalendarEvent } from "@/lib/events";
import { addDays, startOfDay } from "./date";

export interface PositionedEvent {
  event: CalendarEvent;
  /** Minutes from the start of the day, clipped to the day. */
  startMin: number;
  endMin: number;
  /** Column inside its overlap group, and how many columns the group has. */
  lane: number;
  lanes: number;
}

const MIN_DURATION = 15;

/**
 * Lays out one day's timed events so overlapping ones sit side by side.
 * Events are grouped into clusters that overlap transitively; each cluster
 * is split into as many lanes as it needs.
 */
export function layoutDay(events: readonly CalendarEvent[], day: Date): PositionedEvent[] {
  const dayStart = startOfDay(day).getTime();
  const dayEnd = addDays(startOfDay(day), 1).getTime();

  const items = events
    .map((event) => {
      const s = Math.max(new Date(event.start).getTime(), dayStart);
      const e = Math.min(new Date(event.end).getTime(), dayEnd);
      return { event, s, e };
    })
    .filter(({ s, e }) => e > s)
    .sort((a, b) => a.s - b.s || b.e - a.e)
    .map(({ event, s, e }) => {
      const startMin = Math.round((s - dayStart) / 60_000);
      const endMin = Math.max(Math.round((e - dayStart) / 60_000), startMin + MIN_DURATION);
      return { event, startMin, endMin, lane: 0, lanes: 1 };
    });

  const result: PositionedEvent[] = [];
  let cluster: PositionedEvent[] = [];
  let laneEnds: number[] = [];
  let clusterEnd = -1;

  const flush = () => {
    cluster.forEach((p) => (p.lanes = laneEnds.length));
    result.push(...cluster);
    cluster = [];
    laneEnds = [];
  };

  for (const item of items) {
    if (item.startMin >= clusterEnd && cluster.length) flush();
    let lane = laneEnds.findIndex((end) => end <= item.startMin);
    if (lane === -1) lane = laneEnds.push(0) - 1;
    laneEnds[lane] = item.endMin;
    item.lane = lane;
    cluster.push(item);
    clusterEnd = Math.max(clusterEnd, item.endMin);
  }
  if (cluster.length) flush();
  return result;
}
