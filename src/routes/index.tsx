import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site/site-nav";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Values } from "@/components/sections/values";
import { Services } from "@/components/sections/services";
import { Capabilities } from "@/components/sections/capabilities";
import { Specialized } from "@/components/sections/specialized";
import { WhyUs } from "@/components/sections/why-us";
import { Industries } from "@/components/sections/industries";
import { Contact } from "@/components/sections/contact";
import { SiteFooter } from "@/components/sections/site-footer";

const title = "Sapidity | Freight Forwarding & Integrated Logistics, Pune";
const description =
  "Sapidity Services & Technologies moves cargo by sea, air, rail and road — freight forwarding, customs clearance, warehousing and project cargo from Pune, India.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Sapidity Services & Technologies Pvt. Ltd.",
          url: "https://www.sapidity.in",
          email: "sales@sapidity.in",
          telephone: "+91 99232 99011",
          description,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Office No. 507, S.No. 128, Seasons Business Square, Aundh",
            addressLocality: "Pune",
            postalCode: "411007",
            addressRegion: "Maharashtra",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Values />
        <Services />
        <Capabilities />
        <Specialized />
        <WhyUs />
        <Industries />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
