/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useMemo } from "react";
import { 
  Sparkles, 
  Share2, 
  Copy, 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Check, 
  History, 
  Compass, 
  Activity, 
  RefreshCw, 
  X, 
  Download, 
  Radio, 
  Eye, 
  TrendingUp, 
  Cpu, 
  Clock 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SIGNALS_POOL, Signal } from "./data/signals";
import { cosmicSynth } from "./utils/audio";
import { exportSignalToStoryCanvas } from "./utils/storyExporter";
import { MONTHS_PROFILES, getWeeklyAffirmation, MonthProfile, WeeklyAffirmation } from "./data/zodiac";

export default function App() {
  // Theme & Sound state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    const saved = localStorage.getItem("mute");
    return saved === "true";
  });

  // Astro-personalization and Weekly Affirmation state
  const [selectedMonthId, setSelectedMonthId] = useState<number | null>(() => {
    const saved = localStorage.getItem("selectedMonthId");
    return saved ? parseInt(saved, 10) : null;
  });
  const [monthWarning, setMonthWarning] = useState<boolean>(false);

  // Signal state
  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);
  const [historyIds, setHistoryIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("signalHistory");
    return saved ? JSON.parse(saved) : [];
  });
  const [vibeChannel, setVibeChannel] = useState<string>("all"); // "all", "mind", "action", "creative", "inner"

  // Decoding / Scan state
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [scanMessage, setScanMessage] = useState<string>("");

  // Interactive UI indicators
  const [signalsTransmitted, setSignalsTransmitted] = useState<number>(14205);
  const [cosmicWavelength, setCosmicWavelength] = useState<number>(432.5);
  const [astralAlignment, setAstralAlignment] = useState<number>(98.2);

  // Modal share state
  const [shareImage, setShareImage] = useState<string | null>(null);
  const [isGeneratingShare, setIsGeneratingShare] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [showStoryPreview, setShowStoryPreview] = useState<boolean>(false);

  // Real-time UTC Date display
  const [currentTime, setCurrentTime] = useState<string>("");

  // Memoized Zodiac and Weekly items
  const selectedMonthProfile = useMemo(() => {
    if (selectedMonthId === null) return null;
    return MONTHS_PROFILES.find(m => m.id === selectedMonthId) || null;
  }, [selectedMonthId]);

  const weeklyAffirmation = useMemo(() => {
    return getWeeklyAffirmation();
  }, []);

  // Update time and fluctuating stats
  useEffect(() => {
    // Initial clock setup
    const updateDateTime = () => {
      const now = new Date();
      setCurrentTime(now.toISOString().replace("T", " ").substring(0, 19) + " UTC");
    };
    updateDateTime();
    const clockInterval = setInterval(updateDateTime, 1000);

    // Minor fluctuations for telemetry to make it feel "active"
    const statsInterval = setInterval(() => {
      setCosmicWavelength(prev => {
        const delta = (Math.random() - 0.5) * 0.4;
        const next = parseFloat((prev + delta).toFixed(2));
        return next > 430 && next < 435 ? next : 432.5;
      });

      setAstralAlignment(prev => {
        const delta = (Math.random() - 0.5) * 0.15;
        const next = parseFloat((prev + delta).toFixed(2));
        return next > 95 && next < 100 ? next : 98.2;
      });

      // Daily transmit ticker counts up subtly
      if (Math.random() > 0.5) {
        setSignalsTransmitted(prev => prev + 1);
      }
    }, 3000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(statsInterval);
    };
  }, []);

  // Update synthesizer configuration when isMuted changes
  useEffect(() => {
    cosmicSynth.setMute(isMuted);
    localStorage.setItem("mute", String(isMuted));
  }, [isMuted]);

  // Handle Theme adjustments
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      root.style.backgroundColor = "#050811";
    } else {
      root.classList.remove("dark");
      root.style.backgroundColor = "#fafbfe";
    }
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  // Save selected month ID preference
  useEffect(() => {
    if (selectedMonthId !== null) {
      localStorage.setItem("selectedMonthId", String(selectedMonthId));
    } else {
      localStorage.removeItem("selectedMonthId");
    }
  }, [selectedMonthId]);

  // History sync to localStorage
  const saveHistory = (ids: number[]) => {
    setHistoryIds(ids);
    localStorage.setItem("signalHistory", JSON.stringify(ids));
  };

  // Sound effects wrapper with safety
  const triggerSound = (type: "tick" | "hum" | "chime" | "sweep") => {
    if (isMuted) return;
    if (type === "tick") cosmicSynth.playTick();
    if (type === "hum") cosmicSynth.playHum();
    if (type === "chime") cosmicSynth.playChime();
    if (type === "sweep") cosmicSynth.playSweep();
  };

  // Decode today's signal function
  const startSignalScanning = () => {
    if (!selectedMonthId) {
      setMonthWarning(true);
      triggerSound("tick");
      const tunerEl = document.getElementById("birth-month-selector");
      if (tunerEl) {
        tunerEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      setTimeout(() => setMonthWarning(false), 4000);
      return;
    }

    if (isScanning) return;
    
    // Clear state
    setShareImage(null);
    setShowStoryPreview(false);
    triggerSound("sweep");
    setIsScanning(true);
    setScanProgress(0);

    const PersianLogMessages = [
      "در حال اسکن نوسانات ذهن...",
      "برقرار‌ی اتصال با مدار فرکانسی...",
      "فیلتر کردن امواج مزاحم محیطی...",
      "سیگنال کشف شد! در حال رمزگشایی کتیبه‌های معنا..."
    ];

    setScanMessage(PersianLogMessages[0]);

    // Animate progress up to 100%
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Finalize drawing the signal
        drawRandomSignal();
      } else {
        triggerSound("tick");
        setScanProgress(progress);
        
        // Change messages dynamically
        if (progress > 25 && progress <= 50) {
          setScanMessage(PersianLogMessages[1]);
        } else if (progress > 50 && progress <= 78) {
          setScanMessage(PersianLogMessages[2]);
        } else if (progress > 78) {
          setScanMessage(PersianLogMessages[3]);
        }
      }
    }, 100);
  };

  // Draw random signal from filtered list matching channel bias and aligned with Astro Personalization
  const drawRandomSignal = () => {
    // 1. Filter pool based on bias channel
    let filtered = SIGNALS_POOL;
    if (vibeChannel === "mind") {
      filtered = SIGNALS_POOL.filter(s => s.category.includes("ذهن") || s.category.includes("خرد") || s.category.includes("شفقت") || s.category.includes("قدردانی"));
    } else if (vibeChannel === "action") {
      filtered = SIGNALS_POOL.filter(s => s.category.includes("حرکت") || s.category.includes("تحول") || s.category.includes("قدرت"));
    } else if (vibeChannel === "creative") {
      filtered = SIGNALS_POOL.filter(s => s.category.includes("خلاقیت"));
    } else if (vibeChannel === "inner") {
      filtered = SIGNALS_POOL.filter(s => s.category.includes("پذیرش") || s.category.includes("رهایی") || s.category.includes("صبر"));
    }

    // fallback if filter is completely empty (though pool has all)
    if (filtered.length === 0) filtered = SIGNALS_POOL;

    // 2. Deterministic draw based on selected zodiac element/month + current day of year
    const monthId = selectedMonthId || 1;
    const today = new Date();
    const daySeed = today.getUTCDate() + (today.getUTCMonth() + 1) * 31 + today.getUTCFullYear();
    const channelSeed = vibeChannel.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    // Seed formula representing cosmic alignment
    const indexSeed = (monthId * 23) + daySeed + channelSeed;
    const selectIndex = indexSeed % filtered.length;
    const signal = filtered[selectIndex];

    // 3. Complete scanning, save history, and pop modal!
    setTimeout(() => {
      setSelectedSignal(signal);
      setIsScanning(false);
      triggerSound("chime");

      // Add to unique history
      if (!historyIds.includes(signal.id)) {
        const newHistory = [signal.id, ...historyIds].slice(0, 8); // Hold max 8 items
        saveHistory(newHistory);
      }
    }, 300);
  };

  // Fast read from history
  const openHistorySignal = (signal: Signal) => {
    setShareImage(null);
    setShowStoryPreview(false);
    setSelectedSignal(signal);
    triggerSound("chime");
  };

  // Convert clean past ID back to signal resource
  const historySignals = useMemo(() => {
    return historyIds
      .map(id => SIGNALS_POOL.find(s => s.id === id))
      .filter((s): s is Signal => !!s);
  }, [historyIds]);

  // Copy quote text function
  const copySignalText = (signal: Signal) => {
    const textToCopy = `✨ ${signal.title} ✨\n\n${signal.paragraphs.join("\n\n")}\n\n💠 فرکانس کیهانی: ${signal.attributes.cosmicFrequency}\n📍 سیگنال امروز من از @YourDailySignal`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedText(true);
    triggerSound("tick");
    setTimeout(() => setCopiedText(false), 2500);
  };

  // Generate share image
  const handleGenerateStory = async (signal: Signal) => {
    if (isGeneratingShare) return;
    setIsGeneratingShare(true);
    triggerSound("tick");
    
    try {
      const dataUrl = await exportSignalToStoryCanvas(
        signal, 
        "render-anchor",
        selectedMonthProfile?.name,
        weeklyAffirmation.text
      );
      setShareImage(dataUrl);
      setShowStoryPreview(true);
      triggerSound("sweep");
    } catch (e) {
      console.error("Failed to render story canvas:", e);
    } finally {
      setIsGeneratingShare(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 relative overflow-hidden ${isDarkMode ? "bg-[#050811] text-slate-100" : "bg-[#f5f7fc] text-slate-900"} cyber-grid`}>
      
      {/* Decorative ambient glowing backdrops (Only in dark mode for extra glowing contrast) */}
      {isDarkMode && (
        <>
          <div className="absolute top-[-300px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full animate-pulseGlow pointer-events-none -z-10" />
          <div className="absolute top-[400px] left-[10%] w-[400px] h-[400px] bg-blue-950/20 rounded-full animate-pulseGlow pointer-events-none -z-10" style={{ animationDelay: "4s" }} />
          <div className="absolute bottom-[-100px] right-[5%] w-[450px] h-[450px] bg-cyan-950/20 rounded-full animate-pulseGlow pointer-events-none -z-10" style={{ animationDelay: "8s" }} />
        </>
      )}

      {/* Main Container */}
      <div className="w-full max-w-7xl mx-auto px-4 py-8 relative flex flex-col justify-between min-h-screen">
        
        {/* HEADER SECTION */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-4 border-b border-dashed border-slate-500/10 z-10" id="main-header">
          <div className="text-center sm:text-right" dir="rtl">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <Radio className="w-6 h-6 animate-pulse" />
              </span>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 font-sans">
                  سیگنال امروز تو
                </h1>
                <p className="text-xs font-mono font-medium text-slate-500 mt-0.5 tracking-wider uppercase">
                  Your Daily Signal — Cosmic Balance & Guidance
                </p>
              </div>
            </div>
          </div>

          {/* Quick controls (Theme, Sound, Sync) */}
          <div className="flex items-center gap-2">
            
            {/* UTC clock info */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono bg-slate-500/5 text-slate-500 border border-slate-500/10">
              <Clock className="w-3.5 h-3.5" />
              <span>{currentTime}</span>
            </div>

            {/* Mute/Audio Button */}
            <button 
              onClick={() => setIsMuted(!isMuted)}
              id="sound-toggle"
              className={`p-2.5 rounded-xl border transition-all duration-300 ${
                isMuted 
                  ? "bg-red-500/5 hover:bg-red-500/10 border-red-500/20 text-red-400" 
                  : "bg-slate-500/5 hover:bg-slate-500/10 border-slate-500/10 text-slate-400"
              }`}
              title={isMuted ? "Unmute sounds" : "Mute sounds"}
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>

            {/* Dark/Light mode toggle */}
            <button 
              onClick={() => {
                setIsDarkMode(!isDarkMode);
                triggerSound("tick");
              }}
              id="theme-toggle"
              className="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/10 hover:bg-slate-500/10 text-slate-400 hover:text-slate-200 transition-all duration-300"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-500" />}
            </button>
          </div>
        </header>

        {/* HERO / BENTO BOX GRID LAYOUT */}
        <main className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-6 my-6">

          {/* BENTO COLUMN 1: LEFT PANEL (Telemetry, Vibes Tuning, Interactive Channels) */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            
            {/* Bento Widget 0: Astro-Personalization Selector */}
            <div className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
              isDarkMode 
                ? "bg-[#0b1020]/40 border-slate-800/60 backdrop-blur-md" 
                : "bg-white border-slate-200/80 shadow-sm"
              } ${monthWarning ? "ring-2 ring-red-500 border-red-500 animate-[pulse_1s_ease-in-out_infinite]" : ""}`}
              id="birth-month-selector"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-400/10">
                  <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500">
                    Astro-Personalization / کالیبراتور اخترشناسی
                  </span>
                  <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: "12s" }} />
                </div>
                
                <h3 className="text-right text-base font-bold text-slate-300 dark:text-slate-200 mb-1" dir="rtl">
                  ماه تولد خود را انتخاب کن
                </h3>
                <p className="text-right text-xs text-slate-500 mb-4" dir="rtl">
                  پیکربندی تله‌متری و فرکانس سیگنال امروز تو بر اساس عنصر ذاتی ماه تولدت کالیبره می‌شود.
                </p>

                {/* Dropdown Select wrapper */}
                <div className="relative mb-4" dir="rtl">
                  <select
                    value={selectedMonthId || ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      setSelectedMonthId(val ? parseInt(val, 10) : null);
                      triggerSound("tick");
                    }}
                    className={`w-full text-right px-4 py-3.5 rounded-2xl border text-sm transition-all duration-300 outline-none appearance-none cursor-pointer font-sans font-bold ${
                      isDarkMode
                        ? "bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-200"
                        : "bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-700 font-medium"
                    } ${monthWarning ? "border-red-500/80 text-red-400" : ""}`}
                  >
                    <option value="" className="text-slate-500">-- انتخاب ماه تولد / نشان فلکی --</option>
                    {MONTHS_PROFILES.map((profile) => (
                      <option key={profile.id} value={profile.id} className={isDarkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"}>
                        {profile.name} ({profile.zodiacSign} - {profile.symbol})
                      </option>
                    ))}
                  </select>
                  {/* Custom pointing drop arrow */}
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 font-mono text-xs">
                    ▼
                  </div>
                </div>

                {/* Selected Month profile details badge layout */}
                <AnimatePresence mode="wait">
                  {selectedMonthProfile ? (
                    <motion.div
                      key={selectedMonthProfile.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-500/5 to-cyan-500/5 border border-slate-500/10 flex flex-col gap-2"
                      dir="rtl"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-purple-400 font-mono tracking-widest uppercase">
                          ELEM: {selectedMonthProfile.elementEnglish} ({selectedMonthProfile.element})
                        </span>
                        <span className="font-bold text-amber-500">
                          {selectedMonthProfile.symbol} {selectedMonthProfile.zodiacSign}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-400 font-sans mt-1">
                        ✨ {selectedMonthProfile.vibeReference}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 rounded-2xl border border-dashed border-amber-500/20 bg-amber-500/5 text-center text-xs text-amber-500"
                      dir="rtl"
                    >
                      ⚠️ انتخاب ماه تولد برای پیوند فرکانس الزامی است.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
            
            {/* Bento Widget 1: Focus Tuner */}
            <div className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
              isDarkMode 
                ? "bg-[#0b1020]/40 border-slate-800/60 backdrop-blur-md" 
                : "bg-white border-slate-200/80 shadow-sm"
              }`}
              id="focus-tuner"
            >
              <div>
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-400/10">
                  <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500">
                    Resonance Tuner / تنظیم ارتعاش
                  </span>
                  <Compass className="w-4 h-4 text-purple-400" />
                </div>
                
                <h3 className="text-right text-base font-bold text-slate-300 dark:text-slate-200 mb-1" dir="rtl">
                  بر روی چه فرکانسی تمرکز داری؟
                </h3>
                <p className="text-right text-xs text-slate-500 mb-4" dir="rtl">
                  شبکه کیهانی را روی محور خواسته‌های امروزت فیلتر کن تا سیگنال سفارشی‌تری از مدار دریافت کنی.
                </p>

                {/* Vertical tuner buttons */}
                <div className="flex flex-col gap-2" dir="rtl">
                  {[
                    { key: "all", label: "همه کانال‌ها (تمام فرکانس‌ها)", sub: "Full cosmic sweep", color: "from-purple-500 via-blue-500 to-cyan-500" },
                    { key: "mind", label: "ذهن‌آگاهی & خرد عمیق", sub: "Wisdom, Gratitude, Mindfulness", color: "from-purple-500 to-indigo-500" },
                    { key: "action", label: "پویایی، گام نو & تحول", sub: "Momentum & Breakthrough", color: "from-blue-500 to-cyan-500" },
                    { key: "creative", label: "بارقه خلاقیت & فرکانس ایده", sub: "Theta flow state", color: "from-yellow-400 to-amber-500" },
                    { key: "inner", label: "صبر، پذیرش & رهایی", sub: "Releasing resistance", color: "from-emerald-400 to-teal-500" },
                  ].map((chan) => (
                    <button
                      key={chan.key}
                      onClick={() => {
                        setVibeChannel(chan.key);
                        triggerSound("tick");
                      }}
                      className={`text-right px-4 py-3 rounded-2xl border text-sm transition-all duration-300 relative overflow-hidden group ${
                        vibeChannel === chan.key
                          ? isDarkMode 
                            ? "bg-slate-500/10 border-purple-500/40 text-purple-400" 
                            : "bg-purple-50/70 border-purple-400 text-purple-700"
                          : isDarkMode 
                            ? "bg-slate-900/30 border-slate-800 hover:border-slate-700/80 text-slate-400 hover:text-slate-200" 
                            : "bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-800"
                      }`}
                    >
                      {/* Active glowing indicator light */}
                      {vibeChannel === chan.key && (
                        <span className={`absolute left-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gradient-to-r ${chan.color} shadow-[0_0_10px_rgba(168,85,247,0.5)]`} />
                      )}
                      
                      <div className="font-semibold">{chan.label}</div>
                      <div className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400 transition-colors mt-0.5">{chan.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento Widget 1.5: Weekly Mindset Anchor */}
            <div className={`p-6 rounded-3xl border transition-all duration-300 ${
              isDarkMode 
                ? "bg-[#0b1020]/40 border-slate-800/60 backdrop-blur-md" 
                : "bg-white border-slate-200/80 shadow-sm"
              }`}
              id="weekly-affirmation"
            >
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-400/10">
                <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500">
                  Weekly Affirmation / لنگر مکتوب هفته
                </span>
                <span className="text-[9.5px] px-2.5 py-0.5 rounded-full font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  {weeklyAffirmation.focusArea}
                </span>
              </div>

              <div className="text-right" dir="rtl">
                <blockquote className="text-sm font-medium text-slate-200 dark:text-slate-100 italic leading-relaxed border-r-2 border-purple-500 pr-3.5 my-1">
                  "{weeklyAffirmation.text}"
                </blockquote>
                <p className="text-[9px] text-slate-500 font-mono mt-3.5 text-left uppercase">
                  ACTIVE ON UTC WEEK #{weeklyAffirmation.weekNum}
                </p>
              </div>
            </div>

            {/* Bento Widget 2: Cosmic Live telemetry card */}
            <div className={`p-6 rounded-3xl border transition-all duration-300 ${
              isDarkMode 
                ? "bg-[#0b1020]/40 border-slate-800/60 backdrop-blur-md" 
                : "bg-white border-slate-200/80 shadow-sm"
              }`}
              id="cosmic-telemetry"
            >
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-400/10">
                <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500">
                  Cosmic Field Alignments / موقعیت کیهانی
                </span>
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 rounded-2xl bg-slate-500/5 border border-slate-500/5">
                  <div className="text-[10.5px] text-slate-500 tracking-wide mb-1 font-sans">طول‌موج امروز</div>
                  <div className="text-xl font-bold font-mono text-cyan-400">{cosmicWavelength} Hz</div>
                  <div className="text-[9px] font-mono text-slate-600 uppercase mt-1">Cosmic Tide</div>
                </div>
                <div className="text-center p-3 rounded-2xl bg-slate-500/5 border border-slate-500/5">
                  <div className="text-[10.5px] text-slate-500 tracking-wide mb-1">هم‌ترازی اختران</div>
                  <div className="text-xl font-bold font-mono text-purple-400">{astralAlignment}%</div>
                  <div className="text-[9px] font-mono text-slate-600 uppercase mt-1">Astral Accuracy</div>
                </div>
              </div>

              {/* Fake real-time live grid wave bar diagram */}
              <div className="mt-4 p-3 rounded-2xl bg-slate-505/5 border border-slate-500/5 flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>CHANNEL RESISTANCE</span>
                  <span>NORMAL FLOW</span>
                </div>
                <div className="w-full bg-slate-800/50 rounded-full h-1.5 overflow-hidden">
                  <motion.div 
                    className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 h-full rounded-full"
                    animate={{ width: ["82%", "94%", "87%", "91%", "82%"] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>

          </div>

          {/* BENTO COLUMN 2: CENTER PIECE (Interactive core scanning generator) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* Bento Widget 3: Giant Interactive Node */}
            <div className={`p-8 sm:p-12 rounded-3xl border transition-all duration-300 flex flex-col justify-between relative overflow-hidden flex-grow shadow-lg ${
              isDarkMode 
                ? "bg-[#0b1126]/60 border-slate-800/80 backdrop-blur-md" 
                : "bg-white border-slate-200 shadow-sm"
              }`}
              id="interactive-receptor"
            >
              {/* Giant abstract cyber graphic behind */}
              <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
                <div className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full border-2 border-dashed border-purple-500 animate-[spin_100s_linear_infinite]" />
                <div className="w-[180px] h-[180px] sm:w-[280px] sm:h-[280px] rounded-full border border-cyan-400 absolute animate-[spin_60s_linear_infinite_reverse]" />
              </div>

              {/* Status light tag */}
              <div className="flex justify-between items-center z-10" dir="rtl">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-mono font-medium tracking-wide text-slate-400" dir="ltr">
                    SYSTEM STATUS: READY TO BEACON
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                  Signal Oracle V1.1
                </div>
              </div>

              {/* Central Interactive Content panel */}
              <div className="my-10 text-center flex flex-col items-center justify-center z-10">
                
                {/* Visual state presentation */}
                <AnimatePresence mode="wait">
                  {isScanning ? (
                    <motion.div 
                      key="scanning"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center py-6"
                    >
                      {/* Laser scanning visual wave effects */}
                      <div className="relative w-44 h-44 rounded-full flex items-center justify-center border-4 border-dashed border-slate-700 p-2 overflow-hidden mb-6 bg-slate-900/50">
                        {/* Interactive scan line */}
                        <motion.div 
                          className="absolute w-full h-[3px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
                          animate={{ top: ["0%", "100%", "0%"] }}
                          transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                        />
                        {/* Wave pulse ripples */}
                        <motion.div 
                          className="w-28 h-28 rounded-full border-2 border-purple-500/40"
                          animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.8, 0.3] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        />
                        
                        <div className="absolute text-3xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400">
                          {scanProgress}%
                        </div>
                      </div>

                      <h4 className="text-lg font-bold font-sans text-purple-300 mb-2" dir="rtl">
                        {scanMessage}
                      </h4>
                      <p className="text-xs text-slate-500 font-mono tracking-wider">
                        De-modulating hyper-resonance coordinates...
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="ready"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex flex-col items-center"
                    >
                      {/* Breathing magical visual sphere element */}
                      <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center mb-8">
                        {/* Outer rotating neon orb glows */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 via-blue-500 to-cyan-400 opacity-20 blur-2xl animate-pulse" />
                        <motion.div 
                          className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border-2 border-dashed border-slate-700/80"
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                        />
                        
                        {/* Inner breathing orb */}
                        <motion.button
                          onClick={startSignalScanning}
                          className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 cursor-pointer flex flex-col items-center justify-center text-white font-sans text-lg font-extrabold shadow-[0_0_40px_rgba(139,92,246,0.5)] transition-all hover:scale-105 active:scale-95 group relative border border-white/20 z-10"
                        >
                          <span className="absolute inset-[-1px] rounded-full bg-inherit -z-10 group-hover:blur-md opacity-75 transition-all duration-300" />
                          <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 mb-2 text-yellow-300 animate-bounce" />
                          <span className="text-base sm:text-lg select-none" dir="rtl">دریافت سیگنال</span>
                        </motion.button>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-black mb-2 text-slate-200 text-center" dir="rtl">
                        سیگنال مکتوبِ روح خود را احضار کن
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-400 max-w-md text-center leading-relaxed" dir="rtl">
                        دستانت را روی دایره مرکزی قرار داده، ذهن خود را رها کن و با کلیک بر روی آن فرکانس اختصاصی زندگیِ امروز خود را رصد کن.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Bento Footer metrics layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-500/10 z-10" dir="rtl">
                
                {/* Mini Box A */}
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-500/5 border border-slate-500/5">
                  <span className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                    <Activity className="w-5 h-5" />
                  </span>
                  <div>
                    <h5 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider"> decoded worldwide</h5>
                    <p className="text-base font-extrabold font-mono text-slate-300 dark:text-slate-200 mt-0.5">
                      {signalsTransmitted.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Mini Box B */}
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-500/5 border border-slate-500/5">
                  <span className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                    <History className="w-5 h-5" />
                  </span>
                  <div className="text-right">
                    <h5 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider text-left">Archive Count</h5>
                    <p className="text-base font-extrabold font-mono text-slate-300 dark:text-slate-200 mt-0.5" dir="ltr">
                      {historyIds.length} Saved
                    </p>
                  </div>
                </div>

                {/* Mini Box C */}
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-500/5 border border-slate-500/5">
                  <span className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400">
                    <Cpu className="w-5 h-5" />
                  </span>
                  <div>
                    <h5 className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Tuner Focus</h5>
                    <p className="text-sm font-extrabold text-slate-300 dark:text-slate-200 mt-0.5">
                      {vibeChannel === "all" && "تمام پهنای باند"}
                      {vibeChannel === "mind" && "ذهن‌آگاهی & خرد"}
                      {vibeChannel === "action" && "پویایی & تحول"}
                      {vibeChannel === "creative" && "مجرای خلاقیت"}
                      {vibeChannel === "inner" && "رهایی & ریتول"}
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Bento Widget 4: Real-time Signal History Shelf */}
            <div className={`p-6 rounded-3xl border transition-all duration-300 ${
              isDarkMode 
                ? "bg-[#0b1020]/40 border-slate-800/60 backdrop-blur-md" 
                : "bg-white border-slate-200/80 shadow-sm"
              }`}
              id="signals-archive"
            >
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-400/10">
                <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500">
                  Signal Reception Logger / تاریخچه سیگنال‌های دریافتی دستگاه
                </span>
                <History className="w-4 h-4 text-purple-400" />
              </div>

              {historySignals.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-sm" dir="rtl">
                  هنوز هیچ سیگنالی دریافت نکرده‌اید. دکمه بالا را زده تا تاریخچه ثبت شود.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" dir="rtl">
                  {historySignals.map((sig) => (
                    <button
                      key={sig.id}
                      onClick={() => openHistorySignal(sig)}
                      className="p-3 rounded-2xl border bg-slate-500/5 border-slate-500/15 hover:border-purple-500/40 text-right transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between h-24"
                    >
                      <span className={`text-[9.5px] font-bold ${sig.textColor}`}>
                        {sig.category}
                      </span>
                      <span className="text-xs font-bold text-slate-300 dark:text-slate-100 truncate w-full">
                        {sig.title}
                      </span>
                      <span className="text-[8px] font-mono text-slate-500 text-left w-full block tracking-widest uppercase">
                        {sig.attributes.cosmicFrequency}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

        </main>

        {/* FOOTER SECTION */}
        <footer className="text-center py-6 mt-8 border-t border-slate-500/10 text-slate-500 text-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div dir="rtl">
            طراحی شده با الهام از ذهن آگاهی و علوم سایبرنتیک کیهانی ● اثر انگشت فرکانسیِ تو
          </div>
          <div className="font-mono">
            &copy; 2026 Your Daily Signal. All Rights Decrypted.
          </div>
        </footer>

      </div>

      {/* DETAILED SIGNAL POP-UP MODAL */}
      <AnimatePresence>
        {selectedSignal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            
            {/* Dark glass backdrop with high blur blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSignal(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className={`w-full max-w-2xl rounded-3xl border shadow-2xl relative overflow-hidden z-10 my-8 ${
                isDarkMode 
                  ? "bg-[#0b1126]/90 border-slate-800" 
                  : "bg-white/95 border-slate-200"
              }`}
              style={{
                boxShadow: isDarkMode ? `0 20px 50px -10px ${selectedSignal.glowColor}` : "none"
              }}
              id="signal-modal"
            >
              
              {/* Colored abstract decorative aura behind inside modal header */}
              <div 
                className="absolute top-0 right-1/2 translate-x-1/2 w-64 h-32 rounded-full filter blur-3xl opacity-30 pointer-events-none"
                style={{ backgroundColor: selectedSignal.glowColor }}
              />

              {/* Close Button top-left/right */}
              <button 
                onClick={() => setSelectedSignal(null)}
                className="absolute top-5 left-5 p-2 rounded-full border border-slate-500/10 bg-slate-500/5 text-slate-400 hover:text-slate-100 hover:scale-105 transition-all z-20"
                id="close-modal"
                title="بستن پنجره"
              >
                  <X className="w-5 h-5" />
              </button>

              {/* Content Box */}
              <div className="p-6 sm:p-8 md:p-10" dir="rtl">
                
                {/* Header info */}
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold font-sans tracking-wide bg-slate-500/5 border ${selectedSignal.borderColor} ${selectedSignal.textColor}`}>
                    {selectedSignal.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest hidden sm:inline" dir="ltr">
                    / {selectedSignal.categoryEnglish}
                  </span>
                </div>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-white dark:to-slate-400 leading-tight mb-4">
                  {selectedSignal.title}
                </h2>

                {/* Astro Calibration banner */}
                {selectedMonthProfile && (
                  <div className="flex items-center gap-2 mb-4 p-3 rounded-2xl bg-purple-500/5 border border-purple-500/10 text-xs text-slate-300 font-sans" dir="rtl">
                    <span>✨ سیگنال کالیبره‌شده برای متولدین ماه <strong>{selectedMonthProfile.name}</strong> ({selectedMonthProfile.symbol} - عنصر ذاتى {selectedMonthProfile.element})</span>
                  </div>
                )}

                {/* Dynamic laser path separator */}
                <div className="w-full h-[1px] bg-slate-800/80 rounded-full mb-6 overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent w-full"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  />
                </div>

                {/* Main Text block */}
                <div className="space-y-4 text-slate-300 dark:text-slate-300 leading-relaxed text-sm sm:text-base text-justify font-sans">
                  {selectedSignal.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Weekly Mindset Anchor custom segment */}
                <div className="mt-6 p-4 rounded-2xl bg-gradient-to-l from-indigo-950/20 via-purple-950/20 to-transparent border border-purple-500/15" dir="rtl">
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold text-purple-400">
                    <span>⚓ لنگر ذهنی و جمله تاکیدی این هفته:</span>
                    <span className="text-[10px] font-mono opacity-50">WEEKLY ANCHOR / {weeklyAffirmation.focusArea}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-100 italic leading-relaxed">
                    "{weeklyAffirmation.text}"
                  </p>
                </div>

                {/* Cyber parameters section */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-8 pt-6 border-t border-slate-500/10" dir="ltr">
                  <div className="bg-slate-500/5 rounded-2xl p-3 border border-slate-500/5 text-center">
                    <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Frequency</div>
                    <div className={`text-sm sm:text-base font-extrabold font-mono mt-1 ${selectedSignal.textColor}`}>
                      {selectedSignal.attributes.cosmicFrequency}
                    </div>
                  </div>
                  <div className="bg-slate-500/5 rounded-2xl p-3 border border-slate-500/5 text-center">
                    <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Synchronicity</div>
                    <div className={`text-sm sm:text-base font-extrabold font-mono mt-1 ${selectedSignal.textColor}`}>
                      {selectedSignal.attributes.synchronicity}
                    </div>
                  </div>
                  <div className="bg-slate-500/5 rounded-2xl p-3 border border-slate-500/5 text-center">
                    <div className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">Wave Mode</div>
                    <div className={`text-xs sm:text-sm font-bold truncate mt-1 ${selectedSignal.textColor}`}>
                      {selectedSignal.attributes.resonanceType}
                    </div>
                  </div>
                </div>

                {/* Action buttons list */}
                <div className="flex flex-col sm:flex-row items-center gap-3 mt-8">
                  
                  {/* Share as Story button */}
                  <button
                    onClick={() => handleGenerateStory(selectedSignal)}
                    disabled={isGeneratingShare}
                    className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer border border-white/10 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] duration-300 disabled:opacity-55"
                  >
                    {isGeneratingShare ? (
                      <>
                        <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                        <span>در حال تولید فریم استوری...</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4.5 h-4.5" />
                        <span>اشتراک‌گذاری در استوری</span>
                      </>
                    )}
                  </button>

                  {/* Copy Text with Sparkles */}
                  <button
                    onClick={() => copySignalText(selectedSignal)}
                    className="w-full sm:w-auto py-3 px-5 rounded-xl bg-slate-500/5 border border-slate-500/10 hover:bg-slate-500/10 text-slate-300 font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    {copiedText ? (
                      <>
                        <Check className="w-4.5 h-4.5 text-emerald-400" />
                        <span className="text-emerald-400">سیگنال کپی شد!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4.5 h-4.5" />
                        <span>کپی متن سیگنال</span>
                      </>
                    )}
                  </button>

                </div>

              </div>

              {/* Collapsible Instagram Story preview container inside modal */}
              <AnimatePresence>
                {showStoryPreview && shareImage && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="border-t border-slate-500/15 overflow-hidden bg-slate-950"
                  >
                    <div className="p-6 text-center">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                          9:16 Story Frame Created / آماده دانلود استوری
                        </span>
                        <button 
                          onClick={() => setShowStoryPreview(false)}
                          className="text-slate-400 hover:text-slate-100 text-xs font-semibold"
                        >
                          پنهان کردن پیش‌نمایش
                        </button>
                      </div>

                      {/* Display rendered Canvas Story Image (smaller version) for double check */}
                      <div className="mx-auto my-4 w-48 sm:w-56 overflow-hidden rounded-2xl border-4 border-slate-800 shadow-2xl relative group">
                        <img 
                          src={shareImage} 
                          alt="Story Frame Preview" 
                          className="w-full object-cover rounded-md"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 duration-300 flex items-center justify-center pointer-events-none p-2">
                          <span className="text-[10px] text-white" dir="rtl">فایل آماده دانلود است</span>
                        </div>
                      </div>

                      {/* Download file triggered directly */}
                      <a 
                        href={shareImage} 
                        download={`Your_Daily_Signal_ID_${selectedSignal.id}.png`}
                        className="inline-flex items-center gap-2 py-2 px-5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs tracking-wide cursor-pointer transition-colors mt-2"
                        onClick={() => triggerSound("sweep")}
                      >
                        <Download className="w-4 h-4" />
                        <span>دانلود فایل نهاییِ تصویر</span>
                      </a>
                      
                      <p className="text-[10.5px] text-slate-500 leading-relaxed mt-3 max-w-sm mx-auto" dir="rtl">
                        فایل با فرمت تصویر (.PNG) با ابعاد استاندارد تلفن همراه ذخیره می‌شود. می‌توانید آن را مستقیماً در استوری اینستاگرام، تلگرام یا واتس‌اپ پین کنید.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
