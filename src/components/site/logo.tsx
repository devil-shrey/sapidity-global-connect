import mark from "@/assets/sapidity-mark.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <img
        src={mark.url}
        alt=""
        aria-hidden="true"
        width={40}
        height={40}
        className="h-9 w-9 shrink-0 object-contain"
      />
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
