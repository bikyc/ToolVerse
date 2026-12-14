"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Download, RotateCcw, FileImage } from "lucide-react";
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

export default function CompressPng() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [colorLevels, setColorLevels] = useState<number>(64);
  const [scalePct, setScalePct] = useState<number>(100);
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
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load PNG image.");
    }
  };

  const compressPng = useCallback(async () => {
    if (!source) return;
    setError(null);
    try {
      const img = await loadHtmlImage(source.url);
      const targetW = Math.max(1, Math.round((img.naturalWidth * scalePct) / 100));
      const targetH = Math.max(1, Math.round((img.naturalHeight * scalePct) / 100));

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D context is unavailable.");

      ctx.drawImage(img, 0, 0, targetW, targetH);

      // Quantize RGB channels per level to reduce PNG entropy when colorLevels < 256
      if (colorLevels < 256) {
        const imgData = ctx.getImageData(0, 0, targetW, targetH);
        const data = imgData.data;
        const step = 255 / Math.max(1, colorLevels - 1);
        for (let i = 0; i < data.length; i += 4) {
          data[i] = Math.round(Math.round(data[i] / step) * step);
          data[i + 1] = Math.round(Math.round(data[i + 1] / step) * step);
          data[i + 2] = Math.round(Math.round(data[i + 2] / step) * step);
        }
        ctx.putImageData(imgData, 0, 0);
      }

      const blob = await canvasToBlob(canvas, "image/png");
      const url = URL.createObjectURL(blob);
      setResultBlob(blob);
      setResultUrl(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "PNG compression failed.");
    }
  }, [source, colorLevels, scalePct]);

  useEffect(() => {
    if (source) {
      compressPng();
    }
  }, [source, compressPng]);

  const handleReset = () => {
    setSource(null);
    setResultUrl(null);
    setResultBlob(null);
    setColorLevels(64);
    setScalePct(100);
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
          accept="image/png,image/*"
          label="Drop a PNG image to compress, or click to browse"
          sublabel="Preserves PNG transparency while reducing file size locally in your browser"
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <FileImage className="w-4 h-4 text-brand-500" />
                PNG Compression
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> New PNG
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>Color Precision (Levels/Channel)</span>
                <span className="text-brand-600 dark:text-brand-400">
                  {colorLevels === 256 ? "Lossless (256)" : colorLevels}
                </span>
              </div>
              <input
                type="range"
                min={8}
                max={256}
                step={8}
                value={colorLevels}
                onChange={(e) => setColorLevels(Number(e.target.value))}
                className="w-full accent-brand-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>Smaller file</span>
                <span>Lossless</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>Resolution Scale</span>
                <span className="text-brand-600 dark:text-brand-400">{scalePct}%</span>
              </div>
              <input
                type="range"
                min={25}
                max={100}
                step={5}
                value={scalePct}
                onChange={(e) => setScalePct(Number(e.target.value))}
                className="w-full accent-brand-600 cursor-pointer"
              />
            </div>

            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Original Size:</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  {formatBytes(source.size)}
                </span>
              </div>
              {resultBlob && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Compressed PNG:</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {formatBytes(resultBlob.size)}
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
              disabled={!resultBlob}
              onClick={() => {
                if (resultBlob) {
                  downloadBlob(
                    resultBlob,
                    buildOutputFilename(source.name, "compressed", "image/png")
                  );
                }
              }}
              className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              Download Compressed PNG
            </button>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-semibold text-slate-500">
                <span>Original</span>
                <span>{formatBytes(source.size)}</span>
              </div>
              <div className="flex-1 flex items-center justify-center min-h-[260px] bg-white dark:bg-slate-900 rounded-xl p-2 border border-slate-200/60 dark:border-slate-800">
                <img
                  src={source.url}
                  alt="Original PNG"
                  className="max-h-[340px] w-auto object-contain rounded"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-semibold text-brand-600 dark:text-brand-400">
                <span>Compressed PNG</span>
                <span>{resultBlob ? formatBytes(resultBlob.size) : "..."}</span>
              </div>
              <div className="flex-1 flex items-center justify-center min-h-[260px] bg-white dark:bg-slate-900 rounded-xl p-2 border border-slate-200/60 dark:border-slate-800">
                {resultUrl && (
                  <img
                    src={resultUrl}
                    alt="Compressed PNG preview"
                    className="max-h-[340px] w-auto object-contain rounded"
                  />
                )}
              </div>
            </div>
          </div>
          {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
        </div>
      )}
    </div>
  );
}

