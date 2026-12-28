"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { NAV_ITEMS } from "./nav-items";

/** Slim mobile top bar and modal navigation sheet shown below the `md` breakpoint. */
export function MobileNav() {
  const pathname = usePathname();
  const menuId = useId();
  const [open, setOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const restoreFocusRef = useRef(false);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (open) setOpen(false);
  }

  const close = (restoreFocus: boolean) => {
    restoreFocusRef.current = restoreFocus;
    setOpen(false);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      firstLinkRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        triggerRef.current?.focus();
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open]);

  return (
    <>
      <header className="flex items-center justify-between px-1 py-0.5 md:hidden">
        <Link
          href="/calendar"
          className="flex items-center gap-2 rounded-xl px-1 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
        >
          <Logo />
          <span className="font-display text-2xl leading-none tracking-tight">Chronodeck</span>
        </Link>

        <button
          ref={triggerRef}
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => (open ? close(true) : setOpen(true))}
          className="grid size-9 shrink-0 place-items-center rounded-xl text-ink transition-colors hover:bg-white/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
        >
          {open ? <X className="size-5" strokeWidth={1.8} /> : <Menu className="size-5" strokeWidth={1.8} />}
        </button>
      </header>

      <dialog
        ref={dialogRef}
        id={menuId}
        aria-label="Navigation menu"
        onCancel={(e) => {
          e.preventDefault();
          close(true);
        }}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialogRef.current && close(true)}
        className="mx-2 mt-2 mb-auto w-[calc(100vw-1rem)] max-w-none rounded-3xl border border-line bg-canvas p-0 text-ink shadow-2xl backdrop:bg-black/20 backdrop:backdrop-blur-[2px] md:hidden"
      >
        <div className="p-4">
          <div className="mb-4 flex items-center justify-between">
            <Link
              href="/calendar"
              onClick={() => close(false)}
              className="flex items-center gap-2 rounded-xl px-1 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
            >
              <Logo />
              <span className="font-display text-2xl leading-none tracking-tight">Chronodeck</span>
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => close(true)}
              className="grid size-9 shrink-0 place-items-center rounded-xl text-muted transition-colors hover:bg-white/60 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
            >
              <X className="size-5" strokeWidth={1.8} />
            </button>
          </div>

          <p className="mb-2 px-3 text-xs font-medium text-muted">Workspace</p>
          <nav aria-label="Primary" className="flex flex-col gap-0.5">
            {NAV_ITEMS.map(({ href, label, icon: Icon, comingSoon }, i) => {
              const active = pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={href}
                  onClick={() => close(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/40 ${
                    active ? "bg-white font-medium text-ink shadow-sm" : "text-muted hover:bg-white/60 hover:text-ink"
                  }`}
                >
                  <Icon className="size-4 shrink-0" strokeWidth={1.8} />
                  <span className="flex-1">{label}</span>
                  {comingSoon && (
                    <span className="rounded-full bg-black/5 px-1.5 py-0.5 text-[10px] font-medium text-muted">Soon</span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </dialog>
    </>
  );
}

