import type { LucideIcon } from "lucide-react";

export function ComingSoon({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return (
    <div className="m-8 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-line p-12 text-center">
      <span className="grid size-12 place-items-center rounded-2xl bg-canvas">
        <Icon className="size-5 text-muted" strokeWidth={1.8} />
      </span>
      <h2 className="mt-4 font-display text-3xl">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-muted">{children}</p>
    </div>
  );
}
