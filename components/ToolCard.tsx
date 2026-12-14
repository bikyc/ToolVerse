import React from "react";
import Link from "next/link";
import * as Icons from "lucide-react";

// Explicit list of icons to keep bundle small and prevent compilation warnings
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Code2: Icons.Code2,
  Binary: Icons.Binary,
  FileCode: Icons.FileCode,
  Hash: Icons.Hash,
  Key: Icons.Key,
  Link2: Icons.Link2,
  Link2Off: Icons.Link2Off,
  Fingerprint: Icons.Fingerprint,
  Eye: Icons.Eye,
  Clock: Icons.Clock,
  Code: Icons.Code,
  Image: Icons.Image,
  FileText: Icons.FileText,
  DollarSign: Icons.DollarSign,
  Heart: Icons.Heart,
  Wrench: Icons.Wrench,
  Minimize2: Icons.Minimize2,
  Sliders: Icons.Sliders,
  RefreshCw: Icons.RefreshCw,
  Droplets: Icons.Droplets,
  FileImage: Icons.FileImage
};

interface ToolCardProps {
  title: string;
  description: string;
  iconName: string;
  href: string;
  categoryName: string;
  isNew?: boolean;
  isPopular?: boolean;
}

export default function ToolCard({
  title,
  description,
  iconName,
  href,
  categoryName,
  isNew,
  isPopular
}: ToolCardProps) {
  const IconComponent = ICON_MAP[iconName] || Icons.HelpCircle;

  return (
    <Link
      href={href}
      className="group relative flex flex-col justify-between p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-sm hover:shadow-md hover:border-brand-500/50 dark:hover:border-brand-500/50 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand-500"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 rounded-xl group-hover:scale-110 transition-transform duration-300">
            <IconComponent className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-1.5">
            {isNew && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/55 uppercase tracking-wide">
                New
              </span>
            )}
            {isPopular && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900/55 uppercase tracking-wide">
                Popular
              </span>
            )}
          </div>
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
          {description}
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-400 dark:text-slate-500">
        <span className="uppercase tracking-wider text-[10px]">{categoryName}</span>
        <span className="text-brand-600 dark:text-brand-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Use Tool <Icons.ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
export { ICON_MAP };
