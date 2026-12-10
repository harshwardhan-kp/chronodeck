export function Logo() {
  return (
    <span className="grid size-8 place-items-center rounded-xl bg-ink text-white" aria-hidden>
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="3.5" y="5" width="17" height="15" rx="3.5" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
        <path d="M12 13.5v2.5l1.6 1" />
      </svg>
    </span>
  );
}
