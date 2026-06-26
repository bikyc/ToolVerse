"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle } from "lucide-react";

export default function Base64Decoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }

    try {
      // Decode Base64 safely with UTF-8 support
      const normalized = input.replace(/\s/g, ""); // strip whitespace
      const decoded = decodeURIComponent(escape(window.atob(normalized)));
      setOutput(decoded);
      setError(null);
    } catch (e) {
      setError("Invalid Base64 sequence. Please verify the characters and padding.");
      setOutput("");
    }
  }, [input]);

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

  return (
    <div className="space-y-6">
      {/* Options Toolbar */}
      <div className="flex justify-end gap-2 pb-4 border-b border-slate-100 dark:border-slate-800/60">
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

      {/* Editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="space-y-2">
          <label htmlFor="base64-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Base64 Input String
          </label>
          <textarea
            id="base64-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste your Base64 encoded string here (e.g. VGVzdA==)..."
            className="w-full h-64 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-650 resize-none"
          />
        </div>

        {/* Output */}
        <div className="space-y-2 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Decoded Plain Text Output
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
          <div className="relative flex-grow min-h-64 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 overflow-auto font-sans text-sm">
            {error && (
              <div className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl p-3.5">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-xs md:text-sm">
                  <p className="font-semibold">Decoding Error</p>
                  <p className="mt-1 opacity-90 leading-relaxed font-mono">{error}</p>
                </div>
              </div>
            )}

            {!error && output && (
              <pre className="bg-transparent border-0 p-0 m-0 leading-relaxed font-sans whitespace-pre-wrap dark:text-slate-200">
                {output}
              </pre>
            )}

            {!error && !output && (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-600 text-xs italic select-none py-12">
                Awaiting valid Base64 input...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
