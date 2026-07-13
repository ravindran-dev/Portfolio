"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDesktopStore } from "@/store/useDesktopStore";
import { SiArchlinux } from "react-icons/si";
import { FiPower, FiImage, FiPackage, FiCpu, FiRefreshCw, FiLock, FiCalendar } from "react-icons/fi";
import {
  FaWifi, FaLock, FaVolumeHigh, FaVolumeLow, FaVolumeOff, FaVolumeXmark,
  FaBatteryFull, FaBatteryThreeQuarters, FaBatteryHalf, FaBatteryQuarter, FaBatteryEmpty, FaBolt
} from "react-icons/fa6";

function VolumeIcon({ isMuted, volume, className }: { isMuted: boolean; volume: number; className?: string }) {
  if (isMuted || volume === 0) return <FaVolumeXmark className={className} />;
  if (volume < 33) return <FaVolumeOff className={className} />;
  if (volume < 66) return <FaVolumeLow className={className} />;
  return <FaVolumeHigh className={className} />;
}

function BatteryIcon({ level, charging, className }: { level: number | null; charging: boolean; className?: string }) {
  if (level === null) return <FaBatteryFull className={`${className} opacity-40`} />;
  if (charging) return <FaBolt className={className} />;
  if (level >= 87) return <FaBatteryFull className={className} />;
  if (level >= 62) return <FaBatteryThreeQuarters className={className} />;
  if (level >= 37) return <FaBatteryHalf className={className} />;
  if (level >= 12) return <FaBatteryQuarter className={className} />;
  return <FaBatteryEmpty className={className} />;
}

/* Waybar module pill */
const modulePill = "flex items-center gap-1.5 h-[26px] px-2.5 rounded-lg bg-[#1e1e2e]/85 border border-white/[0.06] font-mono text-[11px] transition-all duration-200 hover:border-white/15";

