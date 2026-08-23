import { Anchor, FileCheck2, HardHat, Warehouse } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { specialized } from "@/lib/site-content";

const icons: LucideIcon[] = [FileCheck2, Warehouse, HardHat, Anchor];

export function Specialized() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Specialized Services"
          title="Beyond the Basics"
          intro="Customs, warehousing, project cargo and break bulk — the specialist work that sets us apart."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {specialized.map((item, i) => {
            const Icon = icons[i] ?? FileCheck2;
            return (
              <Reveal as="li" key={item.title} delay={i * 70}>
                <article className="h-full rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{item.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm text-muted-foreground">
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
