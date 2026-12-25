import "@fontsource-variable/archivo/standard.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { company } from "@/lib/company";
import { siteUrl } from "@/lib/site";

const title = `${company.name} | Plastic Manufacturer in Otta, Ogun State`;
const description =
  "Tony G. Adegua L.T.D. manufactures plastic products, including plastic pellets, disposable spoons and buckets, in Otta, Ogun State, Nigeria. Request a quote.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "en_NG", siteName: company.name, url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport = { themeColor: "#05060b" };

// Structured data helps search engines show the address and phone number.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  slogan: company.slogan,
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  telephone: company.phoneLink,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.street,
    addressLocality: "Otta",
    addressRegion: "Ogun State",
    addressCountry: "NG",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
