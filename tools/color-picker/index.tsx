"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, Sparkles } from "lucide-react";

// Conversion helpers
const hexToRgb = (hex: string) => {
  const cleanHex = hex.replace(/^#/, "");
  if (cleanHex.length !== 3 && cleanHex.length !== 6) return null;
  
  let r = 0, g = 0, b = 0;
  if (cleanHex.length === 3) {
    r = parseInt(cleanHex[0] + cleanHex[0], 16);
    g = parseInt(cleanHex[1] + cleanHex[1], 16);
    b = parseInt(cleanHex[2] + cleanHex[2], 16);
  } else {
    r = parseInt(cleanHex.substring(0, 2), 16);
    g = parseInt(cleanHex.substring(2, 4), 16);
    b = parseInt(cleanHex.substring(4, 6), 16);
  }
  return { r, g, b };
};

const rgbToHex = (r: number, g: number, b: number) => {
  const clamp = (val: number) => Math.min(255, Math.max(0, val));
  const toHex = (c: number) => {
    const hex = clamp(c).toString(16);
    return hex.length === 1 ? "0" + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

const rgbToHsl = (r: number, g: number, b: number) => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
};

const hslToRgb = (h: number, s: number, l: number) => {
  h /= 360; s /= 100; l /= 100;
  let r = l, g = l, b = l;
  if (s !== 0) {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }
  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
};

const rgbToCmyk = (r: number, g: number, b: number) => {
  let c = 1 - (r / 255);
  let m = 1 - (g / 255);
  let y = 1 - (b / 255);
  let k = Math.min(c, Math.min(m, y));
  
  if (k === 1) {
    return { c: 0, m: 0, y: 0, k: 100 };
  }
  
  c = Math.round(((c - k) / (1 - k)) * 100);
  m = Math.round(((m - k) / (1 - k)) * 100);
  y = Math.round(((y - k) / (1 - k)) * 100);
  k = Math.round(k * 100);
  return { c, m, y, k };
};

const cmykToRgb = (c: number, m: number, y: number, k: number) => {
  c /= 100; m /= 100; y /= 100; k /= 100;
  const r = Math.round(255 * (1 - c) * (1 - k));
  const g = Math.round(255 * (1 - m) * (1 - k));
  const b = Math.round(255 * (1 - y) * (1 - k));
  return { r, g, b };
};

export default function ColorPicker() {
  const [hex, setHex] = useState("#4f46e5");
  const [rgb, setRgb] = useState({ r: 79, g: 70, b: 229 });
  const [hsl, setHsl] = useState({ h: 243, s: 75, l: 59 });
  const [cmyk, setCmyk] = useState({ c: 66, m: 69, y: 0, k: 10 });

  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [shared, setShared] = useState(false);

  // Sync color states when Hex changes
  const updateFromHex = (newHex: string) => {
    setHex(newHex);
    const parsedRgb = hexToRgb(newHex);
    if (parsedRgb) {
      setRgb(parsedRgb);
      setHsl(rgbToHsl(parsedRgb.r, parsedRgb.g, parsedRgb.b));
      setCmyk(rgbToCmyk(parsedRgb.r, parsedRgb.g, parsedRgb.b));
    }
  };

  // Sync color states when RGB values change
  const updateFromRgb = (r: number, g: number, b: number) => {
    const cleanRgb = {
      r: Math.min(255, Math.max(0, r)),
      g: Math.min(255, Math.max(0, g)),
      b: Math.min(255, Math.max(0, b))
    };
    setRgb(cleanRgb);
    setHex(rgbToHex(cleanRgb.r, cleanRgb.g, cleanRgb.b));
    setHsl(rgbToHsl(cleanRgb.r, cleanRgb.g, cleanRgb.b));
    setCmyk(rgbToCmyk(cleanRgb.r, cleanRgb.g, cleanRgb.b));
  };

  // Sync color states when HSL values change
  const updateFromHsl = (h: number, s: number, l: number) => {
    const cleanHsl = {
      h: Math.min(360, Math.max(0, h)),
      s: Math.min(100, Math.max(0, s)),
      l: Math.min(100, Math.max(0, l))
    };
    setHsl(cleanHsl);
    const parsedRgb = hslToRgb(cleanHsl.h, cleanHsl.s, cleanHsl.l);
    setRgb(parsedRgb);
    setHex(rgbToHex(parsedRgb.r, parsedRgb.g, parsedRgb.b));
    setCmyk(rgbToCmyk(parsedRgb.r, parsedRgb.g, parsedRgb.b));
  };

  // Sync color states when CMYK values change
  const updateFromCmyk = (c: number, m: number, y: number, k: number) => {
    const cleanCmyk = {
      c: Math.min(100, Math.max(0, c)),
      m: Math.min(100, Math.max(0, m)),
      y: Math.min(100, Math.max(0, y)),
      k: Math.min(100, Math.max(0, k))
    };
    setCmyk(cleanCmyk);
    const parsedRgb = cmykToRgb(cleanCmyk.c, cleanCmyk.m, cleanCmyk.y, cleanCmyk.k);
    setRgb(parsedRgb);
    setHex(rgbToHex(parsedRgb.r, parsedRgb.g, parsedRgb.b));
    setHsl(rgbToHsl(parsedRgb.r, parsedRgb.g, parsedRgb.b));
  };

  const handleCopy = (formatName: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedValue(formatName);
    setTimeout(() => setCopiedValue(null), 2000);
  };

  const handleReset = () => {
    updateFromHex("#4f46e5");
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  };

  // Palette Generation
  const generatePalette = (type: "mono" | "analogous" | "triadic" | "complementary") => {
    const { h, s, l } = hsl;
    const colors: string[] = [];

    switch (type) {
      case "mono":
        for (let i = -2; i <= 2; i++) {
          const newL = Math.min(95, Math.max(10, l + (i * 15)));
          const rgbVal = hslToRgb(h, s, newL);
          colors.push(rgbToHex(rgbVal.r, rgbVal.g, rgbVal.b));
        }
        break;
      case "analogous":
        for (let i = -2; i <= 2; i++) {
          const newH = (h + (i * 20) + 360) % 360;
          const rgbVal = hslToRgb(newH, s, l);
          colors.push(rgbToHex(rgbVal.r, rgbVal.g, rgbVal.b));
        }
        break;
      case "triadic":
        [0, 120, 240].forEach((offset) => {
          const newH = (h + offset) % 360;
          const rgbVal1 = hslToRgb(newH, s, Math.min(85, l + 10));
          const rgbVal2 = hslToRgb(newH, s, l);
          colors.push(rgbToHex(rgbVal1.r, rgbVal1.g, rgbVal1.b));
          colors.push(rgbToHex(rgbVal2.r, rgbVal2.g, rgbVal2.b));
        });
        break;
      case "complementary":
        for (let i = -2; i <= 2; i++) {
          const hueOffset = i === 0 ? 0 : 180 + (i * 10);
          const newH = (h + hueOffset + 360) % 360;
          const rgbVal = hslToRgb(newH, s, l);
          colors.push(rgbToHex(rgbVal.r, rgbVal.g, rgbVal.b));
        }
        break;
    }
    return colors;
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Visual Color Field Canvas and Color inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
              Color Canvas
            </span>
            <div
              className="w-full h-48 rounded-2xl shadow-inner border border-slate-200 dark:border-slate-800 flex items-end justify-between p-4 relative"
              style={{ backgroundColor: hex }}
            >
              <div className="bg-white/80 dark:bg-black/60 backdrop-blur px-3 py-1.5 rounded-xl border border-white/20 shadow-sm text-xs font-bold text-slate-800 dark:text-slate-150">
                {hex.toUpperCase()}
              </div>

              {/* Styled Native Color picker box */}
              <label className="relative cursor-pointer w-10 h-10 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:scale-105 transition-transform duration-200">
                <input
                  type="color"
                  value={hex}
                  onChange={(e) => updateFromHex(e.target.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
                <span className="w-6 h-6 rounded-lg border border-black/10" style={{ backgroundColor: hex }} />
              </label>
            </div>
          </div>

          {/* RGBA range sliders */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">RGB Channels</h3>
            
            <div className="space-y-3 text-xs">
              <div className="space-y-1.5">
                <div className="flex justify-between font-bold font-mono">
                  <span className="text-rose-500">Red</span>
                  <span className="text-slate-600 dark:text-slate-350">{rgb.r}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={rgb.r}
                  onChange={(e) => updateFromRgb(parseInt(e.target.value, 10), rgb.g, rgb.b)}
                  className="w-full accent-rose-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-bold font-mono">
                  <span className="text-emerald-500">Green</span>
                  <span className="text-slate-600 dark:text-slate-350">{rgb.g}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={rgb.g}
                  onChange={(e) => updateFromRgb(rgb.r, parseInt(e.target.value, 10), rgb.b)}
                  className="w-full accent-emerald-500"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-bold font-mono">
                  <span className="text-brand-500">Blue</span>
                  <span className="text-slate-600 dark:text-slate-350">{rgb.b}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={rgb.b}
                  onChange={(e) => updateFromRgb(rgb.r, rgb.g, parseInt(e.target.value, 10))}
                  className="w-full accent-brand-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Formats Inputs & Palettes */}
        <div className="lg:col-span-7 space-y-6">
          {/* Format values with copy options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Hex */}
            <div className="space-y-1.5">
              <label htmlFor="hex-val" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex justify-between items-center">
                <span>HEX Code</span>
                <button
                  onClick={() => handleCopy("hex", hex.toUpperCase())}
                  className="text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
                >
                  {copiedValue === "hex" ? "Copied" : "Copy"}
                </button>
              </label>
              <input
                id="hex-val"
                type="text"
                value={hex.toUpperCase()}
                onChange={(e) => updateFromHex(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl font-mono text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:focus:ring-brand-400 dark:text-slate-200"
              />
            </div>

            {/* RGB */}
            <div className="space-y-1.5">
              <label htmlFor="rgb-val" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex justify-between items-center">
                <span>RGB Format</span>
                <button
                  onClick={() => handleCopy("rgb", `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)}
                  className="text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
                >
                  {copiedValue === "rgb" ? "Copied" : "Copy"}
                </button>
              </label>
              <input
                id="rgb-val"
                type="text"
                value={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`}
                readOnly
                className="w-full px-3 py-2 bg-slate-50/55 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-xl font-mono text-sm focus:outline-none dark:text-slate-350 cursor-default"
              />
            </div>

            {/* HSL */}
            <div className="space-y-1.5">
              <label htmlFor="hsl-val" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex justify-between items-center">
                <span>HSL Format</span>
                <button
                  onClick={() => handleCopy("hsl", `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`)}
                  className="text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
                >
                  {copiedValue === "hsl" ? "Copied" : "Copy"}
                </button>
              </label>
              <input
                id="hsl-val"
                type="text"
                value={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`}
                readOnly
                className="w-full px-3 py-2 bg-slate-50/55 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-xl font-mono text-sm focus:outline-none dark:text-slate-350 cursor-default"
              />
            </div>

            {/* CMYK */}
            <div className="space-y-1.5">
              <label htmlFor="cmyk-val" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex justify-between items-center">
                <span>CMYK Format</span>
                <button
                  onClick={() => handleCopy("cmyk", `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`)}
                  className="text-brand-600 dark:text-brand-400 hover:text-brand-700 transition-colors"
                >
                  {copiedValue === "cmyk" ? "Copied" : "Copy"}
                </button>
              </label>
              <input
                id="cmyk-val"
                type="text"
                value={`cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`}
                readOnly
                className="w-full px-3 py-2 bg-slate-50/55 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 rounded-xl font-mono text-sm focus:outline-none dark:text-slate-350 cursor-default"
              />
            </div>
          </div>

          {/* Palettes Generator section */}
          <div className="space-y-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-brand-500" /> Color Harmony Palettes
            </h3>

            {/* Complementary */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Complementary Colors</span>
              <div className="grid grid-cols-5 gap-2.5">
                {generatePalette("complementary").map((c, idx) => (
                  <button
                    key={`complementary-${idx}`}
                    onClick={() => {
                      updateFromHex(c);
                      handleCopy("complementary", c.toUpperCase());
                    }}
                    className="h-10 rounded-xl border border-black/5 hover:scale-105 active:scale-95 transition-all relative group"
                    style={{ backgroundColor: c }}
                    title={`Set color: ${c.toUpperCase()}`}
                  >
                    <span className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 bg-black/60 text-white text-[9px] px-1 rounded transition-opacity pointer-events-none">
                      {c.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Analogous */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Analogous Colors</span>
              <div className="grid grid-cols-5 gap-2.5">
                {generatePalette("analogous").map((c, idx) => (
                  <button
                    key={`analogous-${idx}`}
                    onClick={() => {
                      updateFromHex(c);
                      handleCopy("analogous", c.toUpperCase());
                    }}
                    className="h-10 rounded-xl border border-black/5 hover:scale-105 active:scale-95 transition-all relative group"
                    style={{ backgroundColor: c }}
                    title={`Set color: ${c.toUpperCase()}`}
                  >
                    <span className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 bg-black/60 text-white text-[9px] px-1 rounded transition-opacity pointer-events-none">
                      {c.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Monochromatic */}
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Monochromatic Colors</span>
              <div className="grid grid-cols-5 gap-2.5">
                {generatePalette("mono").map((c, idx) => (
                  <button
                    key={`mono-${idx}`}
                    onClick={() => {
                      updateFromHex(c);
                      handleCopy("mono", c.toUpperCase());
                    }}
                    className="h-10 rounded-xl border border-black/5 hover:scale-105 active:scale-95 transition-all relative group"
                    style={{ backgroundColor: c }}
                    title={`Set color: ${c.toUpperCase()}`}
                  >
                    <span className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-100 bg-black/60 text-white text-[9px] px-1 rounded transition-opacity pointer-events-none">
                      {c.toUpperCase()}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
