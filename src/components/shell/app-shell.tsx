import type { ReactNode } from "react";
import { Sidebar } from "./sidebar";

/** Light-grey canvas, sidebar on the left, a white rounded card for the page. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full gap-3 p-3">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        {children}
      </main>
    </div>
  );
}
