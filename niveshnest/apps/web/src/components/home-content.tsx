"use client";

import Link from "next/link";
import { Scheme } from "@/lib/types";
import { SchemeCard } from "@/components/scheme-card";
import { useLanguage } from "@/lib/language-context";

type CopySet = {
  heroTag: string;
  heroTitle: string;
  heroBody: string;
  explore: string;
  askAssistant: string;
  compare: string;
  servicesTitle: string;
  servicesBody: string;
  services: Array<{ title: string; text: string; icon: "stack" | "chat" | "learn" }>;
  featuresTitle: string;
  featuresBody: string;
  features: Array<{ title: string; text: string; icon: "shield" | "search" | "compare" | "spark" }>;
  reviewsTitle: string;
  reviewsBody: string;
  reviews: Array<{ name: string; role: string; quote: string }>;
  trustTitle: string;
  trustPoints: string[];
  recentTitle: string;
  categoriesTitle: string;
  categories: string[];
  contactTitle: string;
  contactBody: string;
  sendMessage: string;
  faqTitle: string;
  faqBody: string;
};

const copy: Record<"en" | "hi", CopySet> = {
  en: {
    heroTag: "Trusted Government Discovery Platform",
    heroTitle: "NiveshNest - Discover trusted government-backed investment schemes with clarity.",
    heroBody: "Designed for Indian first-time investors to safely discover verified schemes with beginner-friendly guidance.",
    explore: "Explore Schemes",
    askAssistant: "Ask AI Assistant",
    compare: "Compare Plans",
    servicesTitle: "Our Services",
    servicesBody: "A modern investment guidance experience for first-time and low-risk investors.",
    services: [
      { title: "Comprehensive Scheme Listings", text: "Find trusted government schemes in one place with verified source links.", icon: "stack" },
      { title: "Interactive Assistant", text: "Get instant recommendations based on your budget, goal, and duration.", icon: "chat" },
      { title: "Beginner-Friendly Learning", text: "Understand risks, returns, and suitability in clear, simple language.", icon: "learn" },
    ],
    featuresTitle: "Our Features",
    featuresBody: "Built to make discovery, comparison, and decision-making faster and safer.",
    features: [
      { title: "Verified Data", text: "Only official sources with trust-first highlighting.", icon: "shield" },
      { title: "Smart Filtering", text: "Find suitable schemes quickly by category and amount.", icon: "search" },
      { title: "Save & Compare", text: "Shortlist options and compare details side by side.", icon: "compare" },
      { title: "Simple Guidance", text: "Clear language designed for first-time investors.", icon: "spark" },
    ],
    reviewsTitle: "Community Reviews",
    reviewsBody: "Feedback from early users who explored schemes on NiveshNest.",
    reviews: [
      { name: "Hunny", role: "Student", quote: "Great platform and clean UI. Scheme details are easy to understand." },
      { name: "Mittul", role: "Student", quote: "Compare feature and quick discovery flow are very useful." },
      { name: "Alisha", role: "Student", quote: "Colorful design and easy navigation. Loved the experience." },
    ],
    trustTitle: "Government-backed trust highlights",
    trustPoints: [
      "Verified official links only",
      "Last verified timestamps",
      "Anti-scam educational guidance",
    ],
    recentTitle: "Top 55 schemes on NiveshNest",
    categoriesTitle: "Popular categories",
    categories: ["Child Future Planning", "Senior Citizens", "Tax Saving"],
    contactTitle: "Get in Touch",
    contactBody: "Share your feedback and help us improve the platform experience.",
    sendMessage: "Send Message",
    faqTitle: "FAQ",
    faqBody: "NiveshNest only lists verified government or authorized official links, and clearly labels informational guidance with transparent disclaimers.",
  },
  hi: {
    heroTag: "\u0938\u0930\u0915\u093e\u0930\u0940 \u092d\u0930\u094b\u0938\u0947\u092e\u0902\u0926 \u092f\u094b\u091c\u0928\u093e \u092a\u094d\u0932\u0947\u091f\u092b\u0949\u0930\u094d\u092e",
    heroTitle: "NiveshNest - \u0938\u0930\u0915\u093e\u0930 \u0938\u092e\u0930\u094d\u0925\u093f\u0924 \u0928\u093f\u0935\u0947\u0936 \u092f\u094b\u091c\u0928\u093e\u090f\u0901 \u0906\u0938\u093e\u0928\u0940 \u0938\u0947 \u0916\u094b\u091c\u0947\u0902\u0964",
    heroBody: "\u092d\u093e\u0930\u0924 \u0915\u0947 \u0928\u090f \u0928\u093f\u0935\u0947\u0936\u0915\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0921\u093f\u091c\u093e\u0907\u0928 \u0915\u093f\u092f\u093e \u0917\u092f\u093e, \u091c\u0939\u093e\u0901 \u092a\u094d\u0930\u092e\u093e\u0923\u093f\u0924 \u092f\u094b\u091c\u0928\u093e\u090f\u0901 \u0914\u0930 \u0938\u0930\u0932 \u092e\u093e\u0930\u094d\u0917\u0926\u0930\u094d\u0936\u0928 \u092e\u093f\u0932\u0924\u093e \u0939\u0948\u0964",
    explore: "\u092f\u094b\u091c\u0928\u093e\u090f\u0901 \u0926\u0947\u0916\u0947\u0902",
    askAssistant: "\u090f\u0906\u0908 \u0938\u0939\u093e\u092f\u0915 \u0938\u0947 \u092a\u0942\u091b\u0947\u0902",
    compare: "\u0924\u0941\u0932\u0928\u093e \u0915\u0930\u0947\u0902",
    servicesTitle: "\u0939\u092e\u093e\u0930\u0940 \u0938\u0947\u0935\u093e\u090f\u0901",
    servicesBody: "\u0928\u090f \u0914\u0930 \u0915\u092e-\u091c\u094b\u0916\u093f\u092e \u0928\u093f\u0935\u0947\u0936\u0915\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0906\u0927\u0941\u0928\u093f\u0915 \u0928\u093f\u0935\u0947\u0936 \u0917\u093e\u0907\u0921\u0947\u0902\u0938 \u0905\u0928\u0941\u092d\u0935\u0964",
    services: [
      { title: "\u0935\u093f\u0938\u094d\u0924\u0943\u0924 \u092f\u094b\u091c\u0928\u093e \u0938\u0942\u091a\u0940", text: "\u0935\u0947\u0930\u093f\u092b\u093e\u0907\u0921 \u0938\u094d\u0930\u094b\u0924 \u0932\u093f\u0902\u0915 \u0915\u0947 \u0938\u093e\u0925 \u090f\u0915 \u091c\u0917\u0939 \u092a\u0930 \u092d\u0930\u094b\u0938\u0947\u092e\u0902\u0926 \u0938\u0930\u0915\u093e\u0930\u0940 \u092f\u094b\u091c\u0928\u093e\u090f\u0901\u0964", icon: "stack" },
      { title: "\u0907\u0902\u091f\u0930\u0947\u0915\u094d\u091f\u093f\u0935 \u0938\u0939\u093e\u092f\u0915", text: "\u0906\u092a\u0915\u0947 \u092c\u091c\u091f, \u0932\u0915\u094d\u0937\u094d\u092f \u0914\u0930 \u0905\u0935\u0927\u093f \u0915\u0947 \u0939\u093f\u0938\u093e\u092c \u0938\u0947 \u0924\u0941\u0930\u0902\u0924 \u0938\u0941\u091d\u093e\u0935 \u092a\u093e\u090f\u0902\u0964", icon: "chat" },
      { title: "\u0936\u0941\u0930\u0941\u0906\u0924\u0940 \u0938\u093f\u0916\u0932\u093e\u0908", text: "\u091c\u094b\u0916\u093f\u092e, \u0930\u093f\u091f\u0930\u094d\u0928 \u0914\u0930 \u092f\u094b\u091c\u0928\u093e \u0915\u0940 \u0909\u092a\u092f\u094b\u0917\u093f\u0924\u093e \u0915\u094b \u0938\u0930\u0932 \u092d\u093e\u0937\u093e \u092e\u0947\u0902 \u0938\u092e\u091d\u0947\u0902\u0964", icon: "learn" },
    ],
    featuresTitle: "\u0939\u092e\u093e\u0930\u0940 \u0935\u093f\u0936\u0947\u0937\u0924\u093e\u090f\u0901",
    featuresBody: "\u0924\u0947\u091c\u093c, \u0938\u0941\u0930\u0915\u094d\u0937\u093f\u0924 \u0914\u0930 \u0938\u0930\u0932 \u0928\u093f\u0935\u0947\u0936 \u0928\u093f\u0930\u094d\u0923\u092f \u0915\u0947 \u0932\u093f\u090f \u0924\u0948\u092f\u093e\u0930 \u0915\u093f\u092f\u093e \u0917\u092f\u093e\u0964",
    features: [
      { title: "\u0935\u0947\u0930\u093f\u092b\u093e\u0907\u0921 \u0921\u0947\u091f\u093e", text: "\u0938\u093f\u0930\u094d\u092b \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0938\u094d\u0930\u094b\u0924 \u0914\u0930 \u092d\u0930\u094b\u0938\u093e-\u0915\u0947\u0902\u0926\u094d\u0930\u093f\u0924 \u092a\u094d\u0930\u0926\u0930\u094d\u0936\u0928\u0964", icon: "shield" },
      { title: "\u0938\u094d\u092e\u093e\u0930\u094d\u091f \u092b\u093f\u0932\u094d\u091f\u0930", text: "\u0915\u0948\u091f\u0947\u0917\u0930\u0940 \u0914\u0930 \u0930\u093e\u0936\u093f \u0915\u0947 \u0906\u0927\u093e\u0930 \u092a\u0930 \u091c\u0932\u094d\u0926\u0940 \u0909\u092a\u092f\u0941\u0915\u094d\u0924 \u092f\u094b\u091c\u0928\u093e \u0922\u0942\u0901\u0922\u0947\u0902\u0964", icon: "search" },
      { title: "\u0938\u0947\u0935 \u0914\u0930 \u0924\u0941\u0932\u0928\u093e", text: "\u0905\u092a\u0928\u0940 \u092a\u0938\u0902\u0926 \u0915\u0940 \u092f\u094b\u091c\u0928\u093e\u090f\u0901 \u0938\u0947\u0935 \u0915\u0930\u0947\u0902 \u0914\u0930 \u0938\u093e\u0925-\u0938\u093e\u0925 \u0924\u0941\u0932\u0928\u093e \u0915\u0930\u0947\u0902\u0964", icon: "compare" },
      { title: "\u0938\u0930\u0932 \u092e\u093e\u0930\u094d\u0917\u0926\u0930\u094d\u0936\u0928", text: "\u092a\u0939\u0932\u0940 \u092c\u093e\u0930 \u0928\u093f\u0935\u0947\u0936 \u0915\u0930\u0928\u0947 \u0935\u093e\u0932\u094b\u0902 \u0915\u0947 \u0932\u093f\u090f \u0906\u0938\u093e\u0928 \u0914\u0930 \u0938\u094d\u092a\u0937\u094d\u091f \u092d\u093e\u0937\u093e\u0964", icon: "spark" },
    ],
    reviewsTitle: "\u092f\u0942\u091c\u0930 \u0930\u093f\u0935\u094d\u092f\u0942",
    reviewsBody: "NiveshNest \u0915\u0947 \u0936\u0941\u0930\u0941\u0906\u0924\u0940 \u092f\u0942\u091c\u0930\u094d\u0938 \u0915\u093e \u092b\u0940\u0921\u092c\u0948\u0915\u0964",
    reviews: [
      { name: "Hunny", role: "Student", quote: "\u092a\u094d\u0932\u0947\u091f\u092b\u0949\u0930\u094d\u092e \u0915\u094d\u0932\u0940\u0928 \u0939\u0948 \u0914\u0930 \u092f\u094b\u091c\u0928\u093e\u090f\u0901 \u0906\u0938\u093e\u0928\u0940 \u0938\u0947 \u0938\u092e\u091d \u0906\u0924\u0940 \u0939\u0948\u0902\u0964" },
      { name: "Mittul", role: "Student", quote: "\u0915\u0902\u092a\u0947\u0930 \u092b\u0940\u091a\u0930 \u0914\u0930 \u0924\u0947\u091c\u093c \u0921\u093f\u0938\u094d\u0915\u0935\u0930\u0940 \u092b\u094d\u0932\u094b \u0915\u093e\u092b\u0940 \u0909\u092a\u092f\u094b\u0917\u0940 \u0939\u0948\u0964" },
      { name: "Alisha", role: "Student", quote: "\u0915\u0932\u0930\u092b\u0941\u0932 \u0921\u093f\u091c\u093c\u093e\u0907\u0928 \u0914\u0930 \u0908\u091c\u0940 \u0928\u0947\u0935\u093f\u0917\u0947\u0936\u0928\u0964 \u0905\u0928\u0941\u092d\u0935 \u092c\u0939\u0941\u0924 \u0905\u091a\u094d\u091b\u093e \u0939\u0948\u0964" },
    ],
    trustTitle: "\u0938\u0930\u0915\u093e\u0930\u0940 \u092d\u0930\u094b\u0938\u0947 \u0915\u0947 \u0939\u093e\u0907\u0932\u093e\u0907\u091f\u094d\u0938",
    trustPoints: [
      "\u0938\u093f\u0930\u094d\u092b \u092a\u094d\u0930\u092e\u093e\u0923\u093f\u0924 \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0932\u093f\u0902\u0915",
      "\u0936\u0947\u0937 \u092a\u0941\u0937\u094d\u091f\u093f\u0915\u0930\u0923 \u0938\u092e\u092f",
      "\u0920\u0917\u0940 \u0938\u0947 \u092c\u091a\u093e\u0935 \u0915\u0947 \u0932\u093f\u090f \u0936\u093f\u0915\u094d\u0937\u0923\u093e\u0924\u094d\u092e\u0915 \u0917\u093e\u0907\u0921\u0947\u0902\u0938",
    ],
    recentTitle: "NiveshNest \u092a\u0930 \u0921\u093f\u095e\u0949\u0932\u094d\u091f \u0936\u0940\u0930\u094d\u0937 55 \u092f\u094b\u091c\u0928\u093e\u090f\u0901",
    categoriesTitle: "\u0932\u094b\u0915\u092a\u094d\u0930\u093f\u092f \u0936\u094d\u0930\u0947\u0923\u093f\u092f\u093e\u0901",
    categories: [
      "\u092c\u091a\u094d\u091a\u094b\u0902 \u0915\u093e \u092d\u0935\u093f\u0937\u094d\u092f \u092f\u094b\u091c\u0928\u093e",
      "\u0935\u0930\u093f\u0937\u094d\u0920 \u0928\u093e\u0917\u0930\u093f\u0915",
      "\u091f\u0948\u0915\u094d\u0938 \u092c\u091a\u0924",
    ],
    contactTitle: "\u0938\u0902\u092a\u0930\u094d\u0915 \u0915\u0930\u0947\u0902",
    contactBody: "\u0905\u092a\u0928\u093e \u092b\u0940\u0921\u092c\u0948\u0915 \u0936\u0947\u092f\u0930 \u0915\u0930\u0947\u0902 \u0914\u0930 \u0939\u092e\u0947\u0902 \u092a\u094d\u0932\u0947\u091f\u092b\u0949\u0930\u094d\u092e \u092c\u0947\u0939\u0924\u0930 \u092c\u0928\u093e\u0928\u0947 \u092e\u0947\u0902 \u092e\u0926\u0926 \u0915\u0930\u0947\u0902\u0964",
    sendMessage: "\u0938\u0902\u0926\u0947\u0936 \u092d\u0947\u091c\u0947\u0902",
    faqTitle: "\u090f\u095e\u090f\u0915\u094d\u092f\u0942",
    faqBody: "NiveshNest \u092e\u0947\u0902 \u0938\u093f\u0930\u094d\u092b \u092a\u094d\u0930\u092e\u093e\u0923\u093f\u0924 \u0938\u0930\u0915\u093e\u0930\u0940 \u092f\u093e \u0905\u0927\u093f\u0915\u0943\u0924 \u0906\u0927\u093f\u0915\u093e\u0930\u093f\u0915 \u0932\u093f\u0902\u0915 \u0939\u0940 \u0926\u093f\u0916\u093e\u090f \u091c\u093e\u0924\u0947 \u0939\u0948\u0902\u0964",
  },
};

