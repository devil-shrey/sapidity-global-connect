import {
  Boxes,
  FileCheck2,
  Package,
  Plane,
  Ship,
  Train,
  Truck,
  Warehouse,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { services } from "@/lib/site-content";

const icons: LucideIcon[] = [Ship, Plane, Train, Truck, FileCheck2, Warehouse, Boxes, Package];

const toneBar: Record<string, string> = {
  sea: "bg-sea",
  air: "bg-air",
  rail: "bg-rail",
  road: "bg-road",
  gold: "bg-gold",
};

const toneText: Record<string, string> = {
  sea: "text-sea",
  air: "text-air",
  rail: "text-rail",
  road: "text-road",
  gold: "text-gold",
};

export function Services() {
  return (
    <section id="services" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Services Overview"
          title="Every Mode. One Manifest."
          intro="End-to-end logistics across sea, air, rail and road — backed by customs expertise, warehousing and specialized project cargo handling. Each service, like each container we move, carries its own specialty."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = icons[i] ?? Package;
            return (
              <Reveal as="li" key={service.title} delay={(i % 4) * 70}>
                <article className="h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className={`block h-1 w-full ${toneBar[service.tone]}`} />
                  <div className="p-6">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary ${toneText[service.tone]}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-base font-bold text-foreground">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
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
