import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { LanguageProvider } from "@/lib/language-context";

export const metadata: Metadata = {
  title: "NiveshNest",
  description: "Discover trusted government-backed investment schemes with clarity.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Navbar />
          <main className="mx-auto min-h-screen max-w-7xl px-5 py-8">{children}</main>
          <footer className="border-t border-blue-100 bg-lightBlue">
            <div className="mx-auto max-w-7xl px-5 py-6 text-xs text-slate-600">
              NiveshNest provides informational guidance only and does not provide licensed financial advice. Always verify details on official government websites.
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
