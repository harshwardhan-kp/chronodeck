"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Copy, MoreHorizontal, Trash2 } from "lucide-react";

interface EventMenuProps {
  onDuplicate: () => void;
  onDelete: () => void;
  className?: string;
}

/** The "..." button on an event card and its small dropdown. */
export function EventMenu({
  onDuplicate,
  onDelete,
  className = "",
}: EventMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    menuRef.current
      ?.querySelector<HTMLElement>('[role="menuitem"]')
      ?.focus();

    const closeOnOutsidePointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointerDown);
    };
  }, [open]);

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }

    // Let the browser move focus; the menu's onBlur handler closes it.
    if (event.key === "Tab") return;

    const items = Array.from(
      menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    );

    if (items.length === 0) return;

    const currentIndex = items.findIndex(
      (item) => item === document.activeElement,
    );

    let nextIndex: number;

    switch (event.key) {
      case "ArrowDown":
        nextIndex =
          currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
        break;
      case "ArrowUp":
        nextIndex =
          currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = items.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    items[nextIndex]?.focus();
  };

  const item =
    "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm hover:bg-canvas";

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      onClick={(event) => event.stopPropagation()}
    >
      <button
        ref={triggerRef}
        aria-label="Event options"
        aria-haspopup="menu"
        aria-expanded={open}
        // Keep focus in the open menu, so its onBlur doesn't close it just before this click toggles it.
        onMouseDown={(event) => open && event.preventDefault()}
        onClick={() => {
          setOpen((value) => !value);
          if (open) triggerRef.current?.focus();
        }}
        className="grid size-6 place-items-center rounded-md hover:bg-black/5"
      >
        <MoreHorizontal className="size-4" />
      </button>

      {open && (
        <div
          ref={menuRef}
          role="menu"
          onKeyDown={handleMenuKeyDown}
          onBlur={(event) => {
            const nextTarget = event.relatedTarget;

            if (
              !(nextTarget instanceof Node) ||
              !event.currentTarget.contains(nextTarget)
            ) {
              setOpen(false);
            }
          }}
          className="absolute right-0 top-7 z-30 w-36 rounded-xl border border-line bg-white p-1 text-ink shadow-lg"
        >
          <button
            role="menuitem"
            tabIndex={-1}
            className={item}
            onClick={() => (setOpen(false), triggerRef.current?.focus(), onDuplicate())}
          >
            <Copy className="size-3.5" /> Duplicate
          </button>
          <button
            role="menuitem"
            tabIndex={-1}
            className={`${item} text-red-600`}
            onClick={() => (setOpen(false), onDelete())}
          >
            <Trash2 className="size-3.5" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}
