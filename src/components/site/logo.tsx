import { cn } from "@/lib/utils";

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-8 w-8 shrink-0 text-gold"
        fill="none"
      >
        <path
          d="M3 20.5c6.2-.4 11-3 14.4-7.9C20.1 8.7 24.2 6 29 5.5c-1 6.6-4 11.6-9.2 15-4.1 2.7-9.7 3.9-16.8 4z"
          fill="currentColor"
          opacity="0.95"
        />
        <path
          d="M6.5 26.5c5.6-.3 10.2-1.8 13.8-4.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-lg font-extrabold tracking-[0.22em]",
            onDark ? "text-navy-foreground" : "text-foreground",
          )}
        >
          SAPIDITY
        </span>
        <span
          className={cn(
            "mt-1 text-[0.55rem] font-medium tracking-[0.2em] uppercase",
            onDark ? "text-navy-muted" : "text-muted-foreground",
          )}
        >
          Services &amp; Technologies
        </span>
      </span>
    </span>
  );
}
