import { Boxes, FileCheck2, Package, Plane, Ship, Train, Truck, Warehouse } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { services } from "@/lib/site-content";

const icons: LucideIcon[] = [Ship, Plane, Train, Truck, FileCheck2, Warehouse, Boxes, Package];

const toneText: Record<string, string> = {
  sea: "text-sea",
  air: "text-air",
  rail: "text-rail",
  road: "text-road",
  gold: "text-gold",
};

const toneBar: Record<string, string> = {
  sea: "bg-sea",
  air: "bg-air",
  rail: "bg-rail",
  road: "bg-road",
  gold: "bg-gold",
};

export function Services() {
  return (
    <section id="services" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Services Overview"
          title="Every Mode. One Manifest."
          intro="End-to-end logistics across sea, air, rail and road — backed by customs expertise, warehousing and specialized project cargo handling."
        />

        {/* Bento: two large lead tiles, six compact tiles */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[i] ?? Ship;
            const large = i < 2;
            return (
              <Reveal
                as="li"
                key={service.title}
                delay={(i % 4) * 60}
                className={large ? "lg:col-span-2" : ""}
              >
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden border border-border bg-card transition-colors hover:border-gold ${
                    large ? "p-8 lg:p-10" : "p-7"
                  }`}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-0.5 ${toneBar[service.tone]} origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100`}
                  />
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center bg-secondary ${toneText[service.tone]}`}
                      >
                        <Icon className={large ? "h-6 w-6" : "h-5 w-5"} aria-hidden="true" />
                      </span>
                      <span className="display text-3xl text-border transition-colors group-hover:text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3
                      className={`display mt-6 text-foreground ${large ? "text-3xl" : "text-2xl"}`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`mt-3 leading-relaxed text-muted-foreground ${large ? "text-base" : "text-sm"}`}
                    >
                      {service.desc}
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
