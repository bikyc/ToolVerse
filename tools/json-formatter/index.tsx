"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle, Sparkles } from "lucide-react";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indent, setIndent] = useState("2");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const formatJson = (minify = false) => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    // Simulate subtle premium calculation delay
    setTimeout(() => {
      try {
        const parsed = JSON.parse(input);
        if (minify) {
          setOutput(JSON.stringify(parsed));
        } else {
          const space = indent === "tab" ? "\t" : parseInt(indent, 10);
          setOutput(JSON.stringify(parsed, null, space));
        }
      } catch (err: any) {
        setError(err.message || "Invalid JSON syntax");
        setOutput("");
      } finally {
        setIsLoading(false);
      }
    }, 150);
  };

  useEffect(() => {
    formatJson(false);
  }, [input, indent]);

  const handleReset = () => {
    setInput("");
    setOutput("");
    setError(null);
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

  // Safe client side highlight JSON function
  const highlightJson = (jsonText: string) => {
    if (!jsonText) return "";
    // Basic escape HTML characters to prevent XSS
    let escaped = jsonText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // JSON regex matcher for styling
    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      (match) => {
        let cls = "text-amber-600 dark:text-amber-400"; // Numbers
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = "text-indigo-600 dark:text-brand-400 font-semibold"; // Keys
          } else {
            cls = "text-emerald-600 dark:text-emerald-500"; // Strings
          }
        } else if (/true|false/.test(match)) {
          cls = "text-sky-600 dark:text-sky-400 font-bold"; // Booleans
        } else if (/null/.test(match)) {
          cls = "text-rose-500 dark:text-rose-400"; // Null values
        }
        return `<span class="${cls}">${match}</span>`;
      }
    );
  };

  return (
    <div className="space-y-6">
      {/* Options Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/60">
        <div className="flex items-center gap-3">
          <label htmlFor="indent-select" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Indentation:
          </label>
          <select
            id="indent-select"
            value={indent}
            onChange={(e) => setIndent(e.target.value)}
            className="text-sm px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-700 dark:text-slate-200"
          >
            <option value="2">2 Spaces</option>
            <option value="4">4 Spaces</option>
            <option value="tab">Tab Indent</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => formatJson(true)}
            disabled={!input}
            className="px-3.5 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Minify JSON
          </button>
          <button
            onClick={handleReset}
            className="p-2 text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all duration-200"
            title="Reset Form"
            aria-label="Reset Form"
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

      {/* Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Box */}
        <div className="space-y-2">
          <label htmlFor="json-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Raw JSON Input
          </label>
          <textarea
            id="json-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste your JSON here...\nExample: {"name":"ToolVerse","type":"developer","openSource":true,"count":10}'
            className="w-full h-80 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 resize-none"
          />
        </div>

        {/* Output Box */}
        <div className="space-y-2 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Beautified Output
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
                    <Copy className="w-3.5 h-3.5" /> Copy Code
                  </>
                )}
              </button>
            )}
          </div>

          <div className="relative flex-grow min-h-80 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 overflow-auto font-mono text-sm">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80 dark:bg-slate-950/80">
                <div className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            {error && (
              <div className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl p-3.5">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-xs md:text-sm">
                  <p className="font-semibold">JSON Validation Error</p>
                  <p className="mt-1 opacity-90 leading-relaxed font-mono">{error}</p>
                </div>
              </div>
            )}

            {!error && output && (
              <pre
                className="bg-transparent border-0 p-0 m-0 leading-relaxed overflow-visible"
                dangerouslySetInnerHTML={{ __html: highlightJson(output) }}
              />
            )}

            {!error && !output && (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-600 text-xs italic select-none py-12">
                Awaiting valid JSON input...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
