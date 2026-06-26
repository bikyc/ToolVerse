import "./globals.css";
import ThemeToggle from "../components/ThemeToggle";
import Link from "next/link";
import { Cpu } from "lucide-react";
import Script from "next/script";

export const metadata = {
  title: "ToolVerse — Free Online Tools & Utilities",
  description: "Access 250+ free online developer tools, calculators, converters, and daily utilities. Fast, client-side, and no installation required.",
  verification: {
    google: "ca-pub-6632732217325793",
  },
  other: {
    "google-adsense-account": "ca-pub-6632732217325793",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6632732217325793"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <header className="sticky top-0 z-50 w-full border-b border-slate-200/85 dark:border-slate-800/85 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 bg-gradient-to-tr from-brand-600 to-indigo-500 rounded-xl text-white shadow-sm group-hover:scale-105 transition-transform duration-200">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-brand-600 to-indigo-600 dark:from-brand-400 dark:to-indigo-400 bg-clip-text text-transparent">
                ToolVerse
              </span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <Link href="/category/developer" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                Developer Tools
              </Link>
              <Link href="/#categories" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                Categories
              </Link>
            </nav>
            <div className="flex items-center gap-4">
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-brand-500 rounded-lg text-white">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  ToolVerse
                </span>
              </div>
              <p className="max-w-xs text-xs text-center md:text-left mt-1 text-slate-400 dark:text-slate-500">
                Free client-side developer utility tools, calculators, formatters, and converters. 100% private and secure.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/category/developer" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                Developer
              </Link>
              <Link href="/#categories" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                Categories
              </Link>
            </div>
            <div className="text-xs text-slate-400 dark:text-slate-500 text-center md:text-right">
              &copy; {new Date().getFullYear()} ToolVerse. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
