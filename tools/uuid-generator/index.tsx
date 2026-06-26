"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, RefreshCw } from "lucide-react";

export default function UuidGenerator() {
  const [uuids, setUuids] = useState<string[]>([]);
  const [count, setCount] = useState(5);
  const [useHyphens, setUseHyphens] = useState(true);
  const [useUppercase, setUseUppercase] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const [shared, setShared] = useState(false);

  const generateUUID = (): string => {
    let uuid = "";
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      uuid = crypto.randomUUID();
    } else {
      uuid = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    }

    if (!useHyphens) {
      uuid = uuid.replace(/-/g, "");
    }
    if (useUppercase) {
      uuid = uuid.toUpperCase();
    }

    return uuid;
  };

  const handleGenerate = () => {
    const list = Array.from({ length: Math.min(Math.max(1, count), 100) }, () => generateUUID());
    setUuids(list);
  };

  useEffect(() => {
    handleGenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useHyphens, useUppercase]);

  const handleReset = () => {
    setCount(5);
    setUseHyphens(true);
    setUseUppercase(false);
    handleGenerate();
  };

  const handleCopySingle = (uuid: string, idx: number) => {
    navigator.clipboard.writeText(uuid);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const handleCopyAll = () => {
    if (uuids.length === 0) return;
    navigator.clipboard.writeText(uuids.join("\n"));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Options Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/60">
        <div className="flex flex-wrap items-center gap-6">
          {/* Count Selector */}
          <div className="flex items-center gap-2.5">
            <label htmlFor="uuid-count" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Quantity:
            </label>
            <input
              id="uuid-count"
              type="number"
              min="1"
              max="100"
              value={count}
              onChange={(e) => setCount(Math.min(100, Math.max(1, parseInt(e.target.value) || 1)))}
              className="w-16 text-sm px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-700 dark:text-slate-200 text-center"
            />
          </div>

          {/* Hyphens Switch */}
          <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-600 dark:text-slate-300 select-none">
            <input
              type="checkbox"
              checked={useHyphens}
              onChange={(e) => setUseHyphens(e.target.checked)}
              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-350 dark:border-slate-700"
            />
            <span>Include Hyphens</span>
          </label>

          {/* Uppercase Switch */}
          <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-600 dark:text-slate-300 select-none">
            <input
              type="checkbox"
              checked={useUppercase}
              onChange={(e) => setUseUppercase(e.target.checked)}
              className="w-4 h-4 rounded text-brand-600 focus:ring-brand-500 border-slate-350 dark:border-slate-700"
            />
            <span>Uppercase</span>
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerate}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600 text-white rounded-xl transition-all duration-200 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Generate
          </button>
          <button
            onClick={handleReset}
            className="p-2 text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all duration-200"
            title="Reset Options"
            aria-label="Reset Options"
          >
            <RotateCcw className="w-4.5 h-4.5" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 text-slate-500 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-950/30 rounded-xl transition-all duration-200"
            title="Share Tool"
            aria-label="Share Tool"
          >
            {shared ? <Check className="w-4.5 h-4.5 text-emerald-500" /> : <Share2 className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Main Panel */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Generated UUIDs ({uuids.length})
          </span>
          {uuids.length > 0 && (
            <button
              onClick={handleCopyAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
            >
              {copiedAll ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" /> All Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy List
                </>
              )}
            </button>
          )}
        </div>

        <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 md:p-6 space-y-3 max-h-[400px] overflow-y-auto font-mono text-sm">
          {uuids.map((uuid, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between py-2.5 px-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl hover:border-slate-250 dark:hover:border-slate-700/80 transition-all duration-200 group"
            >
              <span className="text-slate-800 dark:text-slate-200 font-semibold selection:bg-brand-200 dark:selection:bg-brand-900 select-all">
                {uuid}
              </span>
              <button
                onClick={() => handleCopySingle(uuid, idx)}
                className="text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg opacity-60 group-hover:opacity-100 transition-all duration-150"
                title="Copy UUID"
                aria-label="Copy UUID"
              >
                {copiedIndex === idx ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
