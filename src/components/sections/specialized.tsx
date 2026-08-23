import { Anchor, FileCheck2, HardHat, Warehouse } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { specialized } from "@/lib/site-content";

const icons: LucideIcon[] = [FileCheck2, Warehouse, HardHat, Anchor];

export function Specialized() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Specialized Services"
          title="Beyond the Basics"
          intro="Customs, warehousing, project cargo and break bulk — the specialist work that sets us apart."
        />

        <ul className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {specialized.map((item, i) => {
            const Icon = icons[i] ?? FileCheck2;
            return (
              <Reveal as="li" key={item.title} delay={i * 70}>
                <article className="group h-full bg-card p-8 transition-colors hover:bg-ink">
                  <span className="inline-flex h-12 w-12 items-center justify-center bg-ink text-gold transition-colors group-hover:bg-gold group-hover:text-accent-foreground">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="display mt-6 text-2xl text-foreground group-hover:text-ink-foreground">
                    {item.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm text-muted-foreground group-hover:text-ink-muted"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
