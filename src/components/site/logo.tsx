import mark from "@/assets/sapidity-mark.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-ink">
        <img
          src={mark.url}
          alt=""
          aria-hidden="true"
          width={44}
          height={44}
          className="h-11 w-11 object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "display text-2xl tracking-[0.2em]",
            onDark ? "text-ink-foreground" : "text-foreground",
          )}
        >
          Sapidity
        </span>
        <span
          className={cn(
            "mt-1.5 text-[0.55rem] font-medium tracking-[0.24em] uppercase",
            onDark ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          Services &amp; Technologies
        </span>
      </span>
    </span>
  );
}
