import { Logo } from "@/components/site/logo";
import { company, navLinks } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-muted">
              {company.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-gold">Quick Links</p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-navy-muted transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-gold">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-navy-muted">
              <li>
                <a href={company.phoneHref} className="hover:text-gold">
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="hover:text-gold">
                  {company.email}
                </a>
              </li>
              <li>
                <a
                  href="https://www.sapidity.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-gold"
                >
                  {company.website}
                </a>
              </li>
              <li className="leading-relaxed">{company.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-navy-foreground/10 pt-6">
          <p className="text-xs text-navy-muted">
            Copyright © {new Date().getFullYear()} {company.name} | Pune, India
          </p>
        </div>
      </div>
    </footer>
  );
}
