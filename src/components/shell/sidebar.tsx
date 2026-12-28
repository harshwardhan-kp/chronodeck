"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./nav-items";
import { Logo } from "./logo";
import { MiniCalendar } from "./mini-calendar";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-56 shrink-0 flex-col px-2 py-3 md:flex">
      <Link href="/calendar" className="mb-8 flex items-center gap-2.5 px-2">
        <Logo />
        <span className="font-display text-2xl leading-none tracking-tight">Chronodeck</span>
      </Link>

      <p className="mb-2 px-3 text-xs font-medium text-muted">Workspace</p>
      <nav className="flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ href, label, icon: Icon, comingSoon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${
                active ? "bg-white font-medium text-ink shadow-sm" : "text-muted hover:bg-white/60 hover:text-ink"
              }`}
            >
              <Icon className="size-4" strokeWidth={1.8} />
              <span className="flex-1">{label}</span>
              {comingSoon && (
                <span className="rounded-full bg-black/5 px-1.5 py-0.5 text-[10px] font-medium text-muted">Soon</span>
              )}
            </Link>
          );
        })}
      </nav>

      <MiniCalendar />

      <div className="mt-auto px-3 text-xs leading-relaxed text-muted">
        Open source ·{" "}
        <a
          href="https://github.com/harshwardhan-kp/chronodeck"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-black/20 underline-offset-2 hover:text-ink"
        >
          GitHub
        </a>
      </div>
    </aside>
  );
}
