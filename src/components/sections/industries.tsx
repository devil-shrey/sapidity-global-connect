import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { industries } from "@/lib/site-content";

export function Industries() {
  return (
    <section className="bg-navy py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Across Sectors, Across Supply Chains"
          intro="From automotive lines to windmill components, we build the routing around your industry's realities."
          onDark
          align="center"
        />

        <Reveal className="mt-12">
          <ul className="flex flex-wrap justify-center gap-3">
            {industries.map((industry) => (
              <li
                key={industry}
                className="rounded-full border border-navy-foreground/15 bg-navy-foreground/5 px-5 py-2.5 text-sm font-medium text-navy-foreground/90 transition-colors hover:border-gold hover:text-gold"
              >
                {industry}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
