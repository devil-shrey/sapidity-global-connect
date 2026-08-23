import { useState, type FormEvent } from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { company, services } from "@/lib/site-content";

export function Contact() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
    const subject = `Enquiry from ${name}${data.get("company") ? ` — ${data.get("company")}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Company: ${data.get("company") || "-"}`,
      `Email: ${email}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Service interest: ${data.get("service") || "-"}`,
      "",
      "Message:",
      message,
    ].join("\n");

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email app with the enquiry ready to send.");
    form.reset();
    setSubmitting(false);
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
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9"
            >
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
                  <Input id="email" name="email" type="email" required placeholder="you@company.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="+91 00000 00000" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="service">Service interest</Label>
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
                className="mt-7 w-full rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-accent-foreground shadow-soft transition-transform hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto"
              >
                Send Enquiry
              </button>
              <p className="mt-3 text-xs text-muted-foreground">
                Your enquiry opens in your email app addressed to {company.email}.
              </p>
            </form>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-navy p-7 sm:p-9">
              <div>
                <p className="eyebrow text-gold">Head Office</p>
                <ul className="mt-6 space-y-6">
                  <li className="flex gap-4">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-navy-muted uppercase">Phone</p>
                      <a
                        href={company.phoneHref}
                        className="text-sm font-medium text-navy-foreground hover:text-gold"
                      >
                        {company.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-navy-muted uppercase">Email</p>
                      <a
                        href={`mailto:${company.email}`}
                        className="text-sm font-medium text-navy-foreground hover:text-gold"
                      >
                        {company.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Globe className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-navy-muted uppercase">Website</p>
                      <a
                        href="https://www.sapidity.in"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-navy-foreground hover:text-gold"
                      >
                        {company.website}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs tracking-[0.16em] text-navy-muted uppercase">Address</p>
                      <p className="text-sm leading-relaxed text-navy-foreground">
                        {company.address}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-navy-foreground/12 bg-navy-foreground/5 p-5">
                <p className="text-sm leading-relaxed text-navy-muted">
                  Prefer to talk it through? Call our Pune desk — Monday to Saturday, 9:30 AM to
                  6:30 PM IST.
                </p>
                <a
                  href={company.phoneHref}
                  className="mt-4 inline-flex rounded-full border border-gold px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-accent-foreground"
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
