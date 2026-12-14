import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { TOOL_REGISTRY } from "../../../tools/registry";
import { ALL_TOOLS } from "../../../constants/tools";
import { CATEGORIES } from "../../../constants/categories";
import Breadcrumb from "../../../components/Breadcrumb";
import AdSlot from "../../../components/AdSlot";
import FAQAccordion from "../../../components/FAQAccordion";
import ToolCard from "../../../components/ToolCard";
import { ArrowLeft, BookOpen, Layers } from "lucide-react";
import Link from "next/link";

interface ToolPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return Object.keys(TOOL_REGISTRY).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const tool = TOOL_REGISTRY[params.slug];
  if (!tool) {
    return {};
  }
  return {
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    alternates: {
      canonical: `https://toolverse.app/tool/${params.slug}`,
    },
    openGraph: {
      title: tool.title,
      description: tool.description,
      url: `https://toolverse.app/tool/${params.slug}`,
      siteName: "ToolVerse",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.description,
    }
  };
}

export default function ToolPage({ params }: ToolPageProps) {
  const slug = params.slug;
  const toolItem = TOOL_REGISTRY[slug];
  const toolMeta = ALL_TOOLS.find((t) => t.slug === slug);

  if (!toolItem || !toolMeta) {
    notFound();
  }

  const ToolComponent = toolItem.component;
  const category = CATEGORIES.find((c) => c.slug === toolMeta.category);
  const categoryName = category ? category.name : "Tools";
  const categoryHref = category ? `/category/${category.slug}` : "/";
  const appCategory =
    toolMeta.category === "image"
      ? "MultimediaApplication"
      : "DeveloperApplication";

  // Retrieve related tools
  const relatedSlugs = toolMeta.relatedTools || [];
  const relatedTools = ALL_TOOLS.filter((t) => relatedSlugs.includes(t.slug));

  // Structured Data Schema
  const schemaJson = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `https://toolverse.app/tool/${slug}#webapp`,
        "name": toolMeta.name,
        "url": `https://toolverse.app/tool/${slug}`,
        "applicationCategory": appCategory,
        "operatingSystem": "Web",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://toolverse.app/tool/${slug}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://toolverse.app/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": categoryName,
            "item": `https://toolverse.app${categoryHref}`
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": toolMeta.name,
            "item": `https://toolverse.app/tool/${slug}`
          }
        ]
      }
    ]
  };

  return (
    <div className="space-y-8 py-4">
      {/* Schema.org Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: categoryName, href: categoryHref },
            { label: toolMeta.name }
          ]}
        />
        <Link
          href={categoryHref}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to {categoryName}
        </Link>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {toolMeta.name}
        </h1>
        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
          {toolMeta.description}
        </p>
      </div>

      {/* Top Ad banner */}
      <AdSlot position="top-banner" />

      {/* Main interactive area */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-sm">
        <ToolComponent />
      </section>

      {/* Below Tool Ad banner */}
      <AdSlot position="below-tool" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Usage Guide */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
          <h2 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <span>{toolItem.guide.title}</span>
          </h2>
          <ol className="list-decimal list-inside space-y-3 text-slate-600 dark:text-slate-400 text-sm md:text-base pl-1">
            {toolItem.guide.steps.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                <span className="font-medium text-slate-700 dark:text-slate-300 ml-1">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* FAQs */}
        <FAQAccordion items={toolItem.faq} />
      </div>

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="space-y-6 pt-6">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Layers className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <h2 className="text-lg md:text-xl font-bold text-slate-800 dark:text-slate-100">
              Related Tools
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {relatedTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                title={tool.name}
                description={tool.description}
                iconName={tool.icon}
                href={`/tool/${tool.slug}`}
                categoryName="Developer Tools"
                isNew={tool.isNew}
                isPopular={tool.isPopular}
              />
            ))}
          </div>
        </section>
      )}

      {/* Footer Ad Banner */}
      <AdSlot position="footer" />
    </div>
  );
}
