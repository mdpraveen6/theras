import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeScope } from "@/components/layout/ThemeScope";
import { ChatOrbButton } from "@/components/layout/ChatOrbButton";
import { MobileCTA } from "@/components/layout/MobileCTA";
import { MobileEmailLinkHandler } from "@/components/layout/MobileEmailLinkHandler";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { JsonLd } from "@/components/ui/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/data/site";
import { OG_ALT } from "@/lib/constants";

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The RAS — AI-Powered Websites & Automation",
    template: "%s | The RAS",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "technology",
  keywords: [
    "AI web agency",
    "AI-powered websites",
    "web design and development",
    "AI chatbots",
    "business automation",
    "e-commerce development",
    "custom web applications",
    "SEO and performance",
    "Mumbai web agency",
    "The RAS",
  ],
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "The RAS — AI-Powered Websites & Automation",
    description: site.description,
    images: [
      {
        url: `${site.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: OG_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The RAS — AI-Powered Websites & Automation",
    description: site.description,
    images: [`${site.url}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f7fb",
  colorScheme: "light dark",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');var dark=t==='dark';var r=document.documentElement;r.classList.toggle('dark',dark);r.style.colorScheme=dark?'dark':'light';var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',dark?'#0a0614':'#f5f7fb');}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={poppins.variable}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <ThemeScope>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-6 focus:py-3 focus:text-[11px] focus:font-semibold focus:uppercase focus:tracking-[0.14em] focus:text-white"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ChatOrbButton />
          <MobileCTA />
          <MobileEmailLinkHandler />
        </ThemeScope>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
