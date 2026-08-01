"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle, CheckCircle, ChevronDown, ChevronRight } from "lucide-react";

// Collapsible JSON Tree Node Component
interface TreeNodeProps {
  name: string | number;
  value: any;
  isLast: boolean;
  depth: number;
}

function JsonTreeNode({ name, value, isLast, depth }: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(depth < 3);

  const indent = "  ".repeat(depth);
  const type = typeof value;

  if (value === null) {
    return (
      <div className="leading-relaxed">
        <span className="text-slate-400 dark:text-slate-500">{indent}</span>
        {name !== "" && (
          <span className="text-indigo-600 dark:text-brand-400 font-semibold">{`"${name}": `}</span>
        )}
        <span className="text-rose-500 dark:text-rose-400 font-semibold">null</span>
        {!isLast && <span className="text-slate-400 dark:text-slate-500">,</span>}
      </div>
    );
  }

  if (type === "boolean") {
    return (
      <div className="leading-relaxed">
        <span className="text-slate-400 dark:text-slate-500">{indent}</span>
        {name !== "" && (
          <span className="text-indigo-600 dark:text-brand-400 font-semibold">{`"${name}": `}</span>
        )}
        <span className="text-sky-600 dark:text-sky-400 font-bold">{value.toString()}</span>
        {!isLast && <span className="text-slate-400 dark:text-slate-500">,</span>}
      </div>
    );
  }

  if (type === "number") {
    return (
      <div className="leading-relaxed">
        <span className="text-slate-400 dark:text-slate-500">{indent}</span>
        {name !== "" && (
          <span className="text-indigo-600 dark:text-brand-400 font-semibold">{`"${name}": `}</span>
        )}
        <span className="text-amber-600 dark:text-amber-400">{value}</span>
        {!isLast && <span className="text-slate-400 dark:text-slate-500">,</span>}
      </div>
    );
  }

  if (type === "string") {
    return (
      <div className="leading-relaxed">
        <span className="text-slate-400 dark:text-slate-500">{indent}</span>
        {name !== "" && (
          <span className="text-indigo-600 dark:text-brand-400 font-semibold">{`"${name}": `}</span>
        )}
        <span className="text-emerald-600 dark:text-emerald-500">{`"${value}"`}</span>
        {!isLast && <span className="text-slate-400 dark:text-slate-500">,</span>}
      </div>
    );
  }

  if (Array.isArray(value)) {
    const isEmpty = value.length === 0;
    return (
      <div className="leading-relaxed">
        <div className="flex items-center select-none cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <span className="text-slate-400 dark:text-slate-500">{indent}</span>
          {!isEmpty && (
            <span className="text-slate-400 hover:text-slate-600 mr-0.5">
              {isExpanded ? <ChevronDown className="w-3.5 h-3.5 inline" /> : <ChevronRight className="w-3.5 h-3.5 inline" />}
            </span>
          )}
          {name !== "" && (
            <span className="text-indigo-600 dark:text-brand-400 font-semibold">{`"${name}": `}</span>
          )}
          <span className="text-slate-700 dark:text-slate-300">{"["}</span>
          {!isExpanded && <span className="text-slate-400 dark:text-slate-600 text-xs px-1">{` ${value.length} items `}</span>}
          {!isExpanded && <span className="text-slate-700 dark:text-slate-300">{"]"}</span>}
          {!isExpanded && !isLast && <span className="text-slate-400 dark:text-slate-500">,</span>}
        </div>
        {isExpanded && !isEmpty && (
          <div className="border-l border-slate-200 dark:border-slate-800 ml-1">
            {value.map((item, index) => (
              <JsonTreeNode
                key={index}
                name=""
                value={item}
                isLast={index === value.length - 1}
                depth={depth + 1}
              />
            ))}
          </div>
        )}
        {isExpanded && (
          <div>
            <span className="text-slate-400 dark:text-slate-500">{indent}</span>
            <span className="text-slate-700 dark:text-slate-300">{"]"}</span>
            {!isLast && <span className="text-slate-400 dark:text-slate-500">,</span>}
          </div>
        )}
      </div>
    );
  }

  if (type === "object") {
    const keys = Object.keys(value);
    const isEmpty = keys.length === 0;
    return (
      <div className="leading-relaxed">
        <div className="flex items-center select-none cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <span className="text-slate-400 dark:text-slate-500">{indent}</span>
          {!isEmpty && (
            <span className="text-slate-400 hover:text-slate-600 mr-0.5">
              {isExpanded ? <ChevronDown className="w-3.5 h-3.5 inline" /> : <ChevronRight className="w-3.5 h-3.5 inline" />}
            </span>
          )}
          {name !== "" && (
            <span className="text-indigo-600 dark:text-brand-400 font-semibold">{`"${name}": `}</span>
          )}
          <span className="text-slate-700 dark:text-slate-300">{"{"}</span>
          {!isExpanded && <span className="text-slate-400 dark:text-slate-600 text-xs px-1">{` ... `}</span>}
          {!isExpanded && <span className="text-slate-700 dark:text-slate-300">{"}"}</span>}
          {!isExpanded && !isLast && <span className="text-slate-400 dark:text-slate-500">,</span>}
        </div>
        {isExpanded && !isEmpty && (
          <div className="border-l border-slate-200 dark:border-slate-800 ml-1">
            {keys.map((key, index) => (
              <JsonTreeNode
                key={key}
                name={key}
                value={value[key]}
                isLast={index === keys.length - 1}
                depth={depth + 1}
              />
            ))}
          </div>
        )}
        {isExpanded && (
          <div>
            <span className="text-slate-400 dark:text-slate-500">{indent}</span>
            <span className="text-slate-700 dark:text-slate-300">{"}"}</span>
            {!isLast && <span className="text-slate-400 dark:text-slate-500">,</span>}
          </div>
        )}
      </div>
    );
  }

  return null;
}

