import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { industries } from "@/lib/site-content";

export function Industries() {
  return (
    <section className="grain relative overflow-hidden bg-ink py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Across Sectors, Across Supply Chains"
          intro="From automotive lines to windmill components, we build the routing around your industry's realities."
          onDark
          align="center"
        />

        <Reveal className="mt-14">
          <ul className="grid gap-px border border-ink-foreground/15 bg-ink-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, i) => (
              <li
                key={industry}
                className="group flex items-baseline gap-4 bg-ink px-6 py-6 transition-colors hover:bg-gold"
              >
                <span className="display text-sm text-gold group-hover:text-accent-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium tracking-wide text-ink-foreground/90 group-hover:text-accent-foreground">
                  {industry}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
