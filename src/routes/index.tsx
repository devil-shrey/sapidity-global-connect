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
import { company, industries, services } from "@/lib/site-content";

const siteUrl = "https://www.sapidity.in";
const ogImage = `${siteUrl}/og-image.jpg`;
const title = "Sapidity | Freight Forwarding & Integrated Logistics Company in Pune, India";
const description =
  "Sapidity Services & Technologies is a Pune-based freight forwarder offering sea & air freight, rail and road transport, customs clearance, warehousing, project cargo and break bulk shipping across India and worldwide.";
const keywords = [
  "freight forwarding",
  "freight forwarder in Pune",
  "logistics company in Pune",
  "integrated logistics India",
  "sea freight forwarding",
  "ocean freight India",
  "air freight forwarding",
  "air cargo Pune",
  "FCL LCL shipping",
  "rail freight India",
  "road transportation",
  "FTL LTL trucking",
  "customs clearance Pune",
  "customs broker India",
  "import export logistics",
  "warehousing and distribution",
  "bonded warehouse",
  "project cargo handling",
  "heavy lift and ODC cargo",
  "break bulk shipment",
  "NVOCC services",
  "multimodal transportation",
  "supply chain solutions",
  "Sapidity",
].join(", ");

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${siteUrl}/#organization`,
      name: company.name,
      alternateName: "Sapidity",
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
      image: ogImage,
      email: company.email,
      telephone: "+91-99232-99011",
      description,
      slogan: company.tagline,
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Office No. 507, S.No. 128, Seasons Business Square, Aundh",
        addressLocality: "Pune",
        postalCode: "411007",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Worldwide" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+91-99232-99011",
        email: company.email,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Marathi"],
      },
      knowsAbout: [...services.map((s) => s.title), ...industries.map((i) => `${i} logistics`)],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Logistics services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.desc,
            provider: { "@id": `${siteUrl}/#organization` },
            areaServed: "Worldwide",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Sapidity",
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: `${siteUrl}/`,
      name: title,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#organization` },
      primaryImageOfPage: ogImage,
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "geo.region", content: "IN-MH" },
      { name: "geo.placename", content: "Pune" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${siteUrl}/` },
      { property: "og:site_name", content: "Sapidity" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1920" },
      { property: "og:image:height", content: "1088" },
      {
        property: "og:image:alt",
        content: "Sapidity global freight routes by sea, air, rail and road",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData),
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
