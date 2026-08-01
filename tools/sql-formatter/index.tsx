"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle } from "lucide-react";

export default function SqlFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indent, setIndent] = useState("2");
  const [casing, setCasing] = useState<"upper" | "lower" | "preserve">("upper");
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatSql = () => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }

    try {
      const spaceChar = indent === "tab" ? "\t" : " ".repeat(parseInt(indent, 10));
      
      const mainKeywords = [
        "SELECT", "FROM", "WHERE", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET",
        "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM", "LEFT JOIN", "RIGHT JOIN",
        "INNER JOIN", "CROSS JOIN", "JOIN", "UNION", "EXCEPT", "INTERSECT", "CREATE TABLE", 
        "ALTER TABLE", "DROP TABLE", "INSERT", "DELETE", "TRUNCATE"
      ];
      
      const minorKeywords = ["AND", "OR", "ON", "USING", "WHEN", "THEN", "ELSE", "END"];

      // Normalize spaces, commas, parentheses
      let cleaned = input
        .replace(/\s+/g, " ")
        .replace(/\s*\(\s*/g, " ( ")
        .replace(/\s*\)\s*/g, " ) ")
        .replace(/\s*,\s*/g, ", ")
        .trim();

      const tokens = cleaned.split(" ");
      let result = "";
      let indentLevel = 0;

      for (let i = 0; i < tokens.length; i++) {
        let token = tokens[i];
        if (!token) continue;
        
        let tokenUpper = token.toUpperCase();

        // Handle closing parenthesis
        if (token === ")") {
          indentLevel = Math.max(0, indentLevel - 1);
          result = result.trimEnd();
          result += "\n" + spaceChar.repeat(indentLevel) + ")";
          continue;
        }

        // Match multi-word main keywords
        let matchedMain = mainKeywords.find(k => {
          let parts = k.split(" ");
          for (let j = 0; j < parts.length; j++) {
            if (tokens[i + j]?.toUpperCase() !== parts[j]) return false;
          }
          return true;
        });

        if (matchedMain) {
          const formattedKeyword = casing === "upper" 
            ? matchedMain 
            : casing === "lower" 
            ? matchedMain.toLowerCase() 
            : matchedMain;

          result = result.trimEnd();
          if (i > 0) result += "\n";
          result += spaceChar.repeat(indentLevel) + formattedKeyword + " ";
          
          // Skip the extra keyword tokens we consumed
          i += matchedMain.split(" ").length - 1;
          continue;
        }

        // Match minor keywords
        let matchedMinor = minorKeywords.find(k => tokenUpper === k);
        if (matchedMinor) {
          const formattedMinor = casing === "upper" 
            ? matchedMinor 
            : casing === "lower" 
            ? matchedMinor.toLowerCase() 
            : matchedMinor;

          result = result.trimEnd();
          result += "\n" + spaceChar.repeat(indentLevel + 1) + formattedMinor + " ";
          continue;
        }

        // Handle comma listing (split onto new lines for column names)
        if (token.endsWith(",")) {
          const cleanToken = casing === "upper" && mainKeywords.includes(tokenUpper.slice(0, -1))
            ? tokenUpper
            : casing === "lower" && mainKeywords.includes(tokenUpper.slice(0, -1))
            ? token.toLowerCase()
            : token;

          result += cleanToken + "\n" + spaceChar.repeat(indentLevel + 1);
          continue;
        }

        // Handle opening parenthesis
        if (token === "(") {
          result = result.trimEnd();
          result += " (\n";
          indentLevel++;
          result += spaceChar.repeat(indentLevel);
          continue;
        }

        // Normal word/argument
        result += token + " ";
      }

      // Final clean up and syntax highlight-ready text
      setOutput(result.trim());
      setError(null);
    } catch (e: any) {
      setError("An error occurred during query formatting.");
      setOutput("");
    }
  };

  useEffect(() => {
    formatSql();
  }, [input, indent, casing]);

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

  const highlightSql = (sqlText: string) => {
    if (!sqlText) return "";
    
    // HTML escapes
    let escaped = sqlText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // Match strings, keywords, or numbers in a single pass to prevent nested HTML tag corruptions
    const combinedRegex = /('[^']*'|"[^"]*"|\b(?:SELECT|FROM|WHERE|GROUP\s+BY|ORDER\s+BY|HAVING|LIMIT|OFFSET|INSERT\s+INTO|VALUES|UPDATE|SET|DELETE\s+FROM|LEFT\s+JOIN|RIGHT\s+JOIN|INNER\s+JOIN|CROSS\s+JOIN|JOIN|UNION|AND|OR|ON|USING|CREATE\s+TABLE|ALTER\s+TABLE|DROP\s+TABLE)\b|\b\d+\b)/gi;

    return escaped.replace(combinedRegex, (match) => {
      if (match.startsWith("'") || match.startsWith('"')) {
        return `<span class="text-emerald-600 dark:text-emerald-450">${match}</span>`;
      }
      if (/^\d+$/.test(match)) {
        return `<span class="text-amber-600 dark:text-amber-400">${match}</span>`;
      }
      // Otherwise it is an SQL keyword
      return `<span class="text-indigo-600 dark:text-brand-400 font-bold">${match}</span>`;
    });
  };

  return (
    <div className="space-y-6">
      {/* Options Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/60">
        <div className="flex flex-wrap items-center gap-4">
          {/* Indentation */}
          <div className="flex items-center gap-2">
            <label htmlFor="sql-indent-select" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Indentation:
            </label>
            <select
              id="sql-indent-select"
              value={indent}
              onChange={(e) => setIndent(e.target.value)}
              className="text-sm px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-750 dark:text-slate-200"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tab Indent</option>
            </select>
          </div>

          {/* Casing */}
          <div className="flex items-center gap-2">
            <label htmlFor="sql-casing-select" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Keyword Casing:
            </label>
            <select
              id="sql-casing-select"
              value={casing}
              onChange={(e) => setCasing(e.target.value as any)}
              className="text-sm px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-750 dark:text-slate-200"
            >
              <option value="upper">UPPERCASE</option>
              <option value="lower">lowercase</option>
              <option value="preserve">Preserve</option>
            </select>
          </div>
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
          <label htmlFor="sql-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Raw SQL Input
          </label>
          <textarea
            id="sql-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="select id, name, description from users left join roles on users.role_id = roles.id where active = 1 group by roles.id order by name desc;"
            className="w-full h-80 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 resize-none"
          />
        </div>

        {/* Output */}
        <div className="space-y-2 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Beautified SQL Query
            </span>
            {output && (
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : null}
                Copy Query
              </button>
            )}
          </div>
          <div className="relative flex-grow min-h-80 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 overflow-auto font-mono text-sm shadow-inner">
            {error && (
              <div className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl p-3.5">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-xs md:text-sm">
                  <p className="font-semibold font-sans">Formatting Error</p>
                  <p className="mt-1 opacity-90 leading-relaxed font-mono">{error}</p>
                </div>
              </div>
            )}

            {!error && output && (
              <pre
                className="bg-transparent border-0 p-0 m-0 leading-relaxed whitespace-pre"
                dangerouslySetInnerHTML={{ __html: highlightSql(output) }}
              />
            )}

            {!error && !output && (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-650 text-xs italic select-none py-12">
                Awaiting valid SQL input...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
