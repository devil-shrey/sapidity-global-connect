import { useState, type FormEvent } from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { company, services } from "@/lib/site-content";
import { API_BASE_URL } from "@/lib/api";

export function Contact() {
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) {
      toast.error("Please fill in your name, email and message.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          company: String(data.get("company") ?? ""),
          phone: String(data.get("phone") ?? ""),
          serviceInterest: String(data.get("service") ?? ""),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      toast.success("Thanks — your enquiry has been sent.");
      form.reset();
    } catch {
      toast.error("Could not send your enquiry. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Let's Connect"
          title="Tell us what needs to move"
          intro="Share your lane, cargo and timeline — our team responds with a clear, competitive solution."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <Reveal>
            <form onSubmit={handleSubmit} className="border border-border bg-card p-7 sm:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input id="name" name="name" required placeholder="Your full name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" name="company" placeholder="Company name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="+91 00000 00000" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="serviceInterest">Service interest</Label>
                  <select
                    id="service"
                    name="service"
                    defaultValue=""
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Other">Other / Not sure yet</option>
                  </select>
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Origin, destination, commodity, volume and timeline"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-7 w-full bg-gold px-8 py-4 text-xs font-bold tracking-[0.2em] text-accent-foreground uppercase transition-colors hover:bg-gold-soft disabled:opacity-70 sm:w-auto"
              >
                {submitting ? "Sending…" : "Send Enquiry"}
              </button>
              <p className="mt-3 text-xs text-muted-foreground">
                Your enquiry is sent straight to {company.email}.
              </p>
            </form>
          </Reveal>

          <Reveal delay={100}>
            <div className="grain flex h-full flex-col justify-between gap-8 overflow-hidden bg-ink p-7 sm:p-9">
              <div className="relative">
                <p className="eyebrow text-gold">Head Office</p>
                <ul className="mt-6 space-y-6">
                  <li className="flex gap-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-ink-muted uppercase">Phone</p>
                      <a
                        href={company.phoneHref}
                        className="text-sm font-medium text-ink-foreground hover:text-gold"
                      >
                        {company.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-ink-muted uppercase">Email</p>
                      <a
                        href={`mailto:${company.email}`}
                        className="text-sm font-medium text-ink-foreground hover:text-gold"
                      >
                        {company.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Globe className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-ink-muted uppercase">Website</p>
                      <a
                        href="https://www.sapidity.in"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-ink-foreground hover:text-gold"
                      >
                        {company.website}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-ink-muted uppercase">Address</p>
                      <p className="text-sm leading-relaxed text-ink-foreground">
                        {company.address}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="relative border border-ink-foreground/15 bg-ink-foreground/5 p-5">
                <p className="text-sm leading-relaxed text-ink-muted">
                  Prefer to talk it through? Call our Pune desk — Monday to Saturday, 9:30 AM to
                  6:30 PM IST.
                </p>
                <a
                  href={company.phoneHref}
                  className="mt-4 inline-flex border border-gold px-5 py-3 text-xs font-bold tracking-[0.16em] text-gold uppercase transition-colors hover:bg-gold hover:text-accent-foreground"
                >
                  Call {company.phone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
