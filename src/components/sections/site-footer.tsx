import { Logo } from "@/components/site/logo";
import { AdminLoginDialog } from "@/components/site/admin-login-dialog";
import { company, navLinks } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="bg-ink py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo onDark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-muted">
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
                    className="text-sm text-ink-muted transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-gold">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-ink-muted">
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

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/12 pt-6">
          <p className="text-xs text-ink-muted">
            Copyright © {new Date().getFullYear()} {company.name} | Pune, India
          </p>
          <AdminLoginDialog className="text-xs text-ink-muted underline-offset-4 transition-colors hover:text-gold hover:underline" />
        </div>
      </div>
    </footer>
  );
}
