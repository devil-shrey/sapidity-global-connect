import heroRoutes from "@/assets/hero-routes.jpg";
import { company, heroStats } from "@/lib/site-content";

const pills = ["Freight Forwarding", "Shipping", "Customs Brokerage", "Supply Chain"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-deep">
      <img
        src={heroRoutes}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1088}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, var(--navy-deep) 8%, color-mix(in oklab, var(--navy) 82%, transparent) 55%, color-mix(in oklab, var(--navy-deep) 70%, transparent) 100%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-36 pb-16 sm:pt-44 lg:px-8 lg:pt-48 lg:pb-24">
        <div className="max-w-3xl">
          <p className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-8 bg-gold" />
            Pune, India · Est. Global Trade Expertise
          </p>
          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-navy-foreground sm:text-5xl lg:text-6xl">
            Delivering excellence across{" "}
            <span className="text-gold">oceans, borders &amp; continents.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-navy-muted sm:text-lg">
            A progressive freight forwarding &amp; integrated logistics company — moving cargo by
            sea, air, rail and road with transparency, speed and 18+ years of trade expertise.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {pills.map((pill) => (
              <li
                key={pill}
                className="rounded-full border border-navy-foreground/15 bg-navy-foreground/5 px-4 py-1.5 text-xs font-medium tracking-wide text-navy-foreground/90 backdrop-blur-sm"
              >
                {pill}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-lift transition-transform hover:-translate-y-0.5"
            >
              Get a Quote
            </a>
            <a
              href="#services"
              className="rounded-full border border-navy-foreground/30 px-7 py-3.5 text-sm font-semibold text-navy-foreground transition-colors hover:border-gold hover:text-gold"
            >
              Explore Services
            </a>
          </div>

          <p className="mt-8 text-sm text-navy-muted">
            <span className="font-semibold text-navy-foreground">Our promise:</span>{" "}
            {company.promise}
          </p>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:grid-cols-4">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-navy-foreground/12 bg-navy-foreground/8 p-5 backdrop-blur-md"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-2xl font-bold text-gold sm:text-3xl">{stat.value}</span>
                <span className="mt-1 block text-[0.7rem] font-medium tracking-[0.16em] text-navy-muted uppercase">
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