export default function JsonValidator() {
  const [input, setInput] = useState("");
  const [parsedData, setParsedData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorDetails, setErrorDetails] = useState<{ line?: number; column?: number; position?: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [viewMode, setViewMode] = useState<"tree" | "text">("tree");

  useEffect(() => {
    if (!input.trim()) {
      setParsedData(null);
      setError(null);
      setErrorDetails(null);
      return;
    }

    try {
      const parsed = JSON.parse(input);
      setParsedData(parsed);
      setError(null);
      setErrorDetails(null);
    } catch (err: any) {
      setParsedData(null);
      const errMsg = err.message || "Invalid JSON format";
      setError(errMsg);

      // Extract error details if available from Chrome/V8 JSON.parse error message
      // E.g., "Unexpected token } in JSON at position 40" or "at line 2 column 5"
      let position: number | undefined;
      let line: number | undefined;
      let column: number | undefined;

      const posMatch = errMsg.match(/at position (\d+)/i);
      if (posMatch) {
        position = parseInt(posMatch[1], 10);
      }

      const lineColMatch = errMsg.match(/line (\d+) column (\d+)/i);
      if (lineColMatch) {
        line = parseInt(lineColMatch[1], 10);
        column = parseInt(lineColMatch[2], 10);
      } else if (position !== undefined) {
        // Calculate line and column manually based on character position
        const lines = input.slice(0, position).split("\n");
        line = lines.length;
        column = lines[lines.length - 1].length + 1;
      }

      setErrorDetails({ line, column, position });
    }
  }, [input]);

  const handleReset = () => {
    setInput("");
    setParsedData(null);
    setError(null);
    setErrorDetails(null);
  };

  const handleCopy = () => {
    if (!input) return;
    navigator.clipboard.writeText(input);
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
        <div className="flex items-center gap-2">
          {parsedData && (
            <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-0.5 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => setViewMode("tree")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  viewMode === "tree"
                    ? "bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                Tree View
              </button>
              <button
                onClick={() => setViewMode("text")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  viewMode === "text"
                    ? "bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                Formatted Text
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            disabled={!input}
            className="px-3 py-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl transition-all duration-200 disabled:opacity-50"
          >
            {copied ? <Check className="w-3.5 h-3.5 inline mr-1 text-emerald-500" /> : null}
            Copy Raw JSON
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
        {/* Input area */}
        <div className="space-y-2">
          <label htmlFor="validator-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            JSON Input
          </label>
          <textarea
            id="validator-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste your JSON content to validate...\nExample: {"version": 1.2, "status": "active"}'
            className="w-full h-96 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 resize-none"
          />
        </div>

        {/* Output & Validation status */}
        <div className="space-y-2 flex flex-col">
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Validation Result
          </span>

          <div className="relative flex-grow min-h-96 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-6 overflow-auto font-sans">
            {/* Status indicators */}
            {!input.trim() && (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-600 text-xs italic select-none py-12">
                Awaiting JSON input for real-time validation...
              </div>
            )}

            {input.trim() && error && (
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-2xl p-4">
                  <AlertCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-bold">Validation Status: Failed</p>
                    <p className="mt-1 opacity-90 leading-relaxed font-mono text-xs">{error}</p>
                  </div>
                </div>

                {errorDetails && (
                  <div className="bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-2 text-xs md:text-sm">
                    <p className="font-semibold text-slate-700 dark:text-slate-300">Point of Failure Details:</p>
                    <ul className="list-disc list-inside space-y-1 text-slate-650 dark:text-slate-400 font-mono text-xs">
                      {errorDetails.line !== undefined && <li>Line: {errorDetails.line}</li>}
                      {errorDetails.column !== undefined && <li>Column: {errorDetails.column}</li>}
                      {errorDetails.position !== undefined && <li>Character index: {errorDetails.position}</li>}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {input.trim() && !error && parsedData !== null && (
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-emerald-600 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl p-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-bold">Validation Status: Valid JSON</p>
                    <p className="mt-0.5 opacity-90 text-xs">The syntax conforms fully to RFC 8259 specifications.</p>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                    {viewMode === "tree" ? "Collapsible Structure Tree:" : "Formatted Content:"}
                  </p>
                  {viewMode === "tree" ? (
                    <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-4 overflow-x-auto font-mono text-xs text-slate-850 dark:text-slate-200 shadow-inner max-h-64">
                      <JsonTreeNode name="" value={parsedData} isLast={true} depth={0} />
                    </div>
                  ) : (
                    <pre className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-4 overflow-x-auto font-mono text-xs text-slate-850 dark:text-slate-200 max-h-64 shadow-inner">
                      {JSON.stringify(parsedData, null, 2)}
                    </pre>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
