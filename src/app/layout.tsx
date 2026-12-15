import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { site } from "@/content/site";
import { capabilities } from "@/content/capabilities";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AmbrinaCaptures | Sports Video Production & Creative Studio in Phoenix",
    template: "%s | AmbrinaCaptures",
  },
  description:
    "Woman-owned creative production company in Phoenix, Arizona. Sports documentary, basketball and women's sports content, brand campaigns, video editing and photography. Available nationwide.",
  applicationName: site.name,
  authors: [{ name: site.founder }],
  creator: site.founder,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0c",
  colorScheme: "dark",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  email: site.email,
  description: site.description,
  areaServed: [{ "@type": "City", name: "Phoenix" }, { "@type": "State", name: "Arizona" }, { "@type": "Country", name: "United States" }],
  address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.regionCode, addressCountry: "US" },
  founder: { "@type": "Person", "@id": `${site.url}/#founder`, name: site.founder, jobTitle: "Founder and Creative Director" },
  sameAs: [site.instagram],
  knowsAbout: [
    "Sports video production",
    "Sports documentary production",
    "Basketball videography",
    "Women's sports content production",
    "Video editing",
    "Sports photography",
    "Commercial videography",
  ],
  slogan: "Preserving how it felt.",
  image: `${site.url}/opengraph-image`,
  logo: `${site.url}/brand/ambrinacaptures-logo.png`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Creative production services",
    itemListElement: capabilities.map((c) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: c.title, description: c.summary, url: `${site.url}/capabilities#${c.slug}` },
    })),
  },
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  publisher: { "@id": `${site.url}/#business` },
  inLanguage: "en-US",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${geist.variable} ${instrument.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ivory focus:px-4 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
        <div className="grain" aria-hidden="true" />
        <JsonLd data={organization} />
        <JsonLd data={website} />
      </body>
    </html>
  );
}
