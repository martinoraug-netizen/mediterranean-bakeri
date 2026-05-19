import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3"
      aria-label="Mediterranean Bakeri — til forsiden"
    >
      <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-cocoa-700 text-sand-100 shadow-soft transition-transform duration-300 group-hover:rotate-[8deg]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <ellipse cx="16" cy="17" rx="10" ry="6" fill="#E4B252" />
          <path
            d="M9 17c1.5-1.5 3-1.5 3.5 0M14 17c1-1.5 2.5-1.5 3.5 0M19 17c1-1.5 2.5-1.5 3.5 0"
            stroke="#553D2A"
            strokeWidth="0.9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M4 23c2-1 3-3 3-5M28 23c-2-1-3-3-3-5"
            stroke="#E4B252"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] tracking-tight text-cocoa-700 dark:text-cream-100">
            Mediterranean
          </span>
          <span className="text-[0.7rem] uppercase tracking-[0.32em] text-terracotta-500 dark:text-terracotta-300">
            Bakeri
          </span>
        </span>
      )}
    </Link>
  );
}
