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
      <p className="eyebrow flex items-center gap-3 text-gold">
        <span className={cn("h-px w-8 bg-gold", align === "center" && "hidden")} />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl md:text-[2.6rem]",
          onDark ? "text-navy-foreground" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            onDark ? "text-navy-muted" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
