import Link from "next/link";
import { PageHeader } from "@/components/shell/page-header";

export default function NotFound() {
  return (
    <>
      <PageHeader breadcrumb={["Workspace", "Not found"]} title="Page not found" />
      <section className="m-8 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-line p-12 text-center">
        <p className="max-w-md text-sm text-muted">We couldn’t find the page you’re looking for.</p>
        <Link
          href="/calendar"
          className="mt-4 inline-flex h-10 items-center rounded-full bg-ink px-4 text-sm font-medium text-white transition hover:bg-black"
        >
          Back to calendar
        </Link>
      </section>
    </>
  );
}
