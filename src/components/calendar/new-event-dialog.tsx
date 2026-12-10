"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { createEvent } from "@/lib/actions";
import { fromInputs, toDateInput, toTimeInput } from "@/lib/calendar/date";
import { CATEGORIES, EVENT_COLORS, getCategory, type CategoryId, type EventColor } from "@/lib/events";
import { EVENT_COLOR_CLASSES } from "./colors";

interface NewEventDialogProps {
  open: boolean;
  /** Prefilled start time; the end defaults to one hour later. */
  defaultStart: Date;
  onClose: () => void;
}

/** A modal form that creates an event through the createEvent action. */
export function NewEventDialog({ open, defaultStart, onClose }: NewEventDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // showModal moves focus to the first focusable element; start on the title.
      dialog.querySelector<HTMLInputElement>("#ev-title")?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-3xl border border-line bg-white p-0 text-ink shadow-2xl backdrop:bg-black/20 backdrop:backdrop-blur-[2px]"
    >
      {/* Remount the form each time so fields reset to the new defaults. */}
      {open && <EventForm key={defaultStart.getTime()} defaultStart={defaultStart} onDone={onClose} />}
    </dialog>
  );
}

function EventForm({ defaultStart, onDone }: { defaultStart: Date; onDone: () => void }) {
  const defaultEnd = new Date(defaultStart.getTime() + 60 * 60_000);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(toDateInput(defaultStart));
  const [startTime, setStartTime] = useState(toTimeInput(defaultStart));
  const [endTime, setEndTime] = useState(toTimeInput(defaultEnd));
  const [category, setCategory] = useState<CategoryId>("work");
  const [color, setColor] = useState<EventColor>(getCategory("work").color);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    try {
      await createEvent({
        title,
        start: fromInputs(date, startTime),
        end: fromInputs(date, endTime),
        category,
        color,
        status: confirmed ? "confirmed" : undefined,
      });
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the event");
    }
  }

  const field = "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none focus:border-ink/40";
  const label = "mb-1.5 block text-xs font-medium text-muted";

  return (
    <form onSubmit={submit} className="p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-display text-3xl leading-none">New event</h2>
        <button type="button" onClick={onDone} aria-label="Close" className="grid size-8 place-items-center rounded-full hover:bg-canvas">
          <X className="size-4" />
        </button>
      </div>

      <label className={label} htmlFor="ev-title">Title</label>
      <input id="ev-title" autoFocus required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Design review" className={field} />

      <div className="mt-4 grid grid-cols-[1.4fr_1fr_1fr] gap-2">
        <div>
          <label className={label} htmlFor="ev-date">Date</label>
          <input id="ev-date" type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="ev-start">Start</label>
          <input id="ev-start" type="time" required value={startTime} onChange={(e) => setStartTime(e.target.value)} className={field} />
        </div>
        <div>
          <label className={label} htmlFor="ev-end">End</label>
          <input id="ev-end" type="time" required value={endTime} onChange={(e) => setEndTime(e.target.value)} className={field} />
        </div>
      </div>

      <label className={`${label} mt-4`} htmlFor="ev-category">Category</label>
      <select
        id="ev-category"
        value={category}
        onChange={(e) => {
          const id = e.target.value as CategoryId;
          setCategory(id);
          setColor(getCategory(id).color);
        }}
        className={field}
      >
        {CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>{c.label}</option>
        ))}
      </select>

      <fieldset className="mt-4">
        <legend className={label}>Color</legend>
        <div className="flex gap-2">
          {EVENT_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={EVENT_COLOR_CLASSES[c].label}
              aria-pressed={color === c}
              onClick={() => setColor(c)}
              className={`size-8 rounded-full border-2 ${EVENT_COLOR_CLASSES[c].card} ${color === c ? "ring-2 ring-ink ring-offset-2" : ""}`}
            />
          ))}
        </div>
      </fieldset>

      <label className="mt-4 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="size-4 accent-black" />
        Mark as confirmed
      </label>

      {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={onDone} className="rounded-full px-4 py-2 text-sm hover:bg-canvas">Cancel</button>
        <button type="submit" className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-white hover:bg-black">Add event</button>
      </div>
    </form>
  );
}
