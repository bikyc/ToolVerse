import React from "react";
import Link from "next/link";
import { ALL_TOOLS } from "../constants/tools";
import { CATEGORIES } from "../constants/categories";
import HomeSearch from "../components/HomeSearch";
import ToolCard, { ICON_MAP } from "../components/ToolCard";
import { Sparkles, TrendingUp, Clock, Grid } from "lucide-react";

export default function HomePage() {
  const popularTools = ALL_TOOLS.filter(t => t.isPopular);
  const newTools = ALL_TOOLS.filter(t => t.isNew || t.slug === "markdown-preview"); // guarantee we show some recently added

  return (
    <div className="space-y-16 py-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto space-y-6 pt-8 pb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/40 border border-brand-200/50 dark:border-brand-900/50 text-xs font-semibold text-brand-700 dark:text-brand-400 select-none animate-pulse">
          <Sparkles className="w-3.5 h-3.5" /> 100% Free & Browser-Side Utilities
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Your Ultimate Hub for{" "}
          <span className="bg-gradient-to-r from-brand-600 to-indigo-600 dark:from-brand-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Developer Tools
          </span>
        </h1>
        <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          No signups, no cookies, no installs. Clean, fast, and secure tools running 100% inside your browser.
        </p>

        {/* Live Search Component */}
        <div className="pt-4">
          <HomeSearch />
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="space-y-6 scroll-mt-20">
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <Grid className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            Browse by Category
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => {
            const CatIcon = ICON_MAP[cat.icon] || Grid;
            const toolCount = ALL_TOOLS.filter(t => t.category === cat.slug).length;

            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-500/50 dark:hover:border-brand-500/50 transition-all duration-300 flex items-start gap-4"
              >
                <div className="p-3 bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 rounded-xl group-hover:scale-105 transition-transform duration-200">
                  <CatIcon className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                  <div className="text-[10px] font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30 inline-block px-2 py-0.5 rounded-full uppercase tracking-wider mt-2">
                    {toolCount} {toolCount === 1 ? "tool" : "tools"} available
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Popular Tools Grid */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <TrendingUp className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            Popular Utilities
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {popularTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              title={tool.name}
              description={tool.description}
              iconName={tool.icon}
              href={`/tool/${tool.slug}`}
              categoryName={tool.category}
              isNew={tool.isNew}
              isPopular={tool.isPopular}
            />
          ))}
        </div>
      </section>

      {/* Recently Added Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <Clock className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            Recently Added
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {newTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              title={tool.name}
              description={tool.description}
              iconName={tool.icon}
              href={`/tool/${tool.slug}`}
              categoryName={tool.category}
              isNew={tool.isNew}
              isPopular={tool.isPopular}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
