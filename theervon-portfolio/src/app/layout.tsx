import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/data";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#091322",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  title: {
    default: "THEERVON | Software Development & Digital Solutions",
    template: "%s | Theervon",
  },
  description:
    "THEERVON builds thoughtful websites, web applications and custom software solutions for businesses, startups and entrepreneurs in India and worldwide.",
  keywords: [
    "website development services",
    "software development services",
    "custom software development",
    "full-stack web development",
    "business website development",
    "web application development",
  ],
  authors: [{ name: SITE.founder }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "THEERVON",
    locale: "en_IN",
    url: "/",
    title: "THEERVON | Software Development & Digital Solutions",
    description:
      "Thoughtful websites, web applications and custom software solutions for businesses in India and worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "THEERVON | Software Development & Digital Solutions",
    description: "Websites, web applications and custom software shaped around real business needs.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#business`,
      name: "THEERVON",
      url: SITE.url,
      description:
        "Website development, full-stack web applications, custom software and AI/ML solutions.",
      ...(SITE.email && { email: SITE.email }),
      slogan: SITE.tagline,
      founder: { "@id": `${SITE.url}/#founder` },
      areaServed: "Worldwide",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      knowsAbout: ["Web development", "Next.js", "React", "Custom software", "AI/ML"],
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}/#founder`,
      name: SITE.founder,
      jobTitle: "Founder & Full-Stack Developer",
      worksFor: { "@id": `${SITE.url}/#business` },
    },
    { "@type": "WebSite", url: SITE.url, name: "THEERVON" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-cobalt focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {ga && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga}`}
              strategy="afterInteractive"
            />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
