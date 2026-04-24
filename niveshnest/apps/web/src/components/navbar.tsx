"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/language-context";

const nav = [
  ["/", "Home", "???"],
  ["/dashboard", "Dashboard", "????????"],
  ["/explore", "Explore", "?????????"],
  ["/compare", "Compare", "?????"],
  ["/assistant", "AI Assistant", "??? ?????????"],
  ["/saved", "Saved", "?????"],
];

export function Navbar() {
  const { language, setLanguage } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Link href="/" className="text-lg font-semibold text-primary">NiveshNest</Link>
        <nav className="hidden gap-5 text-sm md:flex">
          {nav.map(([href, en, hi]) => (
            <Link key={href} href={href} className="text-slate-700 hover:text-primary">
              {language === "hi" ? hi : en}
            </Link>
          ))}
        </nav>
        <button
          className="rounded-full border border-blue-200 px-3 py-1 text-xs font-medium text-primary"
          onClick={() => setLanguage(language === "en" ? "hi" : "en")}
        >
          {language === "en" ? "?????" : "English"}
        </button>
      </div>
    </header>
  );
}
