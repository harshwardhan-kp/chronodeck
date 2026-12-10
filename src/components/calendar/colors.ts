import type { EventColor } from "@/lib/events";

/** Tailwind classes per pastel. Class names are literal so Tailwind sees them. */
export const EVENT_COLOR_CLASSES: Record<EventColor, { card: string; ink: string; dot: string; label: string }> = {
  lavender: { card: "bg-lavender border-lavender-line", ink: "text-lavender-ink", dot: "bg-lavender-ink", label: "Lavender" },
  sky: { card: "bg-sky border-sky-line", ink: "text-sky-ink", dot: "bg-sky-ink", label: "Sky" },
  mint: { card: "bg-mint border-mint-line", ink: "text-mint-ink", dot: "bg-mint-ink", label: "Mint" },
  peach: { card: "bg-peach border-peach-line", ink: "text-peach-ink", dot: "bg-peach-ink", label: "Peach" },
  pink: { card: "bg-pink border-pink-line", ink: "text-pink-ink", dot: "bg-pink-ink", label: "Pink" },
};
