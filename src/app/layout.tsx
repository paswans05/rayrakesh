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

export const metadata: Metadata = {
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
  authors: [{ name: "Rakesh Ray" }],
  creator: "Rakesh Ray",
  publisher: "Rakesh Ray",
  openGraph: {
    title: "Rakesh Ray | Politician & Social Worker — Parsa, Sarlahi, Nepal",
    description:
      "Official website of Rakesh Ray, dedicated politician and social worker from Parsa, 4 (Jingarwa), Sarlahi, Madhesh Province, Nepal. Leading community initiatives, youth empowerment, and the 15 KM Rakesh Marathon.",
    siteName: "Rakesh Ray",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakesh Ray | Politician & Social Worker — Parsa, Sarlahi, Nepal",
    description:
      "Official website of Rakesh Ray — Leader, visionary, and organizer of the 15 KM Rakesh Marathon in Parsa, Sarlahi, Madhesh Province, Nepal.",
  },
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
