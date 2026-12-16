import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/src/config/site-config";

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  metadataBase: new URL("https://brunoxavier.com.br"),
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    type: "website",
    locale: "pt_BR"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: siteConfig.name,
          jobTitle: siteConfig.role,
          description: siteConfig.seo.description,
          url: "https://brunoxavier.com.br",
          image: "https://brunoxavier.com.br/images/bruno-xavier.png",
          areaServed: {
            "@type": "City",
            name: siteConfig.location.city,
            containedInPlace: { "@type": "State", name: siteConfig.location.region, containedInPlace: { "@type": "Country", name: siteConfig.location.country } }
          },
          sameAs: siteConfig.instagram ? [siteConfig.instagram] : []
        }) }} />
      </body>
    </html>
  );
}
