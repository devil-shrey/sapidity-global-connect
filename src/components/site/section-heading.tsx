import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  onDark = false,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  onDark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "eyebrow flex items-center gap-3 text-gold",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-10 bg-gold" />
        {eyebrow}
        <span className={cn("h-px w-10 bg-gold", align === "left" && "hidden")} />
      </p>
      <h2
        className={cn(
          "display mt-5 text-4xl sm:text-5xl lg:text-[3.6rem]",
          onDark ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            onDark ? "text-ink-muted" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
