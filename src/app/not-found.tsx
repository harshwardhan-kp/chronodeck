import Link from "next/link";
import { PageHeader } from "@/components/shell/page-header";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" />

      <section className="/* copy the card classes from ComingSoon */">
        <p className="text-muted">
          We couldn’t find the page you’re looking for.
        </p>

        <Link
          href="/calendar"
          className="/* copy the button classes from an existing page */"
        >
          Back to calendar
        </Link>
      </section>
    </>
  );
}