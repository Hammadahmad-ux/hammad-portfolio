import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { ScrollReveal } from "@/components/scroll-reveal";
import { WhatsappFloat } from "@/components/whatsapp-float";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const anton = localFont({
  src: "../../fonts/anton.ttf",
  variable: "--font-anton",
  display: "swap",
  weight: "400",
});

const title = "Hammad Ahmad — Freelance Full Stack & AI Automation Developer";
const description =
  "Freelance full stack developer and AI automation expert. Websites for UK small businesses, Flutter apps, n8n automations, WhatsApp and AI voice agents. 8 client video reviews.";

export const metadata: Metadata = {
  // Absolute URLs are only emitted once a production origin is configured.
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: title, template: "%s | Hammad Ahmad" },
  description,
  applicationName: "Hammad",
  authors: [{ name: "Hammad Ahmad" }],
  creator: "Hammad Ahmad",
  publisher: "Hammad Ahmad",
  keywords: [
    "Full Stack Developer",
    "Automation Expert",
    "AI automation",
    "Web development",
    "Next.js developer",
    "React developer",
    "n8n automation",
    "Freelance developer",
  ],
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/assets/favicon.svg" },
  // Bing Webmaster Tools ownership (feeds ChatGPT search and Copilot). Keep it.
  verification: {
    other: { "msvalidate.01": "8F000A5ED6A3F830E331858BA268D3F0" },
  },
  ...(siteUrl
    ? {
        alternates: {
          canonical: "/",
          types: { "text/plain": "/llms.txt" },
        },
      }
    : {}),
  openGraph: {
    type: "website",
    siteName: "Hammad Ahmad",
    title,
    description,
    locale: "en_US",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={anton.variable}>
      <body>
        {/* Without scripting the reveal never runs, so show everything. */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                '[data-reveal],[data-reveal="stagger"]>*{opacity:1!important;transform:none!important}',
            }}
          />
        </noscript>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
        <WhatsappFloat />
        <ScrollReveal />
        {/* Vercel Web Analytics: page views only, no custom events. */}
        <Analytics />
      </body>
    </html>
  );
}
