import heroRoutes from "@/assets/hero-routes.jpg";
import { company, heroStats } from "@/lib/site-content";

const pills = ["Freight Forwarding", "Shipping", "Customs Brokerage", "Supply Chain"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink">
      {/* Masked route graphic panel — right side on desktop, full bleed on mobile */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]">
        <img
          src={heroRoutes}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1088}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover opacity-70 lg:opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, var(--ink) 0%, color-mix(in oklab, var(--ink) 62%, transparent) 45%, transparent 100%)",
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--ink) 70%, transparent) 0%, transparent 35%, color-mix(in oklab, var(--ink) 75%, transparent) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-24 pb-20 sm:pt-28 lg:px-8 lg:pt-32 lg:pb-24">

        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-10 bg-gold" />
            Pune, India · Est. Global Trade Expertise
          </p>

          <h1 className="display mt-7 text-[3.4rem] text-ink-foreground sm:text-7xl lg:text-[6.2rem]">
            Delivering excellence
            <span className="mt-1 block text-gold">across oceans,</span>
            <span className="mt-1 block">borders &amp; continents</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            A progressive freight forwarding &amp; integrated logistics company — moving cargo by
            sea, air, rail and road with transparency, speed and 18+ years of trade expertise.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {pills.map((pill) => (
              <li
                key={pill}
                className="border border-ink-foreground/20 px-4 py-2 text-[0.68rem] font-semibold tracking-[0.16em] text-ink-foreground/85 uppercase"
              >
                {pill}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="bg-gold px-8 py-4 text-xs font-bold tracking-[0.2em] text-accent-foreground uppercase transition-colors hover:bg-gold-soft"
            >
              Get a Quote
            </a>
            <a
              href="#services"
              className="border border-ink-foreground/35 px-8 py-4 text-xs font-bold tracking-[0.2em] text-ink-foreground uppercase transition-colors hover:border-gold hover:text-gold"
            >
              Explore Services
            </a>
          </div>

          <p className="mt-9 text-sm text-ink-muted">
            <span className="font-semibold text-ink-foreground">Our promise:</span>{" "}
            {company.promise}
          </p>
        </div>
      </div>

      {/* Bento stat strip overlapping the section edge */}
      <div className="relative mx-auto -mb-px max-w-7xl px-5 lg:px-8">
        <dl className="grid grid-cols-2 border-t border-l border-gold/25 lg:grid-cols-4">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="border-r border-b border-gold/25 bg-ink-soft/70 p-6 backdrop-blur-sm transition-colors hover:bg-ink-soft lg:p-8"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="display block text-4xl text-gold lg:text-5xl">{stat.value}</span>
                <span className="mt-3 block text-[0.66rem] font-semibold tracking-[0.2em] text-ink-muted uppercase">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
