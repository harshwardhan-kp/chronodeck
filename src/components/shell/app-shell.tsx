import type { ReactNode } from "react";
import { MobileNav } from "./mobile-nav";
import { Sidebar } from "./sidebar";

/** Light-grey canvas, sidebar on the left, a white rounded card for the page. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full flex-col gap-2 p-2 md:flex-row md:gap-3 md:p-3">
      <MobileNav />
      <Sidebar />
      <main className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        {children}
      </main>
    </div>
  );
}
