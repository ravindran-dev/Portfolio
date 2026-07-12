"use client";

import { motion } from "framer-motion";
import { useDesktopStore, AppId } from "@/store/useDesktopStore";
import { FaTableCellsLarge, FaFolder, FaTerminal, FaFilePdf, FaEnvelope } from "react-icons/fa6";
import { IconType } from "react-icons";

interface DockItem {
  id: AppId;
  label: string;
  icon: IconType;
  tileClass: string;
  iconClass: string;
}

// Colored app-icon tiles approximating the real macOS apps these windows stand in for
const dockItems: DockItem[] = [
  { id: "explorer", label: "Finder", icon: FaFolder, tileClass: "bg-gradient-to-b from-[#8fd3ff] to-[#0a84ff]", iconClass: "text-white" },
  { id: "terminal", label: "Terminal", icon: FaTerminal, tileClass: "bg-gradient-to-b from-[#3a3a3c] to-[#000000]", iconClass: "text-[#3ddc84]" },
  { id: "resume", label: "Resume", icon: FaFilePdf, tileClass: "bg-gradient-to-b from-white to-[#e5e5ea]", iconClass: "text-[#ff3b30]" },
  { id: "contact", label: "Contact", icon: FaEnvelope, tileClass: "bg-gradient-to-b from-[#6fc6ff] to-[#0a84ff]", iconClass: "text-white" },
];

export default function Dock() {
  const { openWindow, windows, focusedWindow, toggleLauncher } = useDesktopStore();

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.5 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 backdrop-blur-xl bg-white/5 border border-white/20 shadow-2xl px-4 py-2 rounded-2xl flex items-center gap-3 z-30"
    >
      {/* App Finder Button */}
      <button
        type="button"
        title="Launchpad"
        onClick={toggleLauncher}
        className="w-12 h-12 rounded-xl flex items-center justify-center hover:bg-white/10 transition-colors group relative"
      >
        <FaTableCellsLarge className="text-xl text-white group-hover:-translate-y-1 transition-transform" />
      </button>

      <div className="w-px h-8 bg-white/20 mx-2" />

      {dockItems.map((item) => {
        const isOpen = windows[item.id]?.isOpen;
        const isFocused = focusedWindow === item.id;

        return (
          <div key={item.id} className="relative group">
            <motion.button
              type="button"
              title={item.label}
              whileHover={{ scale: 1.25, y: -10 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => openWindow(item.id, item.label)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 ${item.tileClass} ${item.iconClass} ${
                isFocused ? "ring-2 ring-white/70 ring-offset-2 ring-offset-transparent" : ""
              }`}
            >
              <item.icon className="text-xl" />
            </motion.button>
            
            {/* Tooltip */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-surface-container-highest text-foreground text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-white/10 font-sans">
              {item.label}
            </div>

            {/* Active Indicator */}
            {isOpen && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary shadow-[0_0_5px_rgba(0,242,255,0.8)]" />
            )}
          </div>
        );
      })}
    </motion.div>
  );
}
