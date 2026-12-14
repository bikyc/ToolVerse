"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Download, RotateCcw, Droplets } from "lucide-react";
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

export default function BlurImage() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [blurRadius, setBlurRadius] = useState<number>(8);
  const [format, setFormat] = useState<string>("image/png");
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
      if (loaded.type === "image/jpeg" || loaded.type === "image/webp") {
        setFormat(loaded.type);
      } else {
        setFormat("image/png");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load image.");
    }
  };

  const applyBlur = useCallback(async () => {
    if (!source) return;
    setError(null);
    try {
      const img = await loadHtmlImage(source.url);
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D context is unavailable.");

      if (format === "image/jpeg") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.filter = `blur(${blurRadius}px)`;
      ctx.drawImage(img, 0, 0);
      ctx.filter = "none";

      const blob = await canvasToBlob(canvas, format, 0.92);
      const url = URL.createObjectURL(blob);
      setResultBlob(blob);
      setResultUrl(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Blur failed.");
    }
  }, [source, blurRadius, format]);

  useEffect(() => {
    if (source) {
      applyBlur();
    }
  }, [source, applyBlur]);

  const handleReset = () => {
    setSource(null);
    setResultUrl(null);
    setResultBlob(null);
    setBlurRadius(8);
    setError(null);
  };

  return (
    <div className="space-y-6">
      {!source ? (
        <ImageDropzone
          onFileSelect={handleFileSelect}
          label="Drop an image to blur, or click to browse"
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Droplets className="w-4 h-4 text-brand-500" />
                Blur Settings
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
                <span>Blur Intensity</span>
                <span className="text-brand-600 dark:text-brand-400">{blurRadius}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                value={blurRadius}
                onChange={(e) => setBlurRadius(Number(e.target.value))}
                className="w-full accent-brand-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>None (0px)</span>
                <span>Heavy (40px)</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[2, 6, 12, 24].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setBlurRadius(val)}
                  className={`py-1.5 rounded-lg text-xs font-semibold border ${
                    blurRadius === val
                      ? "bg-brand-600 text-white border-brand-600"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {val}px
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                Output Format
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
              >
                <option value="image/png">PNG (.png)</option>
                <option value="image/jpeg">JPEG (.jpg)</option>
                <option value="image/webp">WebP (.webp)</option>
              </select>
            </div>

            <button
              type="button"
              disabled={!resultBlob}
              onClick={() => {
                if (resultBlob) {
                  downloadBlob(
                    resultBlob,
                    buildOutputFilename(source.name, "blurred", format)
                  );
                }
              }}
              className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              Download Blurred Image
            </button>
          </div>

          <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col gap-3">
            <div className="flex justify-between text-xs text-slate-500">
              <span>
                Dimensions: <strong className="text-slate-700 dark:text-slate-200">{source.width}×{source.height}</strong>
              </span>
              {resultBlob && (
                <span>
                  Output Size: <strong className="text-brand-600 dark:text-brand-400">{formatBytes(resultBlob.size)}</strong>
                </span>
              )}
            </div>
            <div className="flex-1 flex items-center justify-center min-h-[320px] bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800 p-4">
              {resultUrl && (
                <img
                  src={resultUrl}
                  alt="Blurred preview"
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

