"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, LayoutGrid, Eye, Columns } from "lucide-react";

// Safe lightweight client-side Markdown to HTML parser
function parseMarkdownToHtml(md: string): string {
  if (!md) return "";

  // Basic HTML escaping
  let html = md
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Headers (# H1, ## H2, ### H3)
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-base font-bold mt-4 mb-2 text-slate-800 dark:text-slate-100">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-lg font-bold border-b border-slate-100 dark:border-slate-800 pb-1 mt-6 mb-3 text-slate-800 dark:text-slate-100">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-xl font-extrabold pb-2 mt-6 mb-4 text-slate-900 dark:text-white">$1</h1>');

  // Bold (**text**)
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-white">$1</strong>');
  
  // Italics (*text*)
  html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');

  // Code Blocks (```code```)
  html = html.replace(/```([\s\S]*?)```/g, '<pre class="bg-slate-100 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs my-4 overflow-x-auto text-slate-700 dark:text-slate-300">$1</pre>');

  // Inline Code (`code`)
  html = html.replace(/`(.*?)`/g, '<code class="bg-slate-150 dark:bg-slate-800/80 px-1.5 py-0.5 rounded text-xs text-rose-500 font-mono">$1</code>');

  // Blockquotes (> quote)
  html = html.replace(/^\> (.*$)/gim, '<blockquote class="border-l-4 border-slate-300 dark:border-slate-700 pl-4 py-1 italic text-slate-500 dark:text-slate-400 my-4">$1</blockquote>');

  // Bullet Lists (- item or * item)
  html = html.replace(/^\- (.*$)/gim, '<li class="list-disc list-inside ml-4 text-slate-650 dark:text-slate-400">$1</li>');
  html = html.replace(/^\* (.*$)/gim, '<li class="list-disc list-inside ml-4 text-slate-650 dark:text-slate-400">$1</li>');

  // Hyperlinks ([label](url))
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-brand-600 dark:text-brand-400 hover:underline">$1</a>');

  // Paragraphs / line breaks
  html = html.replace(/\n\n/g, "<br/><br/>");

  return html;
}

export default function MarkdownPreview() {
  const [input, setInput] = useState(
    `# Hello World\n\nThis is a **Markdown Preview** tool on ToolVerse.\n\n## Features\n- Real-time client-side rendering\n- Responsive split-pane design\n- Custom HTML compiler\n\n## Code Example\n\`\`\`javascript\nconst hello = "ToolVerse";\nconsole.log(\`Hello \${hello}!\`);\n\`\`\`\n\nWrite some \`markdown\` and test it live!`
  );
  const [output, setOutput] = useState("");
  const [viewMode, setViewMode] = useState<"split" | "editor" | "preview">("split");
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    setOutput(parseMarkdownToHtml(input));
  }, [input]);

  const handleReset = () => {
    setInput("");
    setOutput("");
  };

  const handleCopyHtml = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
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
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setViewMode("split")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
              viewMode === "split"
                ? "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-350"
            }`}
          >
            <Columns className="w-3.5 h-3.5" /> Split Screen
          </button>
          <button
            onClick={() => setViewMode("editor")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
              viewMode === "editor"
                ? "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-350"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> Editor Only
          </button>
          <button
            onClick={() => setViewMode("preview")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
              viewMode === "preview"
                ? "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-sm"
                : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-350"
            }`}
          >
            <Eye className="w-3.5 h-3.5" /> Preview Only
          </button>
        </div>

        <div className="flex items-center gap-2">
          {output && (
            <button
              onClick={handleCopyHtml}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 rounded-xl transition-all duration-150 shadow-sm"
            >
              {copiedHtml ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" /> HTML Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy HTML
                </>
              )}
            </button>
          )}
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

      {/* Editor Grid */}
      <div
        className={`grid gap-6 ${
          viewMode === "split" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {/* Input box */}
        {(viewMode === "split" || viewMode === "editor") && (
          <div className="space-y-2">
            <label htmlFor="markdown-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Markdown Editor
            </label>
            <textarea
              id="markdown-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Start writing markdown here..."
              className="w-full h-96 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-650 resize-none"
            />
          </div>
        )}

        {/* Preview box */}
        {(viewMode === "split" || viewMode === "preview") && (
          <div className="space-y-2 flex flex-col">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Live Preview Rendering
            </span>
            <div className="flex-grow h-96 p-6 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl overflow-auto select-text">
              {output ? (
                <div
                  className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-350 space-y-3 leading-relaxed text-sm md:text-base"
                  dangerouslySetInnerHTML={{ __html: output }}
                />
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-600 text-xs italic select-none">
                  Awaiting markdown text...
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
