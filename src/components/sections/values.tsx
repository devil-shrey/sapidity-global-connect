import { Award, HeartHandshake, Lightbulb, ShieldCheck, Users } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { values } from "@/lib/site-content";

const icons = [ShieldCheck, Users, Award, Lightbulb, HeartHandshake];

export function Values() {
  return (
    <section id="values" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="What We Stand For"
          title="Core Values"
          intro="The principles that guide every engagement, every shipment, every relationship."
          align="center"
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            return (
              <Reveal as="li" key={value.title} delay={i * 70}>
                <article className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-foreground">{value.title}</h3>
                  <span className="mt-3 block h-px w-8 bg-gold transition-all duration-300 group-hover:w-14" />
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
