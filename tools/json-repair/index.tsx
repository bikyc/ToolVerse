"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle, Sparkles } from "lucide-react";

export default function JsonRepair() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  interface Token {
    type: "brace-open" | "brace-close" | "bracket-open" | "bracket-close" | "colon" | "comma" | "string" | "number" | "boolean" | "null";
    value: any;
  }

  const repairJson = () => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    setTimeout(() => {
      try {
        const raw = input.trim();
        const tokens: Token[] = [];
        let i = 0;

        // Tokenizer phase
        while (i < raw.length) {
          // Skip whitespace
          while (i < raw.length && /\s/.test(raw[i])) {
            i++;
          }
          if (i >= raw.length) break;

          const char = raw[i];

          // Comments
          if (char === "/" && raw[i + 1] === "/") {
            while (i < raw.length && raw[i] !== "\n") i++;
            continue;
          }
          if (char === "/" && raw[i + 1] === "*") {
            i += 2;
            while (i < raw.length && !(raw[i] === "*" && raw[i + 1] === "/")) i++;
            i += 2;
            continue;
          }

          // Direct structure delimiters
          if (char === "{") { tokens.push({ type: "brace-open", value: "{" }); i++; continue; }
          if (char === "}") { tokens.push({ type: "brace-close", value: "}" }); i++; continue; }
          if (char === "[") { tokens.push({ type: "bracket-open", value: "[" }); i++; continue; }
          if (char === "]") { tokens.push({ type: "bracket-close", value: "]" }); i++; continue; }
          if (char === ":") { tokens.push({ type: "colon", value: ":" }); i++; continue; }
          if (char === ",") { tokens.push({ type: "comma", value: "," }); i++; continue; }

          // String parsing (supports curved/smart quotes, single, and double quotes)
          if (char === '"' || char === "'" || char === "“" || char === "”" || char === "‘" || char === "’") {
            const quoteChar = (char === "“" || char === "”") ? '"' : (char === "‘" || char === "’") ? "'" : char;
            let val = "";
            i++; // skip opening quote character
            let escaped = false;
            while (i < raw.length) {
              const nextChar = raw[i];
              if (escaped) {
                val += nextChar;
                escaped = false;
                i++;
              } else if (nextChar === "\\") {
                escaped = true;
                i++;
              } else if (
                nextChar === quoteChar ||
                (quoteChar === '"' && (nextChar === "“" || nextChar === "”")) ||
                (quoteChar === "'" && (nextChar === "‘" || nextChar === "’"))
              ) {
                i++; // skip closing quote character
                break;
              } else if (nextChar === "\n" || nextChar === "\r") {
                // Auto-close string if newline is encountered
                break;
              } else {
                val += nextChar;
                i++;
              }
            }
            tokens.push({ type: "string", value: val });
            continue;
          }

          // Number parsing
          if (/[0-9.-]/.test(char)) {
            let numStr = "";
            while (i < raw.length && /[0-9.eE+-]/.test(raw[i])) {
              numStr += raw[i];
              i++;
            }
            const num = Number(numStr);
            if (!isNaN(num) && numStr !== "") {
              tokens.push({ type: "number", value: num });
            } else {
              tokens.push({ type: "string", value: numStr });
            }
            continue;
          }

          // Words / Unquoted Keys / Keywords
          if (/[a-zA-Z0-9_$]/.test(char)) {
            let word = "";
            while (i < raw.length && /[a-zA-Z0-9_$-]/.test(raw[i])) {
              word += raw[i];
              i++;
            }
            const upper = word.toUpperCase();
            if (upper === "TRUE") {
              tokens.push({ type: "boolean", value: true });
            } else if (upper === "FALSE") {
              tokens.push({ type: "boolean", value: false });
            } else if (upper === "NULL" || upper === "UNDEFINED") {
              tokens.push({ type: "null", value: null });
            } else {
              tokens.push({ type: "string", value: word });
            }
            continue;
          }

          i++; // skip unrecognized characters
        }

        // Parser phase
        let tokenIndex = 0;
        const peek = () => tokens[tokenIndex];
        const next = () => tokens[tokenIndex++];

        const parseVal = (): any => {
          const t = peek();
          if (!t) return null;

          if (t.type === "brace-open") {
            return parseObj();
          }
          if (t.type === "bracket-open") {
            return parseArr();
          }
          if (t.type === "string" && tokens[tokenIndex + 1]?.type === "colon") {
            return parseImplicitObj();
          }
          if (t.type === "string" || t.type === "number" || t.type === "boolean" || t.type === "null") {
            next();
            return t.value;
          }
          return null;
        };

        const parseObj = (): any => {
          next(); // consume '{'
          const obj: any = {};

          while (tokenIndex < tokens.length) {
            let t = peek();
            if (!t) break;

            if (t.type === "brace-close") {
              next(); // consume '}'
              return obj;
            }

            if (t.type === "bracket-close") {
              return obj; // auto-close object if we escaped parent bracket scope
            }

            let key = "";
            if (t.type === "string") {
              key = t.value;
              next();
            } else if (t.type === "number" || t.type === "boolean") {
              key = String(t.value);
              next();
            } else if (t.type === "brace-open" || t.type === "bracket-open") {
              // Try to recover from unexpected structural token
              parseVal();
              continue;
            } else if (t.type === "colon" || t.type === "comma") {
              next();
              continue;
            } else {
              next();
              continue;
            }

            t = peek();
            if (t && t.type === "colon") {
              next();
            }

            const val = parseVal();
            obj[key] = val;

            t = peek();
            if (t && t.type === "comma") {
              next();
            }
          }
          return obj;
        };

        const parseImplicitObj = (): any => {
          const obj: any = {};
          while (tokenIndex < tokens.length) {
            let t = peek();
            if (!t) break;

            if (t.type === "brace-close" || t.type === "bracket-close" || t.type === "comma") {
              break;
            }

            let key = "";
            if (t.type === "string") {
              key = t.value;
              next();
            } else {
              break;
            }

            t = peek();
            if (t && t.type === "colon") {
              next();
            }

            const val = parseVal();
            obj[key] = val;

            t = peek();
            if (t && t.type === "comma") {
              next();
            }
          }
          return obj;
        };

        const parseArr = (): any => {
          next(); // consume '['
          const arr: any[] = [];

          while (tokenIndex < tokens.length) {
            let t = peek();
            if (!t) break;

            if (t.type === "bracket-close") {
              next(); // consume ']'
              return arr;
            }

            if (t.type === "brace-close") {
              return arr; // auto-close array if bracket was missing
            }

            if (t.type === "comma") {
              next();
              continue;
            }

            const val = parseVal();
            arr.push(val);

            t = peek();
            if (t && t.type === "comma") {
              next();
            }
          }
          return arr;
        };

        const parsedResult = parseVal();
        if (parsedResult === null || parsedResult === undefined) {
          throw new Error("Unable to parse JSON structure. Root object or array structure is corrupt.");
        }

        setOutput(JSON.stringify(parsedResult, null, 2));
        setError(null);
      } catch (err: any) {
        setError(err.message || "Failed to repair JSON automatically.");
        setOutput("");
      } finally {
        setIsLoading(false);
      }
    }, 200);
  };

  useEffect(() => {
    repairJson();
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

  const highlightJson = (jsonText: string) => {
    if (!jsonText) return "";
    let escaped = jsonText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      (match) => {
        let cls = "text-amber-600 dark:text-amber-400";
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = "text-indigo-600 dark:text-brand-400 font-semibold";
          } else {
            cls = "text-emerald-650 dark:text-emerald-505";
          }
        } else if (/true|false/.test(match)) {
          cls = "text-sky-600 dark:text-sky-400 font-bold";
        } else if (/null/.test(match)) {
          cls = "text-rose-500 dark:text-rose-400";
        }
        return `<span class="${cls}">${match}</span>`;
      }
    );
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

      {/* Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="space-y-2">
          <label htmlFor="json-repair-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Deformed or Corrupt JSON Input
          </label>
          <textarea
            id="json-repair-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Paste raw, invalid, or JavaScript-style JSON here...\n\nExample:\n{\n  name: 'ToolVerse',\n  features: ["fast", "secure",\n  count: 10,\n}`}
            className="w-full h-96 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-605 resize-none"
          />
        </div>

        {/* Output */}
        <div className="space-y-2 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-500" /> Clean Repaired Output JSON
            </span>
            {output && (
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : null}
                Copy Valid JSON
              </button>
            )}
          </div>
          <div className="relative flex-grow min-h-96 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 overflow-auto font-mono text-sm shadow-inner">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80 dark:bg-slate-950/80">
                <div className="w-6 h-6 border-2 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            {error && (
              <div className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl p-3.5">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-xs md:text-sm">
                  <p className="font-semibold font-sans">Repair Failed</p>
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
                Awaiting input to repair...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
