import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { PencilFilter } from "@/components/ui/Sketch";
import { hero, profile, siteConfig } from "@/content/site";
import "./globals.css";

const space = Space_Grotesk({ variable: "--font-space", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const dm = DM_Sans({ variable: "--font-dm", subsets: ["latin"], display: "swap", weight: ["400", "500"] });

const title = `${profile.name} — BIM Engineer | Piping & MEP BIM Specialist`;
const description = `${hero.supporting} AutoCAD Plant 3D, Revit MEP, Navisworks coordination and Scan-to-BIM for semiconductor, pharmaceutical and industrial projects.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  keywords: [
    "BIM Engineer",
    "BIM Specialist",
    "BIM Coordinator",
    "AutoCAD Plant 3D",
    "Revit MEP",
    "Navisworks clash detection",
    "Scan to BIM",
    "Piping BIM",
    "Freelance BIM modelling",
    "Digital construction",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title, description, siteName: profile.name, locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f4ef",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.designation[0],
  description,
  email: `mailto:${profile.email}`,
  url: siteConfig.url,
  sameAs: [profile.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Rajasthan Technical University" },
  knowsAbout: ["Building Information Modeling", "AutoCAD Plant 3D", "Autodesk Revit", "Navisworks", "Scan-to-BIM", "Piping design"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${dm.variable} antialiased`}>
      <body className="min-h-screen bg-paper">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>
          <SmoothScroll>
            <PencilFilter />
            <Cursor />
            <ScrollProgress />
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
