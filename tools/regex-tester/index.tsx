"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle, Info, Sparkles, HelpCircle } from "lucide-react";

export default function RegexTester() {
  const [pattern, setPattern] = useState("([a-zA-Z0-9._%-]+)@([a-zA-Z0-9.-]+)\\.([a-zA-Z]{2,6})");
  const [testText, setTestText] = useState("Hello user@example.com and admin@toolverse.app! Welcome.");
  const [flags, setFlags] = useState({
    g: true,
    i: true,
    m: false,
    s: false,
    u: false,
  });
  
  const [error, setError] = useState<string | null>(null);
  const [matches, setMatches] = useState<{
    index: number;
    text: string;
    groups: string[];
  }[]>([]);

  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  // Compile regex and search matches
  useEffect(() => {
    if (!pattern) {
      setMatches([]);
      setError(null);
      return;
    }

    try {
      // Determine active flag characters
      let activeFlags = "";
      if (flags.g) activeFlags += "g";
      if (flags.i) activeFlags += "i";
      if (flags.m) activeFlags += "m";
      if (flags.s) activeFlags += "s";
      if (flags.u) activeFlags += "u";

      // Test validation of regex compilation
      new RegExp(pattern, activeFlags);
      setError(null);

      // Force a global flag for extracting all match highlights in our logic
      const searchFlags = activeFlags.includes("g") ? activeFlags : activeFlags + "g";
      const searchRegex = new RegExp(pattern, searchFlags);

      const foundMatches: typeof matches = [];
      let match;
      let safetyCount = 0;

      while ((match = searchRegex.exec(testText)) !== null && safetyCount < 1000) {
        safetyCount++;
        foundMatches.push({
          index: match.index,
          text: match[0],
          groups: match.slice(1),
        });

        if (match[0].length === 0) {
          searchRegex.lastIndex++; // Avoid infinite loops on empty matching characters
        }
      }
      setMatches(foundMatches);
    } catch (err: any) {
      setError(err.message || "Invalid regular expression pattern");
      setMatches([]);
    }
  }, [pattern, testText, flags]);

  const handleFlagToggle = (flagKey: keyof typeof flags) => {
    setFlags((prev) => ({ ...prev, [flagKey]: !prev[flagKey] }));
  };

  const handleReset = () => {
    setPattern("");
    setTestText("");
    setError(null);
    setMatches([]);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(pattern);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  // Securely render highlighted text segments
  const renderHighlightedText = () => {
    if (matches.length === 0 || !testText) {
      return <span className="dark:text-slate-200">{testText || "No content to test"}</span>;
    }

    const segments: React.ReactNode[] = [];
    let lastIdx = 0;

    // Sort matches by index to guarantee correct ordering
    const sortedMatches = [...matches].sort((a, b) => a.index - b.index);

    sortedMatches.forEach((m, idx) => {
      const matchStart = m.index;
      const matchEnd = matchStart + m.text.length;

      // Check if matches overlap or are invalid
      if (matchStart < lastIdx) return;

      // Add regular unhighlighted segment
      if (matchStart > lastIdx) {
        segments.push(
          <span key={`text-${lastIdx}-${matchStart}`} className="dark:text-slate-250">
            {testText.substring(lastIdx, matchStart)}
          </span>
        );
      }

      // Add highlighted segment
      segments.push(
        <mark
          key={`match-${matchStart}-${idx}`}
          className="bg-amber-200 dark:bg-amber-900/60 dark:text-amber-100 rounded px-0.5 border-b-2 border-amber-400 font-semibold"
          title={`Match #${idx + 1}`}
        >
          {testText.substring(matchStart, matchEnd)}
        </mark>
      );

      lastIdx = matchEnd;
    });

    // Add trailing text
    if (lastIdx < testText.length) {
      segments.push(
        <span key={`text-${lastIdx}-end`} className="dark:text-slate-250">
          {testText.substring(lastIdx)}
        </span>
      );
    }

    return segments;
  };

  return (
    <div className="space-y-6">
      {/* Options Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/60">
        {/* Flags Toolbar */}
        <div className="flex flex-wrap gap-2.5">
          {Object.keys(flags).map((flag) => {
            const key = flag as keyof typeof flags;
            return (
              <button
                key={key}
                onClick={() => handleFlagToggle(key)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-all duration-200 ${
                  flags[key]
                    ? "bg-brand-50 border-brand-200 text-brand-650 dark:bg-brand-950/40 dark:border-brand-900/50 dark:text-brand-400"
                    : "bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
                }`}
                title={`Toggle flag: ${key}`}
              >
                {key} ({flag === "g" ? "global" : flag === "i" ? "insensitive" : flag === "m" ? "multiline" : flag === "s" ? "dotAll" : "unicode"})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            disabled={!pattern}
            className="px-3.5 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl transition-all duration-200 disabled:opacity-50"
          >
            Copy Pattern
          </button>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column inputs */}
        <div className="lg:col-span-8 space-y-4">
          {/* Regex Pattern Input */}
          <div className="space-y-2">
            <label htmlFor="regex-pattern" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Regular Expression Pattern
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-4 text-slate-450 dark:text-slate-500 font-mono font-semibold text-lg pointer-events-none">/</span>
              <input
                id="regex-pattern"
                type="text"
                value={pattern}
                onChange={(e) => setPattern(e.target.value)}
                placeholder="Enter regex pattern (e.g. [a-z]+)..."
                className="w-full pl-7 pr-12 py-3.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-450"
              />
              <span className="absolute right-4 text-slate-450 dark:text-slate-500 font-mono font-semibold text-lg pointer-events-none">
                /{flags.g ? "g" : ""}{flags.i ? "i" : ""}{flags.m ? "m" : ""}{flags.s ? "s" : ""}{flags.u ? "u" : ""}
              </span>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl p-3.5">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm">
                <p className="font-semibold">Regex Compilation Error</p>
                <p className="mt-1 opacity-90 leading-relaxed font-mono">{error}</p>
              </div>
            </div>
          )}

          {/* Test Text Input */}
          <div className="space-y-2">
            <label htmlFor="test-text-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Test Subject Text
            </label>
            <textarea
              id="test-text-input"
              value={testText}
              onChange={(e) => setTestText(e.target.value)}
              placeholder="Enter subject text to run the regular expression test against..."
              className="w-full h-44 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-sans text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-650 resize-none"
            />
          </div>

          {/* Highlighting Output Preview */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Match Highlighting Output ({matches.length} matches found)
            </span>
            <div className="w-full min-h-[120px] max-h-60 p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl overflow-auto font-sans text-sm whitespace-pre-wrap leading-relaxed shadow-inner">
              {renderHighlightedText()}
            </div>
          </div>
        </div>

        {/* Right column: Cheat sheet & match table */}
        <div className="lg:col-span-4 space-y-4">
          {/* Matches table */}
          {matches.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
              <h3 className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-brand-500" /> Capture Details
              </h3>
              <div className="max-h-56 overflow-y-auto pr-1">
                <table className="w-full text-xs text-left">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400">
                      <th className="pb-1.5 font-semibold">Match</th>
                      <th className="pb-1.5 font-semibold">Index</th>
                      <th className="pb-1.5 font-semibold">Groups</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matches.slice(0, 30).map((m, idx) => (
                      <tr key={idx} className="border-b border-slate-100/50 dark:border-slate-800/40 text-slate-800 dark:text-slate-200 font-mono">
                        <td className="py-1.5 truncate max-w-[80px]" title={m.text}>
                          <span className="bg-amber-100 dark:bg-amber-950/40 text-amber-850 dark:text-amber-350 px-1.5 py-0.5 rounded font-bold">{m.text}</span>
                        </td>
                        <td className="py-1.5 text-slate-400">{m.index}</td>
                        <td className="py-1.5 text-slate-500 max-w-[100px] truncate" title={m.groups.join(", ")}>
                          {m.groups.length > 0 ? m.groups.map((g, i) => `[${i+1}]: ${g}`).join(" ") : "None"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {matches.length > 30 && (
                  <p className="text-[10px] text-slate-400 italic pt-2">Showing first 30 matches...</p>
                )}
              </div>
            </div>
          )}

          {/* Regular Expression Cheat Sheet */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-brand-500" /> Regex Cheat Sheet
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                <code className="bg-slate-200 dark:bg-slate-800 px-1 rounded text-brand-600 dark:text-brand-400 font-bold">\d</code>
                <span className="text-slate-500 dark:text-slate-400">Any digit (0-9)</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                <code className="bg-slate-200 dark:bg-slate-800 px-1 rounded text-brand-600 dark:text-brand-400 font-bold">\w</code>
                <span className="text-slate-500 dark:text-slate-400">Word char (a-z, A-Z, 0-9, _)</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                <code className="bg-slate-200 dark:bg-slate-800 px-1 rounded text-brand-600 dark:text-brand-400 font-bold">[a-z]</code>
                <span className="text-slate-500 dark:text-slate-400">Range of lowercase letters</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                <code className="bg-slate-200 dark:bg-slate-800 px-1 rounded text-brand-600 dark:text-brand-400 font-bold">+</code>
                <span className="text-slate-500 dark:text-slate-400">1 or more times</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                <code className="bg-slate-200 dark:bg-slate-800 px-1 rounded text-brand-600 dark:text-brand-400 font-bold">*</code>
                <span className="text-slate-500 dark:text-slate-400">0 or more times</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                <code className="bg-slate-200 dark:bg-slate-800 px-1 rounded text-brand-600 dark:text-brand-400 font-bold">?</code>
                <span className="text-slate-500 dark:text-slate-400">0 or 1 time (optional)</span>
              </div>
              <div className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-1">
                <code className="bg-slate-200 dark:bg-slate-800 px-1 rounded text-brand-600 dark:text-brand-400 font-bold">(...)</code>
                <span className="text-slate-500 dark:text-slate-400">Capture group</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
