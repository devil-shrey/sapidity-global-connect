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

        {/* Staggered bento — first tile promoted to double width */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            const featured = i === 0;
            return (
              <Reveal
                as="li"
                key={value.title}
                delay={i * 70}
                className={featured ? "sm:col-span-2" : undefined}
              >
                <article
                  className={
                    featured
                      ? "grain group flex h-full flex-col justify-between bg-ink p-8"
                      : "group flex h-full flex-col justify-between border border-border bg-card p-7 transition-colors hover:border-gold"
                  }
                >
                  <div className="relative">
                    <span
                      className={
                        featured
                          ? "inline-flex h-12 w-12 items-center justify-center bg-gold text-accent-foreground"
                          : "inline-flex h-12 w-12 items-center justify-center bg-ink text-gold"
                      }
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3
                      className={
                        featured
                          ? "display mt-6 text-3xl text-ink-foreground"
                          : "display mt-6 text-2xl text-foreground"
                      }
                    >
                      {value.title}
                    </h3>
                    <span className="mt-4 block h-px w-10 bg-gold transition-all duration-300 group-hover:w-20" />
                    <p
                      className={
                        featured
                          ? "mt-4 text-base leading-relaxed text-ink-muted"
                          : "mt-4 text-sm leading-relaxed text-muted-foreground"
                      }
                    >
                      {value.desc}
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
