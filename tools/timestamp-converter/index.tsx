"use client";

import React, { useState, useEffect } from "react";
import { Copy, RotateCcw, Share2, Check, Clock, Calendar, ArrowRightLeft } from "lucide-react";

export default function TimestampConverter() {
  const [currentEpoch, setCurrentEpoch] = useState(0);

  // Epoch to Date state
  const [epochInput, setEpochInput] = useState("");
  const [epochUnit, setEpochUnit] = useState<"sec" | "ms">("sec");
  const [dateOutputLocal, setDateOutputLocal] = useState("");
  const [dateOutputUtc, setDateOutputUtc] = useState("");
  const [epochError, setEpochError] = useState<string | null>(null);

  // Date to Epoch state
  const [dateInput, setDateInput] = useState("");
  const [epochOutputSec, setEpochOutputSec] = useState("");
  const [epochOutputMs, setEpochOutputMs] = useState("");
  const [dateError, setDateError] = useState<string | null>(null);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [shared, setShared] = useState(false);

  // Live epoch clock ticking
  useEffect(() => {
    setCurrentEpoch(Math.floor(Date.now() / 1000));
    const timer = setInterval(() => {
      setCurrentEpoch(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync current time to inputs initially
  useEffect(() => {
    const now = new Date();
    setEpochInput(Math.floor(now.getTime() / 1000).toString());
    
    // Format to yyyy-MM-ddThh:mm
    const tzOffset = now.getTimezoneOffset() * 60000;
    const localISOTime = new Date(now.getTime() - tzOffset).toISOString().slice(0, 16);
    setDateInput(localISOTime);
  }, []);

  // Epoch to Date conversion
  useEffect(() => {
    if (!epochInput.trim()) {
      setDateOutputLocal("");
      setDateOutputUtc("");
      setEpochError(null);
      return;
    }

    const val = parseInt(epochInput, 10);
    if (isNaN(val)) {
      setEpochError("Invalid numeric timestamp.");
      setDateOutputLocal("");
      setDateOutputUtc("");
      return;
    }

    setEpochError(null);
    try {
      const msVal = epochUnit === "sec" ? val * 1000 : val;
      const date = new Date(msVal);

      if (isNaN(date.getTime())) {
        setEpochError("Out of bounds timestamp value.");
        return;
      }

      setDateOutputLocal(date.toString());
      setDateOutputUtc(date.toUTCString());
    } catch (e) {
      setEpochError("Conversion failed.");
    }
  }, [epochInput, epochUnit]);

  // Date to Epoch conversion
  useEffect(() => {
    if (!dateInput) {
      setEpochOutputSec("");
      setEpochOutputMs("");
      setDateError(null);
      return;
    }

    setDateError(null);
    try {
      const date = new Date(dateInput);
      if (isNaN(date.getTime())) {
        setDateError("Invalid date/time format.");
        return;
      }

      const ms = date.getTime();
      setEpochOutputMs(ms.toString());
      setEpochOutputSec(Math.floor(ms / 1000).toString());
    } catch (e) {
      setDateError("Conversion failed.");
    }
  }, [dateInput]);

  const handleReset = () => {
    const now = new Date();
    setEpochInput(Math.floor(now.getTime() / 1000).toString());
    setEpochUnit("sec");
    const tzOffset = now.getTimezoneOffset() * 60000;
    const localISOTime = new Date(now.getTime() - tzOffset).toISOString().slice(0, 16);
    setDateInput(localISOTime);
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

  const setEpochToCurrent = () => {
    setEpochInput(Math.floor(Date.now() / 1000).toString());
    setEpochUnit("sec");
  };

  return (
    <div className="space-y-8">
      {/* Live Epoch Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-5 bg-gradient-to-r from-brand-50 to-indigo-50/50 dark:from-brand-950/20 dark:to-indigo-950/10 rounded-2xl border border-brand-100 dark:border-brand-900/40 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-brand-500 text-white rounded-xl shadow-sm">
            <Clock className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
              Current Unix Timestamp
            </h3>
            <span className="font-mono text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 select-all">
              {currentEpoch}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={setEpochToCurrent}
            className="px-3.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-brand-600 dark:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-800/80 rounded-xl transition-all shadow-sm"
          >
            Insert Current Time
          </button>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Epoch to Date Block */}
        <div className="bg-slate-50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Calendar className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <h3 className="text-sm font-extrabold text-slate-700 dark:text-slate-250 uppercase tracking-wider">
              Unix Epoch to Human Date
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 space-y-2">
              <label htmlFor="epoch-input-val" className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block">
                Epoch Timestamp
              </label>
              <input
                id="epoch-input-val"
                type="text"
                value={epochInput}
                onChange={(e) => setEpochInput(e.target.value)}
                placeholder="e.g. 1778945600"
                className="w-full text-sm px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-mono text-slate-800 dark:text-slate-100"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="epoch-unit-select" className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block">
                Unit
              </label>
              <select
                id="epoch-unit-select"
                value={epochUnit}
                onChange={(e) => setEpochUnit(e.target.value as "sec" | "ms")}
                className="w-full text-sm px-3 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-semibold text-slate-700 dark:text-slate-200"
              >
                <option value="sec">Seconds (s)</option>
                <option value="ms">Milliseconds (ms)</option>
              </select>
            </div>
          </div>

          {epochError ? (
            <div className="text-xs text-rose-500 font-semibold">{epochError}</div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  <span>Local Timezone Date</span>
                  {dateOutputLocal && (
                    <button
                      onClick={() => handleCopy(dateOutputLocal, "local")}
                      className="text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1 font-semibold normal-case"
                    >
                      {copiedKey === "local" ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
                    </button>
                  )}
                </div>
                <div className="p-3 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl font-mono text-sm text-slate-800 dark:text-slate-200 break-all select-all min-h-[44px] flex items-center">
                  {dateOutputLocal || <span className="italic text-xs text-slate-400 dark:text-slate-600 font-normal">Awaiting conversion...</span>}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  <span>UTC Time Date</span>
                  {dateOutputUtc && (
                    <button
                      onClick={() => handleCopy(dateOutputUtc, "utc")}
                      className="text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1 font-semibold normal-case"
                    >
                      {copiedKey === "utc" ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
                    </button>
                  )}
                </div>
                <div className="p-3 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl font-mono text-sm text-slate-800 dark:text-slate-200 break-all select-all min-h-[44px] flex items-center">
                  {dateOutputUtc || <span className="italic text-xs text-slate-400 dark:text-slate-600 font-normal">Awaiting conversion...</span>}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Date to Epoch Block */}
        <div className="bg-slate-50 dark:bg-slate-900/40 p-6 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <ArrowRightLeft className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <h3 className="text-sm font-extrabold text-slate-700 dark:text-slate-250 uppercase tracking-wider">
              Human Date to Unix Epoch
            </h3>
          </div>

          <div className="space-y-2">
            <label htmlFor="date-input-val" className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block">
              Date &amp; Time Picker
            </label>
            <input
              id="date-input-val"
              type="datetime-local"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              className="w-full text-sm px-3.5 py-2.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 font-semibold text-slate-850 dark:text-slate-100"
            />
          </div>

          {dateError ? (
            <div className="text-xs text-rose-500 font-semibold">{dateError}</div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  <span>Seconds (s)</span>
                  {epochOutputSec && (
                    <button
                      onClick={() => handleCopy(epochOutputSec, "secOut")}
                      className="text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1 font-semibold normal-case"
                    >
                      {copiedKey === "secOut" ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
                    </button>
                  )}
                </div>
                <div className="p-3 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl font-mono text-sm text-slate-800 dark:text-slate-200 break-all select-all min-h-[44px] flex items-center">
                  {epochOutputSec || <span className="italic text-xs text-slate-400 dark:text-slate-600 font-normal">Awaiting conversion...</span>}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  <span>Milliseconds (ms)</span>
                  {epochOutputMs && (
                    <button
                      onClick={() => handleCopy(epochOutputMs, "msOut")}
                      className="text-brand-600 hover:text-brand-700 dark:text-brand-400 flex items-center gap-1 font-semibold normal-case"
                    >
                      {copiedKey === "msOut" ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />} Copy
                    </button>
                  )}
                </div>
                <div className="p-3 bg-white dark:bg-slate-950 border border-slate-150 dark:border-slate-850 rounded-xl font-mono text-sm text-slate-800 dark:text-slate-200 break-all select-all min-h-[44px] flex items-center">
                  {epochOutputMs || <span className="italic text-xs text-slate-400 dark:text-slate-600 font-normal">Awaiting conversion...</span>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
