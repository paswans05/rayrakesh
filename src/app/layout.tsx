import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { TooltipProvider } from "@/components/ui/tooltip";
import { NavbarProvider } from "@/context/navbar-context";
import { RegistrationModalProvider } from "@/context/registration-modal-context";
import MarathonRegistrationModal from "@/components/sections/marathon/marathon-registration-modal";
import { LanguageProvider } from "@/context/language-context";
import { ThemeProvider } from "@/context/theme-context";
import Preloader from "@/components/ui/preloader";
import "@/css/globals.css";

const SITE_URL = "https://www.erakesh.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Rakesh Ray | Politician & Social Worker — Parsa, Sarlahi, Nepal",
    template: "%s | Rakesh Ray",
  },
  description:
    "Official website of Rakesh Ray, dedicated politician and social worker from Parsa, 4 (Jingarwa), Sarlahi, Madhesh Province, Nepal. Leading community development, youth empowerment, and the 15 KM Rakesh Marathon.",
  keywords: [
    "Rakesh Ray",
    "Rakesh Ray Sarlahi",
    "Rakesh Ray Parsa",
    "Rakesh Ray Nepal",
    "Politician Parsa Sarlahi",
    "Social Worker Nepal",
    "Madhesh Province Leader",
    "Rakesh Marathon",
    "15 KM Marathon Nepal",
    "Parsa Sarlahi Marathon",
    "Youth Empowerment Nepal",
    "Jingarwa Parsa Sarlahi",
  ],
  authors: [{ name: "Rakesh Ray", url: SITE_URL }],
  creator: "Rakesh Ray",
  publisher: "Rakesh Ray",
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
  openGraph: {
    url: SITE_URL,
    title: "Rakesh Ray | Politician & Social Worker — Parsa, Sarlahi, Nepal",
    description:
      "Official website of Rakesh Ray, dedicated politician and social worker from Parsa, 4 (Jingarwa), Sarlahi, Madhesh Province, Nepal. Leading community initiatives, youth empowerment, and the 15 KM Rakesh Marathon.",
    siteName: "Rakesh Ray",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/marathon-complete/marathon-event-01.jpg",
        width: 1280,
        height: 960,
        alt: "Rakesh Ray — 15 KM Rakesh Marathon, Parsa, Sarlahi, Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakesh Ray | Politician & Social Worker — Parsa, Sarlahi, Nepal",
    description:
      "Official website of Rakesh Ray — Leader, visionary, and organizer of the 15 KM Rakesh Marathon in Parsa, Sarlahi, Madhesh Province, Nepal.",
    images: ["/images/marathon-complete/marathon-event-01.jpg"],
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Rakesh Ray",
      alternateName: "Er Rakesh Ray",
      url: SITE_URL,
      email: "mailto:erakesh.ray@gmail.com",
      telephone: "+977-9818888722",
      jobTitle: "Politician, Engineer & Social Worker",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Parsa-4, Jingarwa",
        addressLocality: "Parsa",
        addressRegion: "Sarlahi, Madhesh Province",
        addressCountry: "NP",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Rakesh Ray Official Website",
      description:
        "Official website of Rakesh Ray — Politician, Social Worker, and organizer of the 15 KM Rakesh Marathon in Parsa, Sarlahi, Nepal.",
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: ["en", "ne"],
    },
    {
      "@type": "SportsEvent",
      name: "Rakesh Marathon 2026 (15 KM)",
      startDate: "2026-11-15T06:30:00+05:45",
      eventStatus: "https://schema.org/EventScheduled",
      location: {
        "@type": "Place",
        name: "Parsa RM, Sarlahi",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Parsa-4, Jingarwa",
          addressLocality: "Parsa",
          addressRegion: "Sarlahi, Madhesh Province",
          addressCountry: "NP",
        },
      },
      organizer: { "@id": `${SITE_URL}/#person` },
      image: [`${SITE_URL}/images/marathon-complete/marathon-event-01.jpg`],
      description:
        "15 KM Community Marathon held under the Drug-Free Parsa Campaign 2083 in Parsa, Sarlahi, Nepal.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning={true} className={`h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdSchema),
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('erakesh_theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning={true} className={`min-h-full flex flex-col text-body`}>
        <Preloader />
        <ThemeProvider>
          <LanguageProvider>
            <NavbarProvider>
              <RegistrationModalProvider>
                <TooltipProvider>
                  <Navbar />
                  {children}
                  <Footer />
                  <MarathonRegistrationModal />
                </TooltipProvider>
              </RegistrationModalProvider>
            </NavbarProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
