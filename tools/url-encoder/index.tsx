"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check } from "lucide-react";

export default function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"component" | "full">("component");
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    if (!input.trim()) {
      setOutput("");
      return;
    }

    try {
      if (mode === "component") {
        setOutput(encodeURIComponent(input));
      } else {
        setOutput(encodeURI(input));
      }
    } catch (e) {
      setOutput("Error encoding input URL.");
    }
  }, [input, mode]);

  const handleReset = () => {
    setInput("");
    setOutput("");
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
        <div className="flex items-center gap-3">
          <label htmlFor="encode-mode" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Encoding Scope:
          </label>
          <select
            id="encode-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as "component" | "full")}
            className="text-sm px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-700 dark:text-slate-200"
          >
            <option value="component">Encode Query Component (encodeURIComponent)</option>
            <option value="full">Encode Full URI (encodeURI)</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="p-2 text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all duration-200"
            title="Reset"
            aria-label="Reset"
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

      {/* Editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="space-y-2">
          <label htmlFor="url-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Plain Text Input
          </label>
          <textarea
            id="url-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your plain URL or parameters to encode..."
            className="w-full h-64 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-sans text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-650 resize-none"
          />
        </div>

        {/* Output */}
        <div className="space-y-2 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Percent Encoded Output
            </span>
            {output && (
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Output
                  </>
                )}
              </button>
            )}
          </div>
          <textarea
            readOnly
            value={output}
            placeholder="Encoded URL string will appear here..."
            className="w-full flex-grow min-h-64 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 resize-none focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
