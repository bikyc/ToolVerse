"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle } from "lucide-react";

export default function XmlFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [indent, setIndent] = useState("2");
  const [isMinify, setIsMinify] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formatXml = () => {
    if (!input.trim()) {
      setOutput("");
      setError(null);
      return;
    }

    try {
      const spaceChar = indent === "tab" ? "\t" : " ".repeat(parseInt(indent, 10));
      
      // Clean tags separation
      let cleanXml = input
        .replace(/>\s*</g, "><")
        .replace(/\s*=\s*/g, "=")
        .trim();

      if (isMinify) {
        setOutput(cleanXml);
        setError(null);
        return;
      }

      const nodes = cleanXml.match(/<[^>]+>|[^<]+/g);
      if (!nodes) {
        setOutput(cleanXml);
        setError(null);
        return;
      }

      let result = "";
      let indentLevel = 0;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        // 1. Closing tag
        if (node.startsWith("</")) {
          indentLevel = Math.max(0, indentLevel - 1);
          result += "\n" + spaceChar.repeat(indentLevel) + node;
        }
        // 2. Declaration/Comment/Self-closing tag
        else if (node.startsWith("<?") || node.startsWith("<!") || node.endsWith("/>")) {
          result += "\n" + spaceChar.repeat(indentLevel) + node;
        }
        // 3. Opening tag
        else if (node.startsWith("<")) {
          const tagMatch = node.match(/<([^\s>]+)/);
          const tagName = tagMatch ? tagMatch[1] : null;
          const nextNode = nodes[i + 1];
          const thirdNode = nodes[i + 2];

          // Check if single line format is applicable: e.g. <title>Text</title>
          if (
            tagName &&
            nextNode &&
            !nextNode.startsWith("<") &&
            thirdNode === `</${tagName}>`
          ) {
            result += "\n" + spaceChar.repeat(indentLevel) + node + nextNode + thirdNode;
            i += 2; // skip text and closing tag
          } else {
            result += "\n" + spaceChar.repeat(indentLevel) + node;
            indentLevel++;
          }
        }
        // 4. Plain text
        else {
          result += "\n" + spaceChar.repeat(indentLevel) + node.trim();
        }
      }

      setOutput(result.trim());
      setError(null);
    } catch (e: any) {
      setError("Failed to format XML. Please verify syntax tags.");
      setOutput("");
    }
  };

  useEffect(() => {
    formatXml();
  }, [input, indent, isMinify]);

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

  const highlightXml = (xmlText: string) => {
    if (!xmlText) return "";
    let escaped = xmlText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    // XML highlighting
    return escaped
      // Highlight attributes: name="value" -> name=<span class="...">"value"</span>
      .replace(/(\s[a-zA-Z0-9:-]+)=(&quot;.*?&quot;|'.*?')/g, ' $1=<span class="text-amber-600 dark:text-amber-450">$2</span>')
      // Highlight tags: &lt;tagname and &lt;/tagname
      .replace(/(&lt;\/?[a-zA-Z0-9:-]+)/g, '<span class="text-indigo-600 dark:text-brand-400 font-bold">$1</span>')
      // Highlight ending brackets: &gt; and /&gt;
      .replace(/(\/?&gt;)/g, '<span class="text-indigo-600 dark:text-brand-400 font-bold">$1</span>')
      // Highlight comments
      .replace(/(&lt;!--.*?--&gt;)/g, '<span class="text-slate-400 dark:text-slate-500 italic">$1</span>');
  };

  return (
    <div className="space-y-6">
      {/* Options Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/60">
        <div className="flex items-center gap-4">
          {/* Indent size selection */}
          <div className="flex items-center gap-2">
            <label htmlFor="xml-indent-select" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Indentation:
            </label>
            <select
              id="xml-indent-select"
              value={indent}
              onChange={(e) => setIndent(e.target.value)}
              disabled={isMinify}
              className="text-sm px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-medium text-slate-750 dark:text-slate-200 disabled:opacity-50"
            >
              <option value="2">2 Spaces</option>
              <option value="4">4 Spaces</option>
              <option value="tab">Tab Indent</option>
            </select>
          </div>

          {/* Minify option */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinify(!isMinify)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${
                isMinify
                  ? "bg-brand-50 border-brand-200 text-brand-650 dark:bg-brand-950/40 dark:border-brand-900/50 dark:text-brand-400"
                  : "bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-900 dark:border-slate-800"
              }`}
            >
              {isMinify ? "Format XML" : "Minify XML"}
            </button>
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
          <label htmlFor="xml-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Raw XML Input
          </label>
          <textarea
            id="xml-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='<?xml version="1.0" encoding="UTF-8"?><note><to>User</to><from>ToolVerse</from><heading>Reminder</heading><body>Don&apos;t forget to validate XML!</body></note>'
            className="w-full h-80 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 resize-none"
          />
        </div>

        {/* Output */}
        <div className="space-y-2 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Beautified XML Output
            </span>
            {output && (
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : null}
                Copy XML
              </button>
            )}
          </div>
          <div className="relative flex-grow min-h-80 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 overflow-auto font-mono text-sm shadow-inner">
            {error && (
              <div className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl p-3.5">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-xs md:text-sm">
                  <p className="font-semibold font-sans">XML Syntax Error</p>
                  <p className="mt-1 opacity-90 leading-relaxed font-mono">{error}</p>
                </div>
              </div>
            )}

            {!error && output && (
              <pre
                className="bg-transparent border-0 p-0 m-0 leading-relaxed whitespace-pre"
                dangerouslySetInnerHTML={{ __html: highlightXml(output) }}
              />
            )}

            {!error && !output && (
              <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-650 text-xs italic select-none py-12">
                Awaiting valid XML input...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
