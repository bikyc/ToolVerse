"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle } from "lucide-react";

export default function YamlFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"format" | "to-json">("format");
  const [indent, setIndent] = useState("2");
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Very basic safe client-side YAML to Object parser for the conversion feature
  const parseYamlToObject = (yamlText: string): any => {
    const lines = yamlText.split("\n");
    const result: any = {};
    const stack: { indent: number; obj: any; currentKey?: string }[] = [{ indent: -1, obj: result }];

    for (let line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;

      const indentLevel = line.search(/\S/);
      
      // Determine parent scope by tracking indentation level stack
      while (stack.length > 1 && stack[stack.length - 1].indent >= indentLevel) {
        stack.pop();
      }

      const parent = stack[stack.length - 1];

      // Array list item check
      if (trimmed.startsWith("-")) {
        const itemValStr = trimmed.substring(1).trim();
        const value = parseYamlValue(itemValStr);

        if (parent.currentKey !== undefined) {
          if (!Array.isArray(parent.obj[parent.currentKey])) {
            parent.obj[parent.currentKey] = [];
          }
          parent.obj[parent.currentKey].push(value);
        }
      } 
      // Key-Value check
      else if (trimmed.includes(":")) {
        const colonIdx = trimmed.indexOf(":");
        const rawKey = trimmed.substring(0, colonIdx).trim().replace(/^['"]|['"]$/g, "");
        const rawVal = trimmed.substring(colonIdx + 1).trim();

        if (rawVal === "") {
          // Nested object structure
          const newObj = {};
          if (Array.isArray(parent.obj)) {
            parent.obj.push({ [rawKey]: newObj });
          } else {
            parent.obj[rawKey] = newObj;
          }
          stack.push({ indent: indentLevel, obj: newObj, currentKey: rawKey });
        } else {
          // Standard key-value
          const parsedVal = parseYamlValue(rawVal);
          if (Array.isArray(parent.obj)) {
            parent.obj.push({ [rawKey]: parsedVal });
          } else {
            parent.obj[rawKey] = parsedVal;
          }
          // Set parent's active key if needed
          parent.currentKey = rawKey;
        }
      }
    }

    return result;
  };

  const parseYamlValue = (valStr: string) => {
    const cleaned = valStr.trim().replace(/^['"]|['"]$/g, "");
    if (cleaned === "true") return true;
    if (cleaned === "false") return false;
    if (cleaned === "null") return null;
    const num = Number(cleaned);
    if (!isNaN(num) && cleaned !== "") return num;
    return cleaned;
  };

  const formatYamlText = () => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }

    try {
      const parsed = parseYamlToObject(input);
      
      if (mode === "to-json") {
        setOutput(JSON.stringify(parsed, null, 2));
        setError(null);
        return;
      }

      // Format YAML (re-serialize object back to clean YAML representation)
      const indentSize = parseInt(indent, 10);
      const serializeYaml = (obj: any, depth = 0): string => {
        const space = " ".repeat(depth * indentSize);
        if (obj === null) return "null";
        if (typeof obj === "boolean" || typeof obj === "number") return obj.toString();
        if (typeof obj === "string") return `"${obj}"`;

        if (Array.isArray(obj)) {
          if (obj.length === 0) return "[]";
          return obj
            .map(item => `\n${space}- ${serializeYaml(item, depth + 1).trim()}`)
            .join("");
        }

        if (typeof obj === "object") {
          const keys = Object.keys(obj);
          if (keys.length === 0) return "{}";
          return keys
            .map(key => `\n${space}${key}: ${serializeYaml(obj[key], depth + 1)}`)
            .join("");
        }
        return "";
      };

      const result = serializeYaml(parsed).trim();
      setOutput(result);
      setError(null);
    } catch (e: any) {
      setError("Error parsing YAML. Make sure keys have colons followed by a space (e.g. key: value).");
      setOutput("");
    }
  };

  useEffect(() => {
    formatYamlText();
  }, [input, mode, indent]);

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

  const highlightYaml = (text: string) => {
    if (!text) return "";
    let escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    if (mode === "to-json") {
      // Highlight JSON
      return escaped.replace(
        /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
        (match) => {
          let cls = "text-amber-600 dark:text-amber-400";
          if (/^"/.test(match)) {
            if (/:$/.test(match)) {
              cls = "text-indigo-600 dark:text-brand-400 font-semibold";
            } else {
              cls = "text-emerald-600 dark:text-emerald-500";
            }
          } else if (/true|false/.test(match)) {
            cls = "text-sky-600 dark:text-sky-400 font-bold";
          } else if (/null/.test(match)) {
            cls = "text-rose-500 dark:text-rose-450";
          }
          return `<span class="${cls}">${match}</span>`;
        }
      );
    }

    // Highlight YAML (keys and string/number values)
    return escaped
      // Highlight keys: 'key:' or 'key: '
      .replace(/^([ \t]*[a-zA-Z0-9_-]+:)/gm, '<span class="text-indigo-600 dark:text-brand-400 font-semibold">$1</span>')
      // Highlight list dash: '- '
      .replace(/^([ \t]*- )/gm, '<span class="text-slate-400 dark:text-slate-500 font-bold">$1</span>')
      // Highlight string values
      .replace(/(:\s+)(&quot;.*?&quot;|'.*?')/g, '$1<span class="text-emerald-600 dark:text-emerald-500">$2</span>')
      // Highlight numbers and booleans
      .replace(/(:\s+)(\b(true|false|null)\b|\b\d+\b)/g, '$1<span class="text-amber-600 dark:text-amber-400 font-bold">$2</span>');
  };

  return (
    <div className="space-y-6">
      {/* Options Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/60">
        <div className="flex flex-wrap items-center gap-4">
          {/* Format mode selector */}
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-0.5 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setMode("format")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                mode === "format"
                  ? "bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-350"
              }`}
            >
              Format YAML
            </button>
            <button
              onClick={() => setMode("to-json")}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                mode === "to-json"
                  ? "bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm"
                  : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-350"
              }`}
            >
              Convert to JSON
            </button>
          </div>

          {/* Indent size selection */}
          {mode === "format" && (
            <div className="flex items-center gap-2">
              <label htmlFor="yaml-indent-select" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Indentation:
              </label>
              <select
                id="yaml-indent-select"
                value={indent}
                onChange={(e) => setIndent(e.target.value)}
                className="text-sm px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-750 dark:text-slate-200"
              >
                <option value="2">2 Spaces</option>
                <option value="4">4 Spaces</option>
              </select>
            </div>
          )}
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
          <label htmlFor="yaml-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            YAML Input
          </label>
          <textarea
            id="yaml-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={"# Paste YAML here\napp: ToolVerse\nfeatures:\n  - client-side\n  - open-source\ncount: 10\nactive: true"}
            className="w-full h-80 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 resize-none"
          />
        </div>

        {/* Output */}
        <div className="space-y-2 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              {mode === "to-json" ? "Converted JSON Output" : "Beautified YAML Output"}
            </span>
            {output && (
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : null}
                Copy Result
              </button>
            )}
          </div>
          <div className="relative flex-grow min-h-80 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 overflow-auto font-mono text-sm shadow-inner">
            {error && (
              <div className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl p-3.5">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-xs md:text-sm">
                  <p className="font-semibold font-sans">YAML Parsing Error</p>
                  <p className="mt-1 opacity-90 leading-relaxed font-mono">{error}</p>
                </div>
              </div>
            )}

            {!error && output && (
              <pre
                className="bg-transparent border-0 p-0 m-0 leading-relaxed whitespace-pre"
                dangerouslySetInnerHTML={{ __html: highlightYaml(output) }}
              />
            )}

            {!error && !output && (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-650 text-xs italic select-none py-12">
                Awaiting valid YAML input...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
