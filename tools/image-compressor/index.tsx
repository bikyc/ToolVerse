"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Download, RotateCcw, Minimize2, Sparkles } from "lucide-react";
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

export default function ImageCompressor() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [quality, setQuality] = useState<number>(80);
  const [format, setFormat] = useState<string>("auto");
  const [maxWidth, setMaxWidth] = useState<string>("");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [resultDims, setResultDims] = useState<{ w: number; h: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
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
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load image.");
    }
  };

  const compress = useCallback(async () => {
    if (!source) return;
    setIsProcessing(true);
    setError(null);

    try {
      const img = await loadHtmlImage(source.url);
      let targetW = img.naturalWidth;
      let targetH = img.naturalHeight;

      const parsedMaxW = parseInt(maxWidth, 10);
      if (!isNaN(parsedMaxW) && parsedMaxW > 0 && targetW > parsedMaxW) {
        const ratio = parsedMaxW / targetW;
        targetW = parsedMaxW;
        targetH = Math.round(targetH * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D context is unavailable.");

      const targetMime =
        format === "auto"
          ? source.type === "image/png"
            ? "image/webp"
            : source.type === "image/webp"
            ? "image/webp"
            : "image/jpeg"
          : format;

      if (targetMime === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetW, targetH);
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      const blob = await canvasToBlob(canvas, targetMime, quality / 100);
      const url = URL.createObjectURL(blob);

      setResultBlob(blob);
      setResultUrl(url);
      setResultDims({ w: targetW, h: targetH });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Compression failed.");
    } finally {
      setIsProcessing(false);
    }
  }, [source, quality, format, maxWidth]);

  useEffect(() => {
    if (source) {
      compress();
    }
  }, [source, compress]);

  const handleReset = () => {
    setSource(null);
    setResultUrl(null);
    setResultBlob(null);
    setResultDims(null);
    setMaxWidth("");
    setQuality(80);
    setFormat("auto");
    setError(null);
  };

  const savedPercent =
    source && resultBlob
      ? Math.round(((source.size - resultBlob.size) / source.size) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {!source ? (
        <ImageDropzone
          onFileSelect={handleFileSelect}
          label="Drop an image to compress, or click to browse"
          sublabel="Supports JPG, PNG, WebP — 100% private client-side compression"
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Controls */}
            <div className="space-y-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <Minimize2 className="w-4 h-4 text-brand-500" />
                  Compression Settings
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
                <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>Quality</span>
                  <span className="text-brand-600 dark:text-brand-400">{quality}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="w-full accent-brand-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Smallest file</span>
                  <span>Best quality</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Output Format
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                >
                  <option value="auto">Auto (Optimal for Web)</option>
                  <option value="image/jpeg">JPEG (.jpg)</option>
                  <option value="image/webp">WebP (.webp)</option>
                  <option value="image/png">PNG (.png — lossless)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Max Width (px, optional)
                </label>
                <input
                  type="number"
                  min={1}
                  placeholder={`Original (${source.width}px)`}
                  value={maxWidth}
                  onChange={(e) => setMaxWidth(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              {/* Stats */}
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Original Size:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {formatBytes(source.size)} ({source.width}×{source.height})
                  </span>
                </div>
                {resultBlob && resultDims && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Compressed Size:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {formatBytes(resultBlob.size)} ({resultDims.w}×{resultDims.h})
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-slate-500">Space Saved:</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded-full ${
                          savedPercent > 0
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400"
                        }`}
                      >
                        {savedPercent > 0 ? `-${savedPercent}%` : `+${Math.abs(savedPercent)}%`}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <button
                type="button"
                disabled={!resultBlob || isProcessing}
                onClick={() => {
                  if (resultBlob) {
                    downloadBlob(
                      resultBlob,
                      buildOutputFilename(source.name, "compressed", resultBlob.type)
                    );
                  }
                }}
                className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                {isProcessing ? "Compressing..." : "Download Compressed Image"}
              </button>
            </div>

            {/* Preview */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>Original</span>
                  <span>{formatBytes(source.size)}</span>
                </div>
                <div className="flex-1 flex items-center justify-center min-h-[240px] bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200/60 dark:border-slate-800 p-2">
                  <img
                    src={source.url}
                    alt="Original preview"
                    className="max-h-[340px] w-auto object-contain rounded"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-semibold text-brand-600 dark:text-brand-400">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Compressed
                  </span>
                  <span>{resultBlob ? formatBytes(resultBlob.size) : "..."}</span>
                </div>
                <div className="flex-1 flex items-center justify-center min-h-[240px] bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200/60 dark:border-slate-800 p-2">
                  {resultUrl ? (
                    <img
                      src={resultUrl}
                      alt="Compressed preview"
                      className="max-h-[340px] w-auto object-contain rounded"
                    />
                  ) : (
                    <span className="text-xs text-slate-400">Processing...</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>
          )}
        </div>
      )}
    </div>
  );
}

