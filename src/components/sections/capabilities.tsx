import { Plane, Ship, Train, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { modes } from "@/lib/site-content";

const icons: LucideIcon[] = [Ship, Plane, Train, Truck];

const toneText: Record<string, string> = {
  sea: "text-sea",
  air: "text-air",
  rail: "text-rail",
  road: "text-road",
};

const toneBg: Record<string, string> = {
  sea: "bg-sea/12",
  air: "bg-air/12",
  rail: "bg-rail/12",
  road: "bg-road/12",
};

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-cream py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities in Detail"
          title="Our Logistics Services"
          intro="Sea · Air · Rail · Road — the four modes we move on, and what each one gives you."
        />

        <div className="mt-14 space-y-4">
          {modes.map((mode, i) => {
            const Icon = icons[i] ?? Ship;
            return (
              <Reveal key={mode.title} delay={40}>
                <article className="grid gap-8 border border-border bg-card p-7 transition-colors hover:border-gold lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)] lg:p-10">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`inline-flex h-14 w-14 items-center justify-center ${toneBg[mode.tone]} ${toneText[mode.tone]}`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="display text-4xl text-border">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="display mt-6 text-3xl text-foreground">{mode.title}</h3>
                    <span className="mt-4 block h-px w-12 bg-gold" />
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {mode.intro}
                    </p>
                  </div>

                  <div>
                    <p className="eyebrow text-muted-foreground">What&apos;s Included</p>
                    <ul className="mt-4 space-y-2.5">
                      {mode.included.map((item) => (
                        <li key={item} className="flex gap-3 text-sm text-foreground">
                          <span className="mt-2 h-px w-4 shrink-0 bg-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:border-l lg:border-border lg:pl-8">
                    <p className="eyebrow text-muted-foreground">Key Benefits</p>
                    <ul className="mt-4 space-y-2.5">
                      {mode.benefits.map((item) => (
                        <li key={item} className="flex gap-3 text-sm text-foreground">
                          <span className="mt-2 h-px w-4 shrink-0 bg-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
