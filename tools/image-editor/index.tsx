"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Download,
  RotateCcw,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  Crop,
  Maximize2,
  Lock,
  Unlock,
  Sliders,
} from "lucide-react";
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

type EditorTab = "resize" | "crop" | "transform";

const ASPECT_PRESETS: { label: string; ratio: number | null }[] = [
  { label: "Free", ratio: null },
  { label: "1:1", ratio: 1 },
  { label: "16:9", ratio: 16 / 9 },
  { label: "4:3", ratio: 4 / 3 },
  { label: "3:2", ratio: 3 / 2 },
  { label: "9:16", ratio: 9 / 16 },
];

export default function ImageEditor() {
  const [source, setSource] = useState<LoadedImage | null>(null);
  const [activeTab, setActiveTab] = useState<EditorTab>("transform");

  // Transform state (rotate & flip)
  const [angle, setAngle] = useState<number>(0);
  const [flipH, setFlipH] = useState<boolean>(false);
  const [flipV, setFlipV] = useState<boolean>(false);

  // Crop state (in source pixel coordinates)
  const [cropEnabled, setCropEnabled] = useState<boolean>(false);
  const [cropX, setCropX] = useState<number>(0);
  const [cropY, setCropY] = useState<number>(0);
  const [cropW, setCropW] = useState<number>(0);
  const [cropH, setCropH] = useState<number>(0);
  const [aspect, setAspect] = useState<number | null>(null);

  // Resize state (target output dimensions before rotation)
  const [resizeW, setResizeW] = useState<number>(0);
  const [resizeH, setResizeH] = useState<number>(0);
  const [lockAspect, setLockAspect] = useState<boolean>(true);

  // Output state
  const [format, setFormat] = useState<string>("image/png");
  const [quality, setQuality] = useState<number>(92);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultBlob, setResultBlob] = useState<Blob | null>(null);
  const [outputDims, setOutputDims] = useState<{ w: number; h: number } | null>(null);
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
      setAngle(0);
      setFlipH(false);
      setFlipV(false);
      setCropEnabled(false);
      setCropX(0);
      setCropY(0);
      setCropW(loaded.width);
      setCropH(loaded.height);
      setAspect(null);
      setResizeW(loaded.width);
      setResizeH(loaded.height);
      setLockAspect(true);
      if (loaded.type === "image/jpeg" || loaded.type === "image/webp") {
        setFormat(loaded.type);
      } else {
        setFormat("image/png");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load image.");
    }
  };

  const handleResetEdits = () => {
    if (!source) return;
    setAngle(0);
    setFlipH(false);
    setFlipV(false);
    setCropEnabled(false);
    setCropX(0);
    setCropY(0);
    setCropW(source.width);
    setCropH(source.height);
    setAspect(null);
    setResizeW(source.width);
    setResizeH(source.height);
    setLockAspect(true);
  };

  const handleNewImage = () => {
    setSource(null);
    setResultUrl(null);
    setResultBlob(null);
    setOutputDims(null);
    setError(null);
  };

  // Crop helpers
  const applyAspect = (ratio: number | null) => {
    setAspect(ratio);
    setCropEnabled(true);
    if (!source || ratio === null) return;
    let newW = cropW;
    let newH = Math.round(newW / ratio);
    if (newH > source.height - cropY) {
      newH = source.height - cropY;
      newW = Math.round(newH * ratio);
    }
    if (newW > source.width - cropX) {
      newW = source.width - cropX;
      newH = Math.round(newW / ratio);
    }
    const safeW = Math.max(1, newW);
    const safeH = Math.max(1, newH);
    setCropW(safeW);
    setCropH(safeH);
    setResizeW(safeW);
    setResizeH(safeH);
  };

  const updateCropW = (val: number) => {
    if (!source) return;
    setCropEnabled(true);
    const w = Math.min(source.width - cropX, Math.max(1, val || 1));
    setCropW(w);
    if (aspect !== null) {
      const h = Math.min(source.height - cropY, Math.max(1, Math.round(w / aspect)));
      setCropH(h);
      setResizeW(w);
      setResizeH(h);
    } else {
      setResizeW(w);
    }
  };

  const updateCropH = (val: number) => {
    if (!source) return;
    setCropEnabled(true);
    const h = Math.min(source.height - cropY, Math.max(1, val || 1));
    setCropH(h);
    if (aspect !== null) {
      const w = Math.min(source.width - cropX, Math.max(1, Math.round(h * aspect)));
      setCropW(w);
      setResizeW(w);
      setResizeH(h);
    } else {
      setResizeH(h);
    }
  };

  // Resize helpers
  const baseW = cropEnabled ? cropW : source?.width || 1;
  const baseH = cropEnabled ? cropH : source?.height || 1;

  const handleResizeW = (newW: number) => {
    const safeW = Math.max(1, newW || 1);
    setResizeW(safeW);
    if (lockAspect) {
      setResizeH(Math.max(1, Math.round((safeW / baseW) * baseH)));
    }
  };

  const handleResizeH = (newH: number) => {
    const safeH = Math.max(1, newH || 1);
    setResizeH(safeH);
    if (lockAspect) {
      setResizeW(Math.max(1, Math.round((safeH / baseH) * baseW)));
    }
  };

  const applyScale = (factor: number) => {
    setResizeW(Math.max(1, Math.round(baseW * factor)));
    setResizeH(Math.max(1, Math.round(baseH * factor)));
  };

  const renderOutput = useCallback(async () => {
    if (!source || resizeW <= 0 || resizeH <= 0) return;
    setError(null);
    try {
      const img = await loadHtmlImage(source.url);

      // Step 1: Crop & Resize onto intermediate canvas
      const sx = cropEnabled ? cropX : 0;
      const sy = cropEnabled ? cropY : 0;
      const sw = cropEnabled ? cropW : img.naturalWidth;
      const sh = cropEnabled ? cropH : img.naturalHeight;

      const stepCanvas = document.createElement("canvas");
      stepCanvas.width = resizeW;
      stepCanvas.height = resizeH;
      const stepCtx = stepCanvas.getContext("2d");
      if (!stepCtx) throw new Error("Canvas 2D context is unavailable.");

      stepCtx.imageSmoothingEnabled = true;
      stepCtx.imageSmoothingQuality = "high";
      stepCtx.drawImage(img, sx, sy, sw, sh, 0, 0, resizeW, resizeH);

      // Step 2: Rotate & Flip onto final canvas
      const rad = (angle * Math.PI) / 180;
      const sin = Math.abs(Math.sin(rad));
      const cos = Math.abs(Math.cos(rad));
      const outW = Math.max(1, Math.round(resizeW * cos + resizeH * sin));
      const outH = Math.max(1, Math.round(resizeW * sin + resizeH * cos));

      const outCanvas = document.createElement("canvas");
      outCanvas.width = outW;
      outCanvas.height = outH;
      const outCtx = outCanvas.getContext("2d");
      if (!outCtx) throw new Error("Canvas 2D context is unavailable.");

      if (format === "image/jpeg") {
        outCtx.fillStyle = "#ffffff";
        outCtx.fillRect(0, 0, outW, outH);
      }

      outCtx.translate(outW / 2, outH / 2);
      outCtx.rotate(rad);
      outCtx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
      outCtx.drawImage(stepCanvas, -resizeW / 2, -resizeH / 2);

      const blob = await canvasToBlob(outCanvas, format, quality / 100);
      const url = URL.createObjectURL(blob);
      setResultBlob(blob);
      setResultUrl(url);
      setOutputDims({ w: outW, h: outH });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process image.");
    }
  }, [source, cropEnabled, cropX, cropY, cropW, cropH, resizeW, resizeH, angle, flipH, flipV, format, quality]);

  useEffect(() => {
    if (source) {
      renderOutput();
    }
  }, [source, renderOutput]);

  const boxLeftPct = source ? (cropX / source.width) * 100 : 0;
  const boxTopPct = source ? (cropY / source.height) * 100 : 0;
  const boxWidthPct = source ? (cropW / source.width) * 100 : 100;
  const boxHeightPct = source ? (cropH / source.height) * 100 : 100;

  return (
    <div className="space-y-6">
      {!source ? (
        <ImageDropzone
          onFileSelect={handleFileSelect}
          label="Drop an image to edit (Rotate, Flip, Crop, Resize), or click to browse"
          sublabel="All-in-one image editor — 100% private and processed locally in your browser"
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Controls */}
          <div className="space-y-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-brand-500" />
                Image Editor
              </h3>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleResetEdits}
                  className="text-xs font-semibold text-slate-500 hover:text-brand-600 dark:hover:text-brand-400"
                >
                  Reset Edits
                </button>
                <button
                  type="button"
                  onClick={handleNewImage}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> New
                </button>
              </div>
            </div>

            {/* Mode Tabs */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setActiveTab("transform")}
                className={`py-2 px-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === "transform"
                    ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" /> Rotate/Flip
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("crop")}
                className={`py-2 px-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === "crop"
                    ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                <Crop className="w-3.5 h-3.5" /> Crop
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("resize")}
                className={`py-2 px-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all ${
                  activeTab === "resize"
                    ? "bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" /> Resize
              </button>
            </div>

            {/* Tab 1: Rotate & Flip */}
            {activeTab === "transform" && (
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setAngle((a) => ((a - 90 + 540) % 360) - 180)}
                    className="py-2 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-500 inline-flex items-center justify-center gap-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> -90°
                  </button>
                  <button
                    type="button"
                    onClick={() => setAngle((a) => ((a + 90 + 540) % 360) - 180)}
                    className="py-2 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-500 inline-flex items-center justify-center gap-1"
                  >
                    <RotateCw className="w-3.5 h-3.5" /> +90°
                  </button>
                  <button
                    type="button"
                    onClick={() => setAngle(180)}
                    className="py-2 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-500"
                  >
                    180°
                  </button>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <span>Custom Angle</span>
                    <span className="text-brand-600 dark:text-brand-400">{angle}°</span>
                  </div>
                  <input
                    type="range"
                    min={-180}
                    max={180}
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="w-full accent-brand-600 cursor-pointer"
                  />
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setFlipH(!flipH)}
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold border inline-flex items-center justify-between transition-colors ${
                      flipH
                        ? "bg-brand-50 dark:bg-brand-950/40 border-brand-500 text-brand-700 dark:text-brand-300"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FlipHorizontal className="w-4 h-4" /> Flip Horizontal
                    </span>
                    <span className="uppercase">{flipH ? "On" : "Off"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFlipV(!flipV)}
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold border inline-flex items-center justify-between transition-colors ${
                      flipV
                        ? "bg-brand-50 dark:bg-brand-950/40 border-brand-500 text-brand-700 dark:text-brand-300"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <FlipVertical className="w-4 h-4" /> Flip Vertical
                    </span>
                    <span className="uppercase">{flipV ? "On" : "Off"}</span>
                  </button>
                </div>
              </div>
            )}

            {/* Tab 2: Crop */}
            {activeTab === "crop" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Enable Crop
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !cropEnabled;
                      setCropEnabled(next);
                      if (!next && source) {
                        setResizeW(source.width);
                        setResizeH(source.height);
                      } else {
                        setResizeW(cropW);
                        setResizeH(cropH);
                      }
                    }}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${
                      cropEnabled
                        ? "bg-brand-600 text-white"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {cropEnabled ? "Active" : "Off"}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {ASPECT_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => applyAspect(p.ratio)}
                      className={`py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        cropEnabled && aspect === p.ratio
                          ? "bg-brand-600 text-white border-brand-600"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      X (px)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={Math.max(0, source.width - cropW)}
                      value={cropX}
                      onChange={(e) => {
                        setCropEnabled(true);
                        setCropX(
                          Math.min(source.width - cropW, Math.max(0, parseInt(e.target.value, 10) || 0))
                        );
                      }}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Y (px)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={Math.max(0, source.height - cropH)}
                      value={cropY}
                      onChange={(e) => {
                        setCropEnabled(true);
                        setCropY(
                          Math.min(source.height - cropH, Math.max(0, parseInt(e.target.value, 10) || 0))
                        );
                      }}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={source.width - cropX}
                      value={cropW}
                      onChange={(e) => updateCropW(parseInt(e.target.value, 10))}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={source.height - cropY}
                      value={cropH}
                      onChange={(e) => updateCropH(parseInt(e.target.value, 10))}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Resize */}
            {activeTab === "resize" && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10000}
                      value={resizeW}
                      onChange={(e) => handleResizeW(parseInt(e.target.value, 10))}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10000}
                      value={resizeH}
                      onChange={(e) => handleResizeH(parseInt(e.target.value, 10))}
                      className="w-full px-3 py-2 text-sm rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setLockAspect(!lockAspect)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-2 transition-colors ${
                    lockAspect
                      ? "bg-brand-50 dark:bg-brand-950/40 border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300"
                      : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {lockAspect ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                  {lockAspect ? "Aspect Ratio Locked" : "Aspect Ratio Unlocked"}
                </button>

                <div className="grid grid-cols-4 gap-2">
                  {[0.25, 0.5, 0.75, 1].map((factor) => (
                    <button
                      key={factor}
                      type="button"
                      onClick={() => applyScale(factor)}
                      className="py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-brand-500"
                    >
                      {factor * 100}%
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Shared Export Controls */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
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

              {format !== "image/png" && (
                <div className="space-y-1">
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

              <button
                type="button"
                disabled={!resultBlob}
                onClick={() => {
                  if (resultBlob) {
                    downloadBlob(
                      resultBlob,
                      buildOutputFilename(source.name, "edited", format)
                    );
                  }
                }}
                className="w-full py-3 px-4 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                Download Edited Image
              </button>
            </div>
          </div>

          {/* Right Preview */}
          <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Original: <strong className="text-slate-700 dark:text-slate-200">{source.width}×{source.height}</strong> ({formatBytes(source.size)})
              </span>
              {outputDims && resultBlob && (
                <span>
                  Output: <strong className="text-brand-600 dark:text-brand-400">{outputDims.w}×{outputDims.h}</strong> ({formatBytes(resultBlob.size)})
                </span>
              )}
            </div>

            {activeTab === "crop" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-slate-500">Crop Region</span>
                  <div className="flex-1 flex items-center justify-center min-h-[280px] bg-white dark:bg-slate-900 rounded-xl p-2 border border-slate-200/60 dark:border-slate-800">
                    <div className="relative inline-block">
                      <img
                        src={source.url}
                        alt="Crop selection"
                        className="max-h-[360px] w-auto block rounded"
                      />
                      {cropEnabled && (
                        <div
                          style={{
                            left: `${boxLeftPct}%`,
                            top: `${boxTopPct}%`,
                            width: `${boxWidthPct}%`,
                            height: `${boxHeightPct}%`,
                          }}
                          className="absolute border-2 border-brand-500 bg-brand-500/15 shadow-[0_0_0_9999px_rgba(0,0,0,0.45)] pointer-events-none"
                        />
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">Live Result</span>
                  <div className="flex-1 flex items-center justify-center min-h-[280px] bg-white dark:bg-slate-900 rounded-xl p-2 border border-slate-200/60 dark:border-slate-800">
                    {resultUrl && (
                      <img
                        src={resultUrl}
                        alt="Edited preview"
                        className="max-h-[360px] w-auto object-contain rounded"
                      />
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center min-h-[340px] bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-800 p-4">
                {resultUrl && (
                  <img
                    src={resultUrl}
                    alt="Edited preview"
                    className="max-h-[420px] w-auto object-contain rounded"
                  />
                )}
              </div>
            )}
            {error && <p className="text-xs text-rose-600 dark:text-rose-400">{error}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

