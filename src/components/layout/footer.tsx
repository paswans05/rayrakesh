"use client";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/language-context";

import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { FacebookCircle, TwitterRound, PinterestCircle, DiscordFill, Mail, MapPin } from "@/components/icons";
import { ScrollReveal, getDelayClass } from "@/components/ui/scroll-reveal";

import logo from "@/images/logo2x.png";
import footerBg from "@/images/footer-bg.jpg";

type FooterProps = {
  className?: string;
};

const FOOTER_LINKS = [
  {
    title: "Quick Menu",
    links: [
      { label: "Home", href: "/" },
      { label: "Marathon", href: "/marathon" },
      { label: "Rangoli Festival", href: "/rangoli" },
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
    ]
  },
];

const SOCIAL_LINKS = [
  { href: "https://facebook.com", icon: FacebookCircle },
  { href: "https://twitter.com", icon: TwitterRound },
  { href: "https://discord.com", icon: DiscordFill },
  { href: "https://linkedin.com", icon: PinterestCircle },
];

const CONTACT_INFO = [
  { icon: Mail, title: 'Email', label: 'erakesh.ray@gmail.com', href: "mailto:erakesh.ray@gmail.com" },
  { icon: MapPin, title: 'Address', label: 'Parsa, 4(Jingarwa)Sarlahi, Nepal', href: "https://www.google.com/maps/search/?api=1&query=VMQ9%2BCXM+Jingadawa,+Madhesh+Province,+Nepal" },
];

export default function Footer({ className }: FooterProps) {
  const { t, isNepali } = useLanguage();
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <footer className={cn("relative isolate overflow-hidden bg-darker text-white rounded-(--radius) mx-(--page-gap) mb-(--page-gap)", className)}>
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none rounded-[inherit]">
        <Image src={footerBg} width={1920} height={944} alt="Background" className="absolute inset-0 object-cover object-top w-full h-full" />
        <div className="absolute inset-0 bg-darker/90"></div>
      </div>

      <div className="flex flex-wrap xl:flex-nowrap">
        <div className="relative grow">
          <div className="py-12 md:py-16 lg:py-20 xl:py-25">
            <div className="container">
              <div className="row">
                {/* Brand / Intro Column */}
                <ScrollReveal mode="fade" direction="bottom" delay={100} className="xl:column-4 me-auto">
                  <div>
                    <Link href="/" className="group flex items-center gap-2.5 shrink-0" aria-label="Event home">
                      <Image src={logo} width={159} height={36} alt="Event Logo" className="h-9 w-auto" />
                    </Link>
                    <div className="my-6 max-w-sm">
                      <p className="text-lg/relaxed text-white/80">
                        {isNepali ? "राकेश राय पर्साका नागरिकहरूको आवाज सुन्न, स्थानीय समस्याहरूको समाधान गर्न र समुदायको दिगो विकासका लागि प्रतिबद्ध हुनुहुन्छ।" : "Rakesh Ray is committed to listening to Parsa residents, addressing local challenges, and working together for practical development and a stronger community."}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-4">
                      {SOCIAL_LINKS.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <li key={index}>
                            <a href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-center size-9 rounded-full border-2 border-white/30 hover:border-primary transition-colors">
                              <Icon className="size-5 fill-white/70 group-hover:fill-primary transition-colors" />
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </ScrollReveal>

                {/* Footer Navigation Columns */}
                {FOOTER_LINKS.map((item, index) => (
                  <ScrollReveal mode="fade" direction="bottom" key={index} className={cn("sm:column-6 md:column xl:column-2", getDelayClass(index + 1))}>
                    <div className="text-xl/8 font-semibold text-primary mb-6">{isNepali ? "द्रुत मेनु" : item.title}</div>
                    <ul className="flex flex-col gap-4">
                      {item.links.map((lItem, lIndex) => (
                        <li key={lIndex}>
                          <Link className="text-base/5 text-white hover:text-primary transition-colors" href={lItem.href}>
                            {isNepali ? (lItem.label === "Home" ? "गृहपृष्ठ" : lItem.label === "Marathon" ? "म्याराथन" : lItem.label === "Rangoli Festival" ? "रङ्गोली महोत्सव" : lItem.label === "About us" ? "हाम्रो बारेमा" : lItem.label === "Contact us" ? "सम्पर्क गर्नुहोस्" : lItem.label) : lItem.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </ScrollReveal>
                ))}

                {/* Contact Column */}
                <ScrollReveal mode="fade" direction="bottom" delay={400} className="md:column-5 lg:column-4 xl:column-4 2xl:column-3">
                  <div className="text-xl/8 font-semibold text-primary mb-6">{isNepali ? "सम्पर्क" : "Contact"}</div>
                  <ul className="flex flex-col gap-6">
                    {CONTACT_INFO.map((item, index) => {
                      const Icon = item.icon;
                      return (
                        <li key={index} className="flex gap-4">
                          <div className="shrink-0 size-13 flex items-center justify-center rounded-xl bg-darker/20 border border-primary/30">
                            <Icon className="fill-primary size-6" />
                          </div>
                          <div className="grow xl:pe-10">
                            <div className="font-normal text-base/relaxed text-white mb-0.5">{item.title}</div>
                            <Link className="text-base/relaxed text-white hover:text-primary transition-colors" href={item.href}>
                              {item.label}
                            </Link>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </ScrollReveal>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <ScrollReveal mode="fade" direction="bottom" delay={100} className="py-6 border-t border-white/10">
            <div className="container">
              <div className="text-center">
                <p className="text-white">&copy; 2026 <strong>Rakesh Ray</strong> {isNepali ? "सर्वाधिकार सुरक्षित।" : "All Rights Reserved."}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </footer>
  );
}
