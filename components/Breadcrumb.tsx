import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex mb-6 text-sm overflow-x-auto whitespace-nowrap py-1 scrollbar-none" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;

          return (
            <li key={idx} className="inline-flex items-center">
              {idx > 0 && (
                <ChevronRight className="w-4 h-4 text-slate-400 mx-1 md:mx-2 flex-shrink-0" />
              )}
              {isLast ? (
                <span className="text-slate-600 dark:text-slate-400 font-medium">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href || "/"}
                  className="inline-flex items-center text-slate-400 dark:text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors duration-200"
                >
                  {idx === 0 && <Home className="w-4 h-4 mr-1 md:mr-1.5 flex-shrink-0" />}
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
