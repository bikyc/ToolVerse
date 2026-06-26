import Link from "next/link";
import { Home, Search, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[60vh] space-y-8 py-16">
      {/* Large 404 Visual */}
      <div className="relative">
        <span className="text-[10rem] md:text-[14rem] font-black text-slate-100 dark:text-slate-900 leading-none select-none">
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="p-5 bg-gradient-to-tr from-brand-600 to-indigo-500 rounded-3xl text-white shadow-xl shadow-brand-500/20">
            <Search className="w-10 h-10 md:w-14 md:h-14" />
          </div>
        </div>
      </div>

      {/* Text */}
      <div className="space-y-3 max-w-md">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. 
          Try searching for a tool or head back to the homepage.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300"
        >
          <Home className="w-4 h-4" />
          Go to Homepage
        </Link>
        <Link
          href="/category/developer"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 rounded-xl shadow-sm transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Browse Tools
        </Link>
      </div>
    </div>
  );
}
