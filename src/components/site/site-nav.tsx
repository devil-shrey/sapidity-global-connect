import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, company } from "@/lib/site-content";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-gold/25 bg-ink/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8"
      >
        <a
          href="#top"
          className="rounded-md focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
        >
          <Logo onDark />
          <span className="sr-only">Sapidity home</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={cn(
                  "relative py-2 text-[0.78rem] font-semibold tracking-[0.16em] uppercase transition-colors",
                  active === link.href
                    ? "text-gold"
                    : "text-ink-foreground/75 hover:text-ink-foreground",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-300",
                    active === link.href && "scale-x-100",
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={company.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-gold"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {company.phone}
          </a>
          <a
            href="#contact"
            className="bg-gold px-6 py-3 text-[0.72rem] font-bold tracking-[0.18em] text-accent-foreground uppercase transition-colors hover:bg-gold-soft"
          >
            Get a Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-md p-2 text-ink-foreground lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-ink-foreground/10 bg-ink px-5 pb-6 lg:hidden">
          <ul className="flex flex-col py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block border-b border-ink-foreground/10 py-3.5 text-sm font-semibold tracking-[0.16em] uppercase",
                    active === link.href ? "text-gold" : "text-ink-foreground/85",
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-5 block bg-gold px-5 py-3.5 text-center text-xs font-bold tracking-[0.18em] text-accent-foreground uppercase"
          >
            Get a Quote
          </a>
        </div>
      ) : null}
    </header>
  );
}