export function HomeContent({ schemes }: { schemes: Scheme[] }) {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <div className="space-y-14">
      <section className="hero-glow india-map-bg rounded-2xl bg-gradient-to-r from-blue-200 via-blue-100 to-indigo-100 p-8 shadow-card">
        <p className="mb-3 text-xs uppercase tracking-wide text-primary">{t.heroTag}</p>
        <h1 className="mb-4 text-4xl font-bold text-ink">{t.heroTitle}</h1>
        <p className="mb-6 max-w-2xl text-slate-700">{t.heroBody}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/explore" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-secondary">{t.explore}</Link>
          <Link href="/assistant" className="rounded-lg border border-blue-300 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-blue-50">{t.askAssistant}</Link>
          <Link href="/compare" className="rounded-lg border border-blue-300 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-blue-50">{t.compare}</Link>
        </div>
      </section>

      <section>
        <h2 className="section-title mb-2 text-center">{t.servicesTitle}</h2>
        <p className="mb-6 text-center text-slate-600">{t.servicesBody}</p>
        <div className="grid gap-4 md:grid-cols-3">
          {t.services.map((item) => (
            <article key={item.title} className="card interactive-card border-blue-200 bg-gradient-to-br from-white to-blue-50">
              <div className={`graphic-icon mb-3 icon-${item.icon}`} />
              <h3 className="mb-2 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-2 text-center">{t.featuresTitle}</h2>
        <p className="mb-6 text-center text-slate-600">{t.featuresBody}</p>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {t.features.map((item) => (
            <article key={item.title} className="card interactive-card border-blue-200 bg-gradient-to-br from-white to-blue-50">
              <div className={`graphic-icon mb-2 icon-${item.icon}`} />
              <h3 className="mb-1 text-base font-semibold text-ink">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-5">{t.trustTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {t.trustPoints.map((item) => (
            <div key={item} className="card border-blue-200 bg-gradient-to-br from-white to-blue-50 text-sm text-slate-700">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-5">{t.recentTitle}</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {schemes.slice(0, 55).map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} />)}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-5">{t.categoriesTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {t.categories.map((cat) => (
            <div key={cat} className="card border-blue-200 bg-gradient-to-br from-white to-blue-50 text-sm text-slate-700">
              {cat}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-2 text-center">{t.reviewsTitle}</h2>
        <p className="mb-6 text-center text-slate-600">{t.reviewsBody}</p>
        <div className="grid gap-4 md:grid-cols-3">
          {t.reviews.map((review) => (
            <article key={review.name} className="card interactive-card border-blue-200 bg-gradient-to-br from-white to-blue-50">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-semibold text-ink">{review.name}</p>
                <span className="text-xs text-slate-500">{review.role}</span>
              </div>
              <p className="mb-3 text-sm text-slate-600">{review.quote}</p>
              <p className="text-blue-500">★★★★★</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-8 text-white shadow-card">
        <h2 className="mb-2 text-3xl font-bold">{t.contactTitle}</h2>
        <p className="mb-6 text-white/90">{t.contactBody}</p>
        <form className="grid gap-3 md:grid-cols-2">
          <input className="rounded-lg border border-white/30 bg-white/15 px-4 py-2.5 placeholder-white/80 outline-none ring-0 transition focus:bg-white/25" placeholder={language === "hi" ? "पूरा नाम" : "Full Name"} />
          <input className="rounded-lg border border-white/30 bg-white/15 px-4 py-2.5 placeholder-white/80 outline-none ring-0 transition focus:bg-white/25" placeholder={language === "hi" ? "ईमेल पता" : "Email Address"} />
          <input className="rounded-lg border border-white/30 bg-white/15 px-4 py-2.5 placeholder-white/80 outline-none ring-0 transition focus:bg-white/25 md:col-span-2" placeholder={language === "hi" ? "विषय" : "Subject"} />
          <textarea className="rounded-lg border border-white/30 bg-white/15 px-4 py-2.5 placeholder-white/80 outline-none ring-0 transition focus:bg-white/25 md:col-span-2" rows={4} placeholder={language === "hi" ? "संदेश" : "Message"} />
          <button type="button" className="rounded-lg bg-white px-5 py-2.5 font-semibold text-indigo-700 transition hover:scale-[1.02] hover:bg-indigo-50 md:w-fit">{t.sendMessage}</button>
        </form>
      </section>

      <section className="card border-blue-200 bg-gradient-to-r from-white to-cyan-50">
        <h2 className="mb-3 text-xl font-semibold">{t.faqTitle}</h2>
        <p className="text-sm text-slate-600">{t.faqBody}</p>
      </section>
    </div>
  );
}
