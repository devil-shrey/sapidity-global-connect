import { Cpu, Globe2, HeartHandshake, IndianRupee, Route, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { differentiators } from "@/lib/site-content";

const icons: LucideIcon[] = [Globe2, Users, Cpu, IndianRupee, HeartHandshake, Route];

export function WhyUs() {
  return (
    <section id="why-us" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Sapidity"
          title="A partner built for global trade"
          intro="Six reasons manufacturers, exporters, importers and project companies keep their cargo with us."
        />

        <ul className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, i) => {
            const Icon = icons[i] ?? Globe2;
            return (
              <Reveal as="li" key={item.title} delay={(i % 3) * 70}>
                <article className="flex h-full items-start gap-5 bg-card p-7 transition-colors hover:bg-secondary">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center bg-gold/15 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="display text-2xl text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
