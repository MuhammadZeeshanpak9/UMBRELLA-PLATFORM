"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { BRANDS } from "@/config/brands";
import { Elev8LogoText } from "@/components/ui/InfinityLogo";
import { useT } from "@/hooks/useT";

export default function Footer() {
  const { locale } = useParams<{ locale: string }>();
  const t = useT("footer");
  return (
    <footer className="relative z-10 bg-[#030008]/20 backdrop-blur-xl border-t border-white/5 py-24 mt-20">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-16">
        <div className="md:w-1/3">
          <Link href={`/${locale}`} className="group inline-block">
            <Elev8LogoText 
              textClassName="text-2xl font-semibold tracking-[0.3em] uppercase text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors duration-500"
              iconClassName="w-[0.8em] h-[1.15em] mx-[0.1em]"
            />
          </Link>
          <p className="mt-6 text-sm text-gray-500 leading-relaxed max-w-sm tracking-wide">
            A youniverse of interconnected creations designed to <Elev8LogoText textClassName="uppercase" iconClassName="w-[0.55em] h-[0.85em] mx-[0.1em] opacity-80" /> human awareness, potential and experiences in this beautiful GRAND DESIGN called LIFE.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-16 md:w-2/3 md:justify-end">
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase mb-8 text-[var(--foreground)]">{t("mindCreations")}</h4>
            <ul className="space-y-6">
              {BRANDS.slice().sort((a, b) => a.priority - b.priority).slice(0, 5).map((brand) => (
                <li key={brand.id}>
                  <a href={brand.url} target="_blank" rel="noreferrer" className="group flex items-center text-sm text-gray-500 hover:text-[var(--foreground)] transition-all duration-300">
                    <span className="w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 h-[1px] bg-[var(--primary)] inline-block mr-0 group-hover:mr-3"></span>
                    {brand.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase mb-8 text-[var(--foreground)]">{t("communicate")}</h4>
            <ul className="space-y-6">
              <li>
                <a href="?filter=CREATIONS#ecosystem" className="group flex items-center text-sm text-gray-500 hover:text-[var(--primary)] transition-all duration-300">
                  <span className="w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 h-[1px] bg-[var(--primary)] inline-block mr-0 group-hover:mr-3"></span>
                  <Elev8LogoText textClassName="uppercase" iconClassName="w-[0.55em] h-[0.85em] mx-[0.1em] opacity-80" /> <span className="ml-1">ALL</span>
                </a>
              </li>
              <li>
                <a href="https://youtube.com/@theworldsgreatestwater111?si=Y8Uz6sBWkmKln2cI" target="_blank" rel="noreferrer" className="group flex items-center text-sm text-gray-500 hover:text-[var(--primary)] transition-all duration-300">
                  <span className="w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 h-[1px] bg-[var(--primary)] inline-block mr-0 group-hover:mr-3"></span>
                  YOUTUBE
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@theworldsgreatestwater?_r=1&_t=ZP-95MUNoMMi11" target="_blank" rel="noreferrer" className="group flex items-center text-sm text-gray-500 hover:text-[var(--primary)] transition-all duration-300">
                  <span className="w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 h-[1px] bg-[var(--primary)] inline-block mr-0 group-hover:mr-3"></span>
                  TIKTOK
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/theworldsgreatestwater?igsh=MWY5NnptdW5uM3NzZQ==" target="_blank" rel="noreferrer" className="group flex items-center text-sm text-gray-500 hover:text-[var(--primary)] transition-all duration-300">
                  <span className="w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 h-[1px] bg-[var(--primary)] inline-block mr-0 group-hover:mr-3"></span>
                  INSTAGRAM
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-center text-sm text-gray-500 hover:text-[var(--primary)] transition-all duration-300">
                  <span className="w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 h-[1px] bg-[var(--primary)] inline-block mr-0 group-hover:mr-3"></span>
                  TWITTER
                </a>
              </li>
                            {locale === "en" && (
                <li>
                  <a href="https://damilare-sherubawon-profile.elev8enterprisesinc.chatgpt.site/press" className="group flex items-center text-sm text-gray-500 hover:text-[var(--foreground)] transition-all duration-300">
                    <span className="w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 h-[1px] bg-[var(--foreground)] inline-block mr-0 group-hover:mr-3"></span>
                    Damilare Sherubawon Media Kit
                  </a>
                </li>
              )}
<li>
                <a href="#contact" className="group flex items-center text-sm text-gray-500 hover:text-[var(--foreground)] transition-all duration-300">
                  <span className="w-0 opacity-0 group-hover:w-3 group-hover:opacity-100 transition-all duration-300 h-[1px] bg-[var(--foreground)] inline-block mr-0 group-hover:mr-3"></span>
                  {t("sayHello")}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 mt-20 pt-10 border-t border-black/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-xs tracking-wider text-gray-400 uppercase">© {new Date().getFullYear()} <Elev8LogoText textClassName="uppercase" iconClassName="w-[0.55em] h-[0.85em] mx-[0.1em] opacity-80" /> INCORPORATION. {t("rights")}.</p>
        <div className="flex gap-8 text-xs tracking-wider text-gray-400 uppercase">
          <a href="#" className="hover:text-[var(--foreground)] transition-colors duration-300">{t("privacyPolicy")}</a>
          <a href="#" className="hover:text-[var(--foreground)] transition-colors duration-300">{t("termsOfService")}</a>
        </div>
      </div>
    </footer>
  );
}
