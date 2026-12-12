import { Helmet, HelmetProvider } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SaloProvider } from "@/components/SaloProvider";
import { useLanguage } from "@/contexts/LanguageContext";
import { SALO } from "@/data/salo";
import logo from "@/assets/home-healthcare/salo-logo.jpg.asset.json";
import "@/content/saloTranslations";

const SITE = "https://idea-to-prototype-alchemy.lovable.app";

export default function SaloProfile() {
  const { t, language } = useLanguage();
  const url = SITE + SALO.route;
  const title = t("salo.seoTitle");
  const description = t("salo.seoDescription");
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "MedicalBusiness", "@id": `${url}#provider`, name: SALO.name, url, sameAs: SALO.website, logo: new URL(logo.url, SITE).href, telephone: SALO.whatsapp, description: t("salo.description"), areaServed: { "@type": "Country", name: "Singapore" }, hasOfferCatalog: { "@type": "OfferCatalog", name: t("salo.services"), itemListElement: SALO.services.map(service => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: t(`salo.${service}`), description: t(`salo.${service}Desc`), provider: { "@id": `${url}#provider` }, areaServed: "Singapore" } })) } },
      { "@type": "WebPage", "@id": url, url, name: title, description, inLanguage: language === "zh" ? "zh-Hans" : language, about: { "@id": `${url}#provider` } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "ClynicQ", item: SITE }, { "@type": "ListItem", position: 2, name: t("homeHealth.care.page"), item: `${SITE}/home-care` }, { "@type": "ListItem", position: 3, name: SALO.name, item: url }] },
    ],
  };
  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <div className="min-h-screen bg-background">
        <Navbar backTo="/home-care" />
        <main className="salo-provider container max-w-5xl px-4 md:px-6 py-4 md:py-8">
          <header className="mb-5 pr-10 md:pr-0">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-snug">{t("salo.name")}</h1>
            <p className="mt-1 text-sm md:text-base salo-accent font-medium">{t("salo.service")}</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SaloProvider profile />
          </div>
          <p className="mt-4 max-w-xl pr-10 md:pr-0 text-sm text-foreground leading-relaxed">{t("salo.description")}</p>
          <section className="mt-5 max-w-xl pr-10 md:pr-0" aria-labelledby="salo-services">
            <h2 id="salo-services" className="text-lg font-semibold text-foreground">{t("salo.services")}</h2>
            <dl className="mt-2 divide-y divide-border">
              {SALO.services.map(service => <div key={service} className="py-2"><dt className="text-sm font-semibold text-foreground">{t(`salo.${service}`)}</dt><dd className="mt-0.5 text-sm text-muted-foreground leading-snug">{t(`salo.${service}Desc`)}</dd></div>)}
            </dl>
            <p className="mt-2 text-xs text-muted-foreground">{t("salo.source")} <a href={SALO.website} target="_blank" rel="noopener noreferrer" className="underline salo-accent">{t("salo.website")}</a></p>
          </section>
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
}