"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles, X } from "lucide-react";
import { searchTools } from "../lib/search";
import { Tool } from "../types/tool";
import { ICON_MAP } from "./ToolCard";

export default function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Tool[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const filtered = searchTools(query);
    setResults(filtered);
    setIsOpen(true);
    setActiveIndex(-1);
  }, [query]);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex(prev => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex(prev => (prev > 0 ? prev - 1 : results.length - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < results.length) {
        selectTool(results[activeIndex].slug);
      } else if (results.length > 0) {
        selectTool(results[0].slug);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  const selectTool = (slug: string) => {
    router.push(`/tool/${slug}`);
    setIsOpen(false);
    setQuery("");
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto z-40" ref={dropdownRef}>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-brand-500 transition-colors duration-200">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() !== "" && setIsOpen(true)}
          placeholder="Search 250+ tools (e.g. JSON Formatter, UUID)..."
          className="w-full pl-12 pr-10 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 dark:focus:ring-brand-400 dark:focus:border-brand-400 transition-all duration-300 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-medium"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800/90 rounded-2xl shadow-xl overflow-hidden animate-fade-in divide-y divide-slate-100 dark:divide-slate-800/50">
          <div className="px-4 py-2 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider bg-slate-50/50 dark:bg-slate-900/50 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" /> Matches Found
          </div>
          <div className="max-h-[360px] overflow-y-auto">
            {results.map((tool, idx) => {
              const ToolIcon = ICON_MAP[tool.icon] || Search;
              const isActive = activeIndex === idx;

              return (
                <button
                  key={tool.slug}
                  onClick={() => selectTool(tool.slug)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`w-full px-4 py-3.5 flex items-center justify-between text-left transition-colors duration-150 ${
                    isActive
                      ? "bg-brand-50/50 dark:bg-brand-950/20 text-brand-700 dark:text-brand-400"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/30"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg flex-shrink-0 ${
                      isActive ? "bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                    }`}>
                      <ToolIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm truncate">{tool.name}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 truncate mt-0.5">
                        {tool.description}
                      </p>
                    </div>
                  </div>
                  {isActive && (
                    <span className="text-[10px] font-semibold bg-brand-100 dark:bg-brand-900/40 text-brand-700 dark:text-brand-400 px-2 py-0.5 rounded uppercase tracking-wide">
                      Enter
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
      {isOpen && results.length === 0 && (
        <div className="absolute w-full mt-2 bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800/90 rounded-2xl shadow-xl p-6 text-center text-slate-500 dark:text-slate-400 animate-fade-in">
          No tools match &ldquo;<span className="font-semibold text-slate-700 dark:text-slate-200">{query}</span>&rdquo;
        </div>
      )}
    </div>
  );
}
