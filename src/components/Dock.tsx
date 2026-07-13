"use client";

import { motion } from "framer-motion";
import { useDesktopStore, AppId } from "@/store/useDesktopStore";
import { FaFolder, FaTerminal, FaFilePdf, FaEnvelope } from "react-icons/fa6";
import { SiArchlinux } from "react-icons/si";
import { IconType } from "react-icons";

interface DockItem {
  id: AppId;
  label: string;
  sublabel: string;
  icon: IconType;
  tileClass: string;
  iconClass: string;
}

// Linux app metaphors: Thunar (files), kitty (terminal), Zathura (pdf), Thunderbird (mail)
const dockItems: DockItem[] = [
  { id: "explorer", label: "Files", sublabel: "thunar", icon: FaFolder, tileClass: "bg-gradient-to-b from-[#89b4fa] to-[#1793d1]", iconClass: "text-[#11111b]" },
  { id: "terminal", label: "Terminal", sublabel: "kitty", icon: FaTerminal, tileClass: "bg-gradient-to-b from-[#313244] to-[#11111b] border border-white/10", iconClass: "text-[#a6e3a1]" },
  { id: "resume", label: "Resume", sublabel: "zathura", icon: FaFilePdf, tileClass: "bg-gradient-to-b from-[#f38ba8] to-[#d20f39]", iconClass: "text-[#11111b]" },
  { id: "contact", label: "Contact", sublabel: "thunderbird", icon: FaEnvelope, tileClass: "bg-gradient-to-b from-[#fab387] to-[#fe640b]", iconClass: "text-[#11111b]" },
];

export default function Dock() {
  const { openWindow, windows, focusedWindow, toggleLauncher } = useDesktopStore();

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.5 }}
      className="fixed bottom-3 left-1/2 -translate-x-1/2 backdrop-blur-2xl bg-[#11111b]/70 border border-white/10 shadow-[0_16px_48px_rgba(0,0,0,0.5)] px-3 py-2 rounded-2xl flex items-end gap-2 z-30"
    >
      {/* Arch launcher */}
      <div className="relative group">
        <motion.button
          type="button"
          title="App Launcher"
          onClick={toggleLauncher}
          whileHover={{ scale: 1.22, y: -8, rotate: 6 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 600, damping: 28, mass: 0.5 }}
          className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-b from-[#1e1e2e] to-[#11111b] border border-[#1793d1]/40 shadow-[0_0_16px_rgba(23,147,209,0.25)] text-[#1793d1] text-[24px]"
        >
          <SiArchlinux className="drop-shadow-[0_0_10px_rgba(23,147,209,0.8)]" />
        </motion.button>
        <div className="absolute -top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#181825] text-[#cdd6f4] text-[11px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10 font-mono shadow-xl">
          rofi <span className="text-[#6c7086]">· ctrl+space</span>
        </div>
      </div>

      <div className="w-px h-9 bg-white/10 mx-1 self-center" />

      {dockItems.map((item, i) => {
        const isOpen = windows[item.id]?.isOpen;
        const isFocused = focusedWindow === item.id;

        return (
          <div key={item.id} className="relative group flex flex-col items-center">
            <motion.button
              type="button"
              title={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                // Entrance delay scoped here so it never slows hover/tap gestures
                transition: { delay: 0.6 + i * 0.07, type: "spring", stiffness: 300, damping: 20 }
              }}
              whileHover={{ scale: 1.25, y: -10 }}
              whileTap={{ scale: 0.9, y: 0 }}
              transition={{ type: "spring", stiffness: 600, damping: 28, mass: 0.5 }}
              onClick={() => openWindow(item.id, item.label)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-shadow duration-300 ${item.tileClass} ${item.iconClass} ${
                isFocused ? "ring-2 ring-[#1793d1]/80 ring-offset-2 ring-offset-transparent shadow-[0_0_18px_rgba(23,147,209,0.4)]" : ""
              }`}
            >
              <item.icon className="text-xl" />
            </motion.button>

            {/* Tooltip */}
            <div className="absolute -top-11 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#181825] text-[#cdd6f4] text-[11px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10 font-mono shadow-xl">
            {item.label} <span className="text-[#6c7086]">· {item.sublabel}</span>
            </div>

            {/* Running indicator */}
            <div className="h-1.5 flex items-center justify-center absolute -bottom-1.5">
              {isOpen && (
                <motion.div
                  layoutId={`dock-dot-${item.id}`}
                  className={`rounded-full transition-all duration-300 ${
                    isFocused
                      ? "w-4 h-1 bg-[#1793d1] shadow-[0_0_6px_rgba(23,147,209,0.9)]"
                      : "w-1 h-1 bg-[#89b4fa]/80"
                  }`}
                />
              )}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}
