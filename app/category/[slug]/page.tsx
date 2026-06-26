import React from "react";
import { notFound } from "next/navigation";
import { CATEGORIES } from "../../../constants/categories";
import { ALL_TOOLS } from "../../../constants/tools";
import Breadcrumb from "../../../components/Breadcrumb";
import ToolCard from "../../../components/ToolCard";
import AdSlot from "../../../components/AdSlot";
import { Wrench } from "lucide-react";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    slug: cat.slug,
  }));
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = CATEGORIES.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const categoryTools = ALL_TOOLS.filter((t) => t.category === params.slug);

  return (
    <div className="space-y-8 py-4">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: category.name }
        ]}
      />

      <div className="space-y-3">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
          {category.name}
        </h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
          {category.description}
        </p>
      </div>

      <AdSlot position="top-banner" />

      {categoryTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-2">
          {categoryTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              title={tool.name}
              description={tool.description}
              iconName={tool.icon}
              href={`/tool/${tool.slug}`}
              categoryName={category.name}
              isNew={tool.isNew}
              isPopular={tool.isPopular}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-6 border border-slate-200 dark:border-slate-800 rounded-3xl bg-white dark:bg-slate-900 shadow-sm max-w-md mx-auto space-y-4">
          <div className="p-4 bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 rounded-2xl inline-block">
            <Wrench className="w-8 h-8 animate-bounce" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            Tools Coming Soon!
          </h3>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            We are actively designing premium client-side {category.name.toLowerCase()} calculators and converters. Check back soon or request a custom utility!
          </p>
        </div>
      )}

      <AdSlot position="below-tool" />
    </div>
  );
}
