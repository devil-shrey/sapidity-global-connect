import { Check, Compass, Target } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { company, objectives } from "@/lib/site-content";

export function About() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Welcome" title="About Sapidity" />
            <Reveal delay={80} className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Sapidity Services &amp; Technology Pvt Ltd is a professionally managed logistics
                organization delivering comprehensive transportation and supply chain solutions
                across domestic and international markets. With a customer-centric approach and a
                strong global network, we move cargo seamlessly through sea, air, rail and road
                transportation — ensuring efficiency, transparency and cost optimization at every
                step.
              </p>
              <p>
                We are engaged in freight forwarding, transportation, customs brokerage and
                integrated logistics, serving manufacturers, exporters, importers, traders, project
                companies and multinational organizations. Our experienced team understands the
                complexities of global trade and delivers customized solutions that ensure timely
                delivery, regulatory compliance and complete cargo visibility.
              </p>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6">
            <Reveal delay={60}>
              <article className="rounded-2xl border border-border bg-card p-7 shadow-soft">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/12 text-gold">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-foreground">Mission</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  To provide world-class logistics and freight forwarding solutions that connect
                  businesses globally through innovation, operational excellence and
                  customer-centric services.
                </p>
              </article>
            </Reveal>
            <Reveal delay={140}>
              <article className="rounded-2xl border border-border bg-card p-7 shadow-soft">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gold/12 text-gold">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-foreground">Vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  To become a globally recognized logistics company known for reliability,
                  innovation and excellence in supply chain management — enabling businesses to
                  expand globally without logistical barriers.
                </p>
              </article>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16">
          <div className="overflow-hidden rounded-3xl bg-navy p-8 sm:p-12">
            <p className="eyebrow text-gold">Our Promise</p>
            <p className="mt-4 max-w-3xl text-2xl leading-snug font-bold text-navy-foreground sm:text-3xl">
              “{company.promise}”
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "Faster",
                  desc: "Optimized routings and proactive coordination across all four modes.",
                },
                {
                  title: "Safer",
                  desc: "Compliant documentation, careful handling and full-cycle accountability.",
                },
                {
                  title: "Smarter",
                  desc: "Digitized processes with 360° visibility from pickup to final delivery.",
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-gold/40 pt-4">
                  <h3 className="text-base font-semibold text-navy-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-16">
          <Reveal>
            <h3 className="text-xl font-bold text-foreground">Our Objectives</h3>
          </Reveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {objectives.map((objective, i) => (
              <Reveal as="li" key={objective} delay={i * 60}>
                <div className="flex h-full items-start gap-3 rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-soft">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed text-foreground">{objective}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