export default function Waybar() {
  const { activeWorkspace, setActiveWorkspace, wallpaper, setWallpaper, windows, focusedWindow, toggleLauncher } = useDesktopStore();
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [isCharging, setIsCharging] = useState(false);
  const [showWifi, setShowWifi] = useState(false);
  const [showBattery, setShowBattery] = useState(false);
  const [showWallpaper, setShowWallpaper] = useState(false);
  const [showPower, setShowPower] = useState(false);
  const [cpuLoad, setCpuLoad] = useState(7);
  const [wifiNetworks, setWifiNetworks] = useState([
    { name: 'Hypersource', signal: 'Strong', locked: true },
    { name: 'Family Office', signal: 'Medium', locked: true },
    { name: 'drpatramsey-5G', signal: 'Strong', locked: true }
  ]);

  const [showVolumePopup, setShowVolumePopup] = useState(false);
  const [volume, setVolume] = useState(70);
  const [isMuted, setIsMuted] = useState(false);

  const wifiRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);
  const powerRef = useRef<HTMLDivElement>(null);
  const lastPlayTime = useRef(0);

  const playVolumeTick = (vol: number) => {
    if (typeof window === "undefined") return;
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);

      const volumeLevel = vol / 100;
      gain.gain.setValueAtTime(volumeLevel * 0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {
      console.warn("Audio Context failed:", e);
    }
  };

  const playAudioFeedback = (vol: number) => {
    const now = Date.now();
    if (now - lastPlayTime.current > 150) {
      playVolumeTick(vol);
      lastPlayTime.current = now;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wifiRef.current && !wifiRef.current.contains(event.target as Node)) {
        setShowWifi(false);
      }
      if (volumeRef.current && !volumeRef.current.contains(event.target as Node)) {
        setShowVolumePopup(false);
      }
      if (powerRef.current && !powerRef.current.contains(event.target as Node)) {
        setShowPower(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Simulated live CPU load for the cpu module
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuLoad(prev => {
        const next = prev + (Math.random() * 8 - 4);
        return Math.min(38, Math.max(2, Math.round(next)));
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Simulate WiFi scanning
  useEffect(() => {
    if (showWifi) {
      const interval = setInterval(() => {
        setWifiNetworks(prev => [...prev].sort(() => Math.random() - 0.5));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [showWifi]);

  const wallpapers = ['Space-Nebula', 'Tokyo_Pink', 'Dreamy-Aesthetic', 'Lofi-Desktop', 'Techno-Geek'];

  const cycleWallpaper = () => {
    const currentIndex = wallpapers.indexOf(wallpaper);
    const nextIndex = (currentIndex + 1) % wallpapers.length;
    setWallpaper(wallpapers[nextIndex]);
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      setDate(now.toLocaleDateString([], { weekday: 'short', day: '2-digit', month: 'short' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let battery: any;
    let updateBattery: () => void;

    const fetchBattery = async () => {
      try {
        // Battery Status API — supported in Chromium (Chrome/Edge/Brave) on Windows,
        // macOS and Linux alike. Firefox and Safari removed it entirely for privacy
        // reasons, so there's no real percentage to report there.
        if ('getBattery' in navigator) {
          battery = await (navigator as any).getBattery();
          updateBattery = () => {
            setBatteryLevel(Math.round(battery.level * 100));
            setIsCharging(battery.charging);
          };
          updateBattery();
          battery.addEventListener('levelchange', updateBattery);
          battery.addEventListener('chargingchange', updateBattery);
        } else {
          setBatteryLevel(null);
          setIsCharging(false);
        }
      } catch (e) {
        setBatteryLevel(null);
        setIsCharging(false);
      }
    };
    fetchBattery();

    return () => {
      if (battery && updateBattery) {
        battery.removeEventListener('levelchange', updateBattery);
        battery.removeEventListener('chargingchange', updateBattery);
      }
    };
  }, []);

  const getActiveTitle = () => {
    if (!focusedWindow) return "~";
    const win = windows[focusedWindow];
    if (!win || !win.isOpen || win.isMinimized) return "~";
    return win.title;
  };
  const activeTitle = getActiveTitle();

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-2 inset-x-2 h-9 z-40 flex items-center justify-between gap-2 px-2 rounded-xl backdrop-blur-2xl bg-[#11111b]/80 border border-white/[0.07] shadow-[0_8px_32px_rgba(0,0,0,0.45)] text-[#cdd6f4] select-none"
    >
      {/* ── Left: Arch launcher + workspaces + window title ── */}
      <div className="flex items-center gap-2 min-w-0">
        <motion.button
          type="button"
          title="App Launcher (Ctrl+Space)"
          onClick={toggleLauncher}
          whileHover={{ scale: 1.15, rotate: 8 }}
          whileTap={{ scale: 0.9 }}
          className="w-7 h-7 rounded-lg flex items-center justify-center text-[#1793d1] hover:bg-[#1793d1]/15 transition-colors text-[17px] shrink-0"
        >
          <SiArchlinux className="drop-shadow-[0_0_8px_rgba(23,147,209,0.7)]" />
        </motion.button>

        {/* Workspaces */}
        <div className="flex items-center gap-0.5 h-[26px] px-1 rounded-lg bg-[#1e1e2e]/85 border border-white/[0.06]">
          {[1, 2, 3, 4, 5].map((ws) => {
            const hasWindows = Object.values(windows).some(w => w.isOpen && w.workspaceId === ws);
            const isActive = activeWorkspace === ws;
            return (
              <button
                key={ws}
                onClick={() => setActiveWorkspace(ws)}
                className="relative w-6 h-5 rounded-md flex items-center justify-center font-mono text-[10px] font-bold transition-colors"
              >
                {isActive && (
                  <motion.span
                    layoutId="ws-active"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-[#1793d1] shadow-[0_0_10px_rgba(23,147,209,0.6)]"
                  />
                )}
                <span className={`relative z-10 ${
                  isActive ? "text-[#11111b]" : hasWindows ? "text-[#89b4fa]" : "text-[#6c7086] hover:text-[#cdd6f4]"
                }`}>
                  {ws}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active window title */}
        <div className={`${modulePill} min-w-0 max-w-[220px] hidden sm:flex`}>
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
            activeTitle === "~" ? "bg-[#a6e3a1] shadow-[0_0_6px_#a6e3a1]" : "bg-[#89b4fa] shadow-[0_0_6px_#89b4fa] animate-pulse"
          }`} />
          <span className="truncate text-[#a6adc8] lowercase">{activeTitle === "~" ? "~" : `~/${activeTitle.toLowerCase().replace(/\s+/g, "-")}`}</span>
        </div>
      </div>

      {/* ── Center: clock ── */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2">
        <div className={`${modulePill} text-[#b4befe]`}>
          <FiCalendar className="text-[11px] text-[#cba6f7]" />
          <span>{date}</span>
        </div>
        <div className={`${modulePill} text-[#cdd6f4] font-bold tracking-wider`}>
          {time || "00:00"}
        </div>
      </div>

      {/* ── Right: system modules ── */}
      <div className="flex items-center gap-1.5">

        {/* pacman updates (decorative) */}
        <div className={`${modulePill} text-[#f9e2af] hidden lg:flex`} title="pacman -Syu — system up to date">
          <FiPackage className="text-[12px]" />
          <span>0</span>
        </div>

        {/* CPU */}
        <div className={`${modulePill} text-[#a6e3a1] hidden lg:flex`} title="CPU load">
          <FiCpu className="text-[12px]" />
          <span>{cpuLoad}%</span>
        </div>

        {/* Wallpaper Menu */}
        <div className="relative flex items-center" onMouseEnter={() => setShowWallpaper(true)} onMouseLeave={() => setShowWallpaper(false)}>
          <button type="button" title="Cycle wallpaper" onClick={cycleWallpaper} className={`${modulePill} text-[#fab387] cursor-pointer hover:bg-[#fab387]/10`}>
            <FiImage className="text-[12px]" />
          </button>
          <AnimatePresence>
            {showWallpaper && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.14 }}
                className="absolute top-full mt-2 right-0 w-44 backdrop-blur-3xl bg-[#181825]/95 rounded-xl border border-white/10 shadow-2xl z-[9001] py-1.5 font-mono text-[11px]"
              >
                <div className="text-[9px] text-[#6c7086] px-3 pb-1 mb-1 border-b border-white/10 tracking-wider uppercase">~ hyprpaper</div>
                <div className="px-1.5 flex flex-col gap-0.5">
                  {[
                    { id: "Space-Nebula", name: "space-nebula" },
                    { id: "Tokyo_Pink", name: "tokyo-pink" },
                    { id: "Dreamy-Aesthetic", name: "dreamy-aesthetic" },
                    { id: "Lofi-Desktop", name: "lofi-desktop" },
                    { id: "Techno-Geek", name: "techno-geek" }
                  ].map((wp) => (
                    <button
                      key={wp.id}
                      onClick={() => setWallpaper(wp.id)}
                      className={`text-left px-2.5 py-1 rounded-md text-[11px] transition-all font-mono ${
                        wallpaper === wp.id ? "bg-[#1793d1]/20 text-[#89dceb]" : "text-[#a6adc8] hover:bg-white/10"
                      }`}
                    >
                      {wallpaper === wp.id ? "● " : "○ "}{wp.name}.png
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Volume */}
        <div ref={volumeRef} className="relative flex items-center">
          <button
            type="button"
            title="Volume"
            onClick={() => setShowVolumePopup(!showVolumePopup)}
            className={`${modulePill} cursor-pointer ${showVolumePopup ? 'text-[#89dceb] bg-[#89dceb]/10' : 'text-[#89b4fa] hover:bg-[#89b4fa]/10'}`}
          >
            <VolumeIcon isMuted={isMuted} volume={volume} className="text-[12px]" />
            <span className="hidden md:inline">{isMuted ? 0 : volume}%</span>
          </button>

          <AnimatePresence>
            {showVolumePopup && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.14 }}
                className="absolute top-full mt-2 right-0 w-56 backdrop-blur-3xl bg-[#181825]/95 rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-[9001] p-4 font-mono text-xs text-[#cdd6f4]"
              >
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/10">
                  <span className="font-semibold text-[#cdd6f4] tracking-wide">wireplumber</span>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`text-[9px] font-bold px-2 py-0.5 rounded-full transition-all duration-300 border ${
                      isMuted
                        ? "bg-[#f38ba8]/20 text-[#f38ba8] border-[#f38ba8]/30 shadow-[0_0_8px_rgba(243,139,168,0.2)]"
                        : "bg-white/10 hover:bg-white/20 text-[#cdd6f4] border-white/10"
                    }`}
                  >
                    {isMuted ? "MUTED" : "MUTE"}
                  </button>
                </div>

                {/* Visualizer bars */}
                <div className="flex items-end justify-center gap-1.5 h-6 mb-3 px-2">
                  {[...Array(12)].map((_, i) => {
                    const active = !isMuted && volume > (i * 8);
                    return (
                      <motion.div
                        key={i}
                        animate={{
                          height: active ? [4, 16, 8, 20, 6, 14][(i + Math.round(volume/10)) % 6] : 4
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.2 + (i * 0.1),
                          ease: "easeInOut"
                        }}
                        className={`w-1 rounded-full transition-colors duration-300 ${
                          active ? "bg-gradient-to-t from-[#1793d1] to-[#89dceb]" : "bg-white/10"
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Slider */}
                <div className="flex items-center gap-3 mb-3">
                  <button
                    type="button"
                    title="Mute"
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    <VolumeIcon isMuted={isMuted} volume={volume} />
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={isMuted ? 0 : volume}
                    onChange={(e) => {
                      const newVolume = Number(e.target.value);
                      setVolume(newVolume);
                      if (isMuted) setIsMuted(false);
                      playAudioFeedback(newVolume);
                    }}
                    onPointerDown={(e) => e.stopPropagation()}
                    className="flex-1 h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#1793d1] focus:outline-none"
                  />
                  <span className="font-mono text-[10px] font-bold w-8 text-right text-[#89dceb]">{isMuted ? 0 : volume}%</span>
                </div>

                {/* Preset shortcuts */}
                <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-white/5">
                  {[
                    { label: "Mute", val: 0 },
                    { label: "30%", val: 30 },
                    { label: "60%", val: 60 },
                    { label: "100%", val: 100 }
                  ].map((p) => (
                    <button
                      key={p.label}
                      onClick={() => {
                        setVolume(p.val);
                        setIsMuted(p.val === 0);
                        playVolumeTick(p.val);
                      }}
                      className="py-1 rounded bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-[9px] font-semibold text-center transition-all"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* WiFi */}
        <div ref={wifiRef} className="relative flex items-center">
          <button
            type="button"
            title="Network"
            onClick={() => setShowWifi(!showWifi)}
            className={`${modulePill} cursor-pointer ${showWifi ? 'text-[#89dceb] bg-[#89dceb]/10' : 'text-[#94e2d5] hover:bg-[#94e2d5]/10'}`}
          >
            <FaWifi className="text-[12px]" />
          </button>

          <AnimatePresence>
            {showWifi && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.14 }}
                className="absolute top-full mt-2 right-0 w-64 backdrop-blur-3xl bg-[#181825]/95 rounded-xl border border-white/10 shadow-2xl z-[9001] py-1.5 font-mono text-[11px]"
              >
                <div className="flex items-center justify-between px-3 pb-1 border-b border-white/10 mb-1.5">
                  <span className="font-semibold text-[#cdd6f4]">nmcli — Wi-Fi</span>
                  <div className="w-6 h-3 bg-[#1793d1] rounded-full flex items-center justify-end px-[1px] shadow-inner">
                    <div className="w-2.5 h-2.5 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>

                <div className="px-3 py-0.5 text-[#6c7086] text-[9px] font-semibold tracking-wider uppercase mb-0.5">Connected</div>
                <div className="px-1.5">
                  <div className="flex items-center gap-2 px-2 py-1 rounded-md bg-[#1793d1] text-[#11111b] font-bold cursor-pointer">
                    <FaWifi className="text-xs" />
                    <span className="flex-1 truncate">Office250</span>
                    <FaLock className="text-[9px]" />
                  </div>
                </div>

                <div className="px-3 pt-1.5 pb-0.5 text-[#6c7086] text-[9px] font-semibold tracking-wider uppercase mt-1 mb-0.5 border-t border-white/10">Available</div>
                <div className="px-1.5 max-h-28 overflow-y-auto">
                  {wifiNetworks.map(net => (
                    <div key={net.name} className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-white/5 cursor-pointer text-[#a6adc8]">
                      <FaWifi className="text-xs opacity-70" />
                      <span className="flex-1 truncate">{net.name}</span>
                      {net.locked && <FaLock className="text-[9px] opacity-60" />}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Battery */}
        <div className="relative flex items-center" onMouseEnter={() => setShowBattery(true)} onMouseLeave={() => setShowBattery(false)}>
          <div className={`${modulePill} cursor-pointer text-[#a6e3a1] hover:bg-[#a6e3a1]/10 font-bold`}>
            <BatteryIcon level={batteryLevel} charging={isCharging} className={isCharging ? "text-[12px] animate-pulse" : "text-[12px]"} />
            {batteryLevel !== null && <span>{batteryLevel}%</span>}
          </div>
          <AnimatePresence>
            {showBattery && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.14 }}
                className="absolute top-full mt-2 right-0 w-48 backdrop-blur-3xl bg-[#181825]/95 rounded-xl border border-white/10 shadow-2xl z-[9001] py-2 font-mono text-[11px]"
              >
                <div className="px-3 py-0.5 flex items-center justify-between mb-1 border-b border-white/10 pb-1.5">
                  <span className="font-semibold text-[#6c7086]">upower</span>
                  <span className="font-bold text-[#cdd6f4]">{batteryLevel !== null ? `${batteryLevel}%` : 'Unavailable'}</span>
                </div>
                <div className="px-3 py-0.5 text-[#a6adc8] text-[10px]">
                  {batteryLevel !== null ? `Source: ${isCharging ? 'AC adapter' : 'battery'}` : "Browser doesn't expose battery status"}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Power */}
        <div ref={powerRef} className="relative flex items-center">
          <button
            type="button"
            title="Power menu"
            onClick={() => setShowPower(!showPower)}
            className={`${modulePill} cursor-pointer ${showPower ? 'text-[#f38ba8] bg-[#f38ba8]/15' : 'text-[#f38ba8] hover:bg-[#f38ba8]/10'}`}
          >
            <FiPower className="text-[12px]" />
          </button>
          <AnimatePresence>
            {showPower && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.14 }}
                className="absolute top-full mt-2 right-0 w-40 backdrop-blur-3xl bg-[#181825]/95 rounded-xl border border-white/10 shadow-2xl z-[9001] py-1.5 font-mono text-[11px]"
              >
                <div className="text-[9px] text-[#6c7086] px-3 pb-1 mb-1 border-b border-white/10 tracking-wider uppercase">wlogout</div>
                <div className="px-1.5 flex flex-col gap-0.5">
                  <button
                    onClick={() => window.location.reload()}
                    className="flex items-center gap-2 text-left px-2.5 py-1.5 rounded-md text-[#a6adc8] hover:bg-[#a6e3a1]/15 hover:text-[#a6e3a1] transition-all"
                  >
                    <FiRefreshCw className="text-[11px]" /> reboot
                  </button>
                  <button
                    onClick={() => window.location.reload()}
                    className="flex items-center gap-2 text-left px-2.5 py-1.5 rounded-md text-[#a6adc8] hover:bg-[#f9e2af]/15 hover:text-[#f9e2af] transition-all"
                  >
                    <FiLock className="text-[11px]" /> lock
                  </button>
                  <button
                    onClick={() => window.location.reload()}
                    className="flex items-center gap-2 text-left px-2.5 py-1.5 rounded-md text-[#a6adc8] hover:bg-[#f38ba8]/15 hover:text-[#f38ba8] transition-all"
                  >
                    <FiPower className="text-[11px]" /> shutdown
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
