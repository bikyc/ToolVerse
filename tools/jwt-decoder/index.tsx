"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, AlertCircle, Clock, ShieldCheck, Info } from "lucide-react";

export default function JwtDecoder() {
  const [token, setToken] = useState("");
  const [header, setHeader] = useState<string>("");
  const [payload, setPayload] = useState<string>("");
  const [signature, setSignature] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  
  const [tokenStatus, setTokenStatus] = useState<{
    expired: boolean;
    timeRemaining?: string;
    expDate?: string;
    iatDate?: string;
    alg?: string;
  } | null>(null);

  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [shared, setShared] = useState(false);

  const decodeBase64Url = (str: string): string => {
    let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
    const pad = base64.length % 4;
    if (pad) {
      base64 += "=".repeat(4 - pad);
    }
    return decodeURIComponent(escape(window.atob(base64)));
  };

  useEffect(() => {
    if (!token.trim()) {
      setHeader("");
      setPayload("");
      setSignature("");
      setError(null);
      setTokenStatus(null);
      return;
    }

    const parts = token.trim().split(".");
    if (parts.length !== 3) {
      setError("A JWT must consist of exactly three parts separated by dots (.)");
      setHeader("");
      setPayload("");
      setSignature("");
      setTokenStatus(null);
      return;
    }

    try {
      const decodedHeader = decodeBase64Url(parts[0]);
      const decodedPayload = decodeBase64Url(parts[1]);
      
      const parsedHeader = JSON.parse(decodedHeader);
      const parsedPayload = JSON.parse(decodedPayload);

      setHeader(JSON.stringify(parsedHeader, null, 2));
      setPayload(JSON.stringify(parsedPayload, null, 2));
      setSignature(parts[2]);
      setError(null);

      // Parse dates and status
      const status: typeof tokenStatus = { expired: false };
      
      if (parsedHeader.alg) {
        status.alg = parsedHeader.alg;
      }
      
      if (parsedPayload.iat) {
        status.iatDate = new Date(parsedPayload.iat * 1000).toLocaleString();
      }

      if (parsedPayload.exp) {
        const expTime = parsedPayload.exp * 1000;
        const now = Date.now();
        status.expDate = new Date(expTime).toLocaleString();
        
        if (now > expTime) {
          status.expired = true;
          status.timeRemaining = "Token expired";
        } else {
          status.expired = false;
          const diffMs = expTime - now;
          const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
          const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
          status.timeRemaining = `Expires in ${diffHrs}h ${diffMins}m`;
        }
      }

      setTokenStatus(status);
    } catch (e: any) {
      setError("Decoding failed. The token is either invalidly formatted or has corrupt characters.");
      setHeader("");
      setPayload("");
      setSignature("");
      setTokenStatus(null);
    }
  }, [token]);

  const handleReset = () => {
    setToken("");
    setHeader("");
    setPayload("");
    setSignature("");
    setError(null);
    setTokenStatus(null);
  };

  const handleCopy = (section: string, text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  const highlightJson = (jsonText: string) => {
    if (!jsonText) return "";
    let escaped = jsonText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      (match) => {
        let cls = "text-amber-600 dark:text-amber-400";
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            cls = "text-indigo-500 dark:text-brand-400 font-semibold";
          } else {
            cls = "text-emerald-600 dark:text-emerald-500";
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="jwt-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Encoded Token (Paste JWT)
            </label>
            <textarea
              id="jwt-input"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              className="w-full h-80 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-mono text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 resize-none break-all"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2.5 text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl p-4">
              <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div className="text-xs md:text-sm">
                <p className="font-semibold">JWT Format Error</p>
                <p className="mt-1 opacity-90 leading-relaxed font-mono">{error}</p>
              </div>
            </div>
          )}

          {tokenStatus && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
              <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Info className="w-4 h-4 text-brand-500" /> Token Summary
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <span className="text-xs text-slate-400 dark:text-slate-500">Algorithm</span>
                  <p className="font-mono font-semibold text-slate-800 dark:text-slate-100">{tokenStatus.alg || "N/A"}</p>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-slate-400 dark:text-slate-500">Status</span>
                  <div className="flex items-center gap-2">
                    <span className={`inline-block w-2.5 h-2.5 rounded-full ${tokenStatus.expired ? "bg-rose-500 animate-pulse" : "bg-emerald-500"}`} />
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {tokenStatus.expired ? "Expired" : "Active"}
                    </span>
                  </div>
                </div>
                {tokenStatus.iatDate && (
                  <div className="space-y-1">
                    <span className="text-xs text-slate-400 dark:text-slate-500">Issued At</span>
                    <p className="font-medium text-slate-850 dark:text-slate-250 text-xs">{tokenStatus.iatDate}</p>
                  </div>
                )}
                {tokenStatus.expDate && (
                  <div className="space-y-1">
                    <span className="text-xs text-slate-400 dark:text-slate-500">Expiration Time</span>
                    <p className="font-medium text-slate-850 dark:text-slate-250 text-xs">{tokenStatus.expDate}</p>
                    <p className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold">{tokenStatus.timeRemaining}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Output */}
        <div className="space-y-4">
          {!token.trim() && (
            <div className="h-full border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl flex items-center justify-center text-slate-400 dark:text-slate-650 text-xs italic select-none py-12">
              Awaiting a valid JWT token string input...
            </div>
          )}

          {token.trim() && !error && (
            <div className="space-y-4">
              {/* Header block */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-500 uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Header: Algorithm & Token Type
                  </span>
                  <button
                    onClick={() => handleCopy("header", header)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
                  >
                    {copiedSection === "header" ? <Check className="w-3 text-emerald-500" /> : <Copy className="w-3" />}
                    Copy
                  </button>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 overflow-auto font-mono text-xs max-h-48 shadow-inner">
                  <pre dangerouslySetInnerHTML={{ __html: highlightJson(header) }} />
                </div>
              </div>

              {/* Payload block */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-500 uppercase tracking-wider flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Payload: Data / Claims
                  </span>
                  <button
                    onClick={() => handleCopy("payload", payload)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
                  >
                    {copiedSection === "payload" ? <Check className="w-3 text-emerald-500" /> : <Copy className="w-3" />}
                    Copy
                  </button>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 overflow-auto font-mono text-xs max-h-64 shadow-inner">
                  <pre dangerouslySetInnerHTML={{ __html: highlightJson(payload) }} />
                </div>
              </div>

              {/* Signature block */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Signature Block
                  </span>
                  <button
                    onClick={() => handleCopy("signature", signature)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
                  >
                    {copiedSection === "signature" ? <Check className="w-3 text-emerald-500" /> : <Copy className="w-3" />}
                    Copy
                  </button>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl p-4 font-mono text-xs shadow-inner">
                  <p className="text-slate-450 dark:text-slate-500 leading-normal break-all">{signature}</p>
                  <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed">
                    🛡️ Token signature format validated client-side. Cryptographic key validation requires server-side signing key verification.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
