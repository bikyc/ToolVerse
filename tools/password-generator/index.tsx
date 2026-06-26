"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";

export default function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [excludeSimilar, setExcludeSimilar] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const getStrength = () => {
    if (!password) return { label: "None", color: "bg-slate-200", text: "text-slate-400", pct: 0 };
    
    let score = 0;
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;
    
    let types = 0;
    if (/[a-z]/.test(password)) types++;
    if (/[A-Z]/.test(password)) types++;
    if (/[0-9]/.test(password)) types++;
    if (/[^A-Za-z0-9]/.test(password)) types++;

    score += types;

    if (score <= 3) return { label: "Weak", color: "bg-rose-500", text: "text-rose-500", pct: 25 };
    if (score === 4 || score === 5) return { label: "Medium", color: "bg-amber-500", text: "text-amber-500", pct: 50 };
    if (score === 6) return { label: "Strong", color: "bg-emerald-500", text: "text-emerald-500", pct: 75 };
    return { label: "Very Strong", color: "bg-teal-500", text: "text-teal-500", pct: 100 };
  };

  const generatePassword = () => {
    let charSet = "";
    let mandatoryChars = "";

    const upperLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerLetters = "abcdefghijklmnopqrstuvwxyz";
    const numChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    const similarPattern = /[il1Lo0O]/g;

    const filterSimilar = (str: string) => {
      return excludeSimilar ? str.replace(similarPattern, "") : str;
    };

    if (uppercase) {
      const chars = filterSimilar(upperLetters);
      charSet += chars;
      if (chars.length > 0) {
        mandatoryChars += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }
    if (lowercase) {
      const chars = filterSimilar(lowerLetters);
      charSet += chars;
      if (chars.length > 0) {
        mandatoryChars += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }
    if (numbers) {
      const chars = filterSimilar(numChars);
      charSet += chars;
      if (chars.length > 0) {
        mandatoryChars += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }
    if (symbols) {
      const chars = filterSimilar(symbolChars);
      charSet += chars;
      if (chars.length > 0) {
        mandatoryChars += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }

    if (!charSet) {
      setPassword("");
      return;
    }

    let result = mandatoryChars;
    const remainingLength = length - result.length;

    for (let i = 0; i < remainingLength; i++) {
      const randomIndex = Math.floor(Math.random() * charSet.length);
      result += charSet.charAt(randomIndex);
    }

    // Shuffle the result so the mandatory characters are not at the start
    const shuffled = result
      .split("")
      .sort(() => 0.5 - Math.random())
      .join("");

    setPassword(shuffled);
  };

  useEffect(() => {
    generatePassword();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length, uppercase, lowercase, numbers, symbols, excludeSimilar]);

  const handleReset = () => {
    setLength(16);
    setUppercase(true);
    setLowercase(true);
    setNumbers(true);
    setSymbols(true);
    setExcludeSimilar(false);
  };

  const handleCopy = () => {
    if (!password) return;
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  const strength = getStrength();

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex justify-end gap-2 pb-4 border-b border-slate-100 dark:border-slate-800/60">
        <button
          onClick={generatePassword}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600 text-white rounded-xl transition-all duration-200 shadow-sm"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Generate New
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

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Settings Box */}
        <div className="bg-slate-50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-6">
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-250 uppercase tracking-wider">
            Password Customization
          </h3>

          {/* Length slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-semibold">
              <label htmlFor="length-slider" className="text-slate-650 dark:text-slate-300">Length</label>
              <span className="text-brand-600 dark:text-brand-400 font-mono text-base">{length}</span>
            </div>
            <input
              id="length-slider"
              type="range"
              min="8"
              max="64"
              value={length}
              onChange={(e) => setLength(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
            />
          </div>

          {/* Checklist options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-slate-600 dark:text-slate-350 select-none">
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(e) => setUppercase(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-brand-600 focus:ring-brand-500 border-slate-300 dark:border-slate-750"
              />
              <span>Uppercase (A-Z)</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-slate-600 dark:text-slate-355 select-none">
              <input
                type="checkbox"
                checked={lowercase}
                onChange={(e) => setLowercase(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-brand-600 focus:ring-brand-500 border-slate-300 dark:border-slate-750"
              />
              <span>Lowercase (a-z)</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-slate-600 dark:text-slate-355 select-none">
              <input
                type="checkbox"
                checked={numbers}
                onChange={(e) => setNumbers(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-brand-600 focus:ring-brand-500 border-slate-300 dark:border-slate-750"
              />
              <span>Numbers (0-9)</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-slate-600 dark:text-slate-355 select-none">
              <input
                type="checkbox"
                checked={symbols}
                onChange={(e) => setSymbols(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-brand-600 focus:ring-brand-500 border-slate-300 dark:border-slate-750"
              />
              <span>Symbols (!@#$...)</span>
            </label>
          </div>

          {/* Advanced toggle */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <label className="flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-slate-500 dark:text-slate-400 select-none">
              <input
                type="checkbox"
                checked={excludeSimilar}
                onChange={(e) => setExcludeSimilar(e.target.checked)}
                className="w-4.5 h-4.5 rounded text-brand-600 focus:ring-brand-500 border-slate-300 dark:border-slate-750"
              />
              <span>Exclude Similar Characters (e.g. i, l, 1, L, o, 0)</span>
            </label>
          </div>
        </div>

        {/* Display / Strength Box */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Generated Password
              </span>
              {password && (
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
                      <Copy className="w-3.5 h-3.5" /> Copy Password
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Generated display box */}
            <div className="py-4.5 px-5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl font-mono text-lg md:text-xl font-bold tracking-wider text-slate-850 dark:text-slate-100 break-all select-all flex items-center justify-between min-h-[64px]">
              {password ? (
                <span>{password}</span>
              ) : (
                <span className="text-slate-400 dark:text-slate-600 text-sm font-normal italic select-none">
                  Please select at least one character set
                </span>
              )}
            </div>
          </div>

          {/* Strength Indicator */}
          {password && (
            <div className="bg-slate-50 dark:bg-slate-900/20 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 space-y-3">
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  {strength.pct >= 75 ? (
                    <ShieldCheck className="w-4.5 h-4.5 text-emerald-500" />
                  ) : (
                    <ShieldAlert className="w-4.5 h-4.5 text-rose-500" />
                  )}
                  Password Strength:
                </span>
                <span className={strength.text}>{strength.label}</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${strength.color}`}
                  style={{ width: `${strength.pct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
