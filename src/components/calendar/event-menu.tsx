"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, MoreHorizontal, Trash2 } from "lucide-react";

interface EventMenuProps {
  onDuplicate: () => void;
  onDelete: () => void;
  className?: string;
}

/** The "..." button on an event card and its small dropdown. */
export function EventMenu({ onDuplicate, onDelete, className = "" }: EventMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const item = "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm hover:bg-canvas";

  return (
    <div ref={ref} className={`relative ${className}`} onClick={(e) => e.stopPropagation()}>
      <button
        aria-label="Event options"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="grid size-6 place-items-center rounded-md hover:bg-black/5"
      >
        <MoreHorizontal className="size-4" />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 top-7 z-30 w-36 rounded-xl border border-line bg-white p-1 text-ink shadow-lg">
          <button role="menuitem" className={item} onClick={() => (setOpen(false), onDuplicate())}>
            <Copy className="size-3.5" /> Duplicate
          </button>
          <button role="menuitem" className={`${item} text-red-600`} onClick={() => (setOpen(false), onDelete())}>
            <Trash2 className="size-3.5" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}
