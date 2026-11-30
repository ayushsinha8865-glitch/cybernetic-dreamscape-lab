import { useId } from "react";

export function Logo({ className = "" }: { className?: string }) {
  const gradientId = useId();
  return (
    <a href="#home" className={`group flex items-center gap-2.5 ${className}`} aria-label="CYBERNEX home">
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0 transition-transform duration-500 group-hover:rotate-[60deg]" aria-hidden>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--cyan)" />
            <stop offset="1" stopColor="var(--violet)" />
          </linearGradient>
        </defs>
        <path d="M32 6 54 19v26L32 58 10 45V19z" fill="none" stroke={`url(#${gradientId})`} strokeWidth="3.5" />
        <path d="M40 24a10 10 0 1 0 0 16" fill="none" stroke="var(--cyan)" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="32" cy="32" r="3" fill="var(--violet)" />
      </svg>
      <span className="font-display text-lg font-bold tracking-[0.25em]">
        CYBER<span className="text-neon">NEX</span>
      </span>
    </a>
  );
}
