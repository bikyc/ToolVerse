"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Download, RotateCcw, RefreshCw } from "lucide-react";
import ImageDropzone from "../../components/ImageDropzone";
import {
  LoadedImage,
  loadImageFile,
  loadHtmlImage,
  canvasToBlob,
  formatBytes,
  buildOutputFilename,
  downloadBlob,
} from "../../lib/imageUtils";

const FORMATS = [
  { value: "image/png", label: "PNG (.png)", desc: "Lossless with transparency" },
  { value: "image/jpeg", label: "JPEG (.jpg)", desc: "Small size for photos" },
  { value: "image/webp", label: "WebP (.webp)", desc: "Modern web format" },
];

export default function ImageConverter() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [targetFormat, setTargetFormat] = useState("image/webp");
  const [quality, setQuality] = useState(90);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (source?.url) URL.revokeObjectURL(source.url);
    };
  }, [source]);

  useEffect(() => {
    return () => {
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [resultUrl]);

  const handleFileSelect = async (file: File) => {
    setError(null);
    try {
      const loaded = await loadImageFile(file);
      setSource(loaded);
      if (loaded.type === "image/webp") setTargetFormat("image/png");
      else if (loaded.type === "image/png") setTargetFormat("image/webp");
      else setTargetFormat("image/png");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load image.");
    }
  };

  const convert = useCallback(async () => {
    if (!source) return;
    setError(null);
    try {
      const img = await loadHtmlImage(source.url);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D context is unavailable.");

      if (targetFormat === "image/jpeg") {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);

      const blob = await canvasToBlob(canvas, targetFormat, quality / 100);
      const url = URL.createObjectURL(blob);
      setResultBlob(blob);
      setResultUrl(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conversion failed.");
    }
  }, [source, targetFormat, quality, bgColor]);

  useEffect(() => {
    if (source) {
      convert();
    }
  }, [source, convert]);

  const handleReset = () => {
    setSource(null);
    setResultUrl(null);
    setResultBlob(null);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!source ? (
        <ImageDropzone
          onFileSelect={handleFileSelect}
          label="Drop an image to convert format, or click to browse"
          sublabel="Convert between PNG, JPG, WebP, GIF, BMP, and SVG instantly"
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-brand-500" />
                Target Format
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> New Image
              </button>
            </div>

            <div className="space-y-2">
              {FORMATS.map((f) => (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setTargetFormat(f.value)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    targetFormat === f.value
                      ? "bg-brand-50 dark:bg-brand-950/40 border-brand-500 text-brand-700 dark:text-brand-300"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  <div className="text-sm font-bold">{f.label}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{f.desc}</div>
                </button>
              ))}
            </div>

            {targetFormat !== "image/png" && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>Quality</span>
                  <span>{quality}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-brand-600"
                />
              </div>
            )}

            {targetFormat === "image/jpeg" && (
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Background Fill (for transparency)
                </span>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer"
                />
              </div>
            )}

            <button
              type="button"
              disabled={!resultBlob}
              onClick={() => {
                if (resultBlob) {
                  downloadBlob(
                    resultBlob,
                    buildOutputFilename(source.name, "converted", targetFormat)
                  );
                }
              }}
              className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              Download Converted Image
            </button>
          </div>

          <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Source: <strong className="text-slate-700 dark:text-slate-200">{source.type}</strong> ({formatBytes(source.size)})
              </span>
              {resultBlob && (
                <span>
                  Converted: <strong className="text-brand-600 dark:text-brand-400">{targetFormat}</strong> ({formatBytes(resultBlob.size)})
                </span>
              )}
            </div>
            <div className="flex-1 flex items-center justify-center min-h-[320px] bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800 p-4">
              {resultUrl && (
                <img
                  src={resultUrl}
                  alt="Converted preview"
                  className="max-h-[420px] w-auto object-contain rounded"
                />
              )}
            </div>
            {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

