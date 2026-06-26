"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check } from "lucide-react";

// Self-contained pure JS MD5 function
function calculateMD5(str: string): string {
  const k = [
    0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee,
    0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501,
    0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be,
    0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821,
    0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa,
    0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
    0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed,
    0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a,
    0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c,
    0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70,
    0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05,
    0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
    0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039,
    0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1,
    0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1,
    0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391
  ];

  const r = [
    7, 12, 17, 22,  7, 12, 17, 22,  7, 12, 17, 22,  7, 12, 17, 22,
    5,  9, 14, 20,  5,  9, 14, 20,  5,  9, 14, 20,  5,  9, 14, 20,
    4, 11, 16, 23,  4, 11, 16, 23,  4, 11, 16, 23,  4, 11, 16, 23,
    6, 10, 15, 21,  6, 10, 15, 21,  6, 10, 15, 21,  6, 10, 15, 21
  ];

  const words: number[] = [];
  const s = str + "\x80";
  const len = s.length;
  for (let i = 0; i < len; i++) {
    words[i >> 2] |= s.charCodeAt(i) << ((i % 4) * 8);
  }
  const wlen = ((len + 8) >> 6) * 16 + 14;
  words[wlen] = (str.length * 8) & 0xffffffff;
  words[wlen + 1] = Math.floor(str.length * 8 / 0x100000000);

  let h0 = 0x67452301;
  let h1 = 0xefcdab89;
  let h2 = 0x98badcfe;
  let h3 = 0x10325476;

  for (let i = 0; i < words.length; i += 16) {
    let a = h0, b = h1, c = h2, d = h3;
    for (let j = 0; j < 64; j++) {
      let f = 0, g = 0;
      if (j < 16) {
        f = (b & c) | (~b & d);
        g = j;
      } else if (j < 32) {
        f = (d & b) | (~d & c);
        g = (5 * j + 1) % 16;
      } else if (j < 48) {
        f = b ^ c ^ d;
        g = (3 * j + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * j) % 16;
      }
      const temp = d;
      d = c;
      c = b;
      const val = a + f + k[j] + (words[i + g] || 0);
      b = b + ((val << r[j]) | (val >>> (32 - r[j])));
      a = temp;
    }
    h0 = (h0 + a) & 0xffffffff;
    h1 = (h1 + b) & 0xffffffff;
    h2 = (h2 + c) & 0xffffffff;
    h3 = (h3 + d) & 0xffffffff;
  }

  const toHex = (n: number) => {
    let out = "";
    for (let i = 0; i < 4; i++) {
      out += ((n >> (i * 8)) & 0xff).toString(16).padStart(2, "0");
    }
    return out;
  };

  return toHex(h0) + toHex(h1) + toHex(h2) + toHex(h3);
}

export default function HashGenerator() {
  const [input, setInput] = useState("");
  const [md5Hash, setMd5Hash] = useState("");
  const [sha1Hash, setSha1Hash] = useState("");
  const [sha256Hash, setSha256Hash] = useState("");
  
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    if (!input) {
      setMd5Hash("");
      setSha1Hash("");
      setSha256Hash("");
      return;
    }

    // MD5
    setMd5Hash(calculateMD5(input));

    // SHA-1 & SHA-256 via Web Crypto API
    const calculateWebCryptoHashes = async () => {
      try {
        const msgUint8 = new TextEncoder().encode(input);
        
        // SHA-1
        const sha1Buffer = await crypto.subtle.digest("SHA-1", msgUint8);
        const sha1Array = Array.from(new Uint8Array(sha1Buffer));
        setSha1Hash(sha1Array.map((b) => b.toString(16).padStart(2, "0")).join(""));

        // SHA-256
        const sha256Buffer = await crypto.subtle.digest("SHA-256", msgUint8);
        const sha256Array = Array.from(new Uint8Array(sha256Buffer));
        setSha256Hash(sha256Array.map((b) => b.toString(16).padStart(2, "0")).join(""));
      } catch (err) {
        console.error("Web Crypto Error:", err);
      }
    };

    calculateWebCryptoHashes();
  }, [input]);

  const handleReset = () => {
    setInput("");
  };

  const handleCopy = (text: string, key: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1500);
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

      <div className="space-y-6">
        {/* Input */}
        <div className="space-y-2">
          <label htmlFor="hash-input" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
            Text String Input
          </label>
          <textarea
            id="hash-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or paste your text to calculate cryptographic checksum hashes..."
            className="w-full h-32 p-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 transition-all font-sans text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-650 resize-none"
          />
        </div>

        {/* Output Cards */}
        <div className="grid grid-cols-1 gap-4">
          {[
            { label: "MD5 Checksum", hash: md5Hash, key: "md5" },
            { label: "SHA-1 Hash", hash: sha1Hash, key: "sha1" },
            { label: "SHA-256 Hash", hash: sha256Hash, key: "sha256" }
          ].map((item) => (
            <div
              key={item.key}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl gap-3"
            >
              <div className="space-y-1 min-w-0 flex-grow">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                  {item.label}
                </span>
                <span className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200 break-all select-all">
                  {item.hash || <span className="italic text-xs text-slate-400 dark:text-slate-600 font-normal">Awaiting input...</span>}
                </span>
              </div>
              {item.hash && (
                <button
                  onClick={() => handleCopy(item.hash, item.key)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 rounded-xl transition-all duration-150 shadow-sm flex-shrink-0"
                >
                  {copiedKey === item.key ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </>
                  )}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
