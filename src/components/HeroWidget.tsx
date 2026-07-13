"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useDesktopStore } from "@/store/useDesktopStore";
import { SiArchlinux } from "react-icons/si";

const roles = ["AI/ML Engineer", "Edge Inference Hacker", "Systems Programmer", "Open Source Contributor"];

function Typewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1600);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, deleting ? 35 : 70);
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIndex]);

  return (
    <span className="text-[#89dceb]">
      {text}
      <span className="inline-block w-[9px] h-[18px] bg-[#89dceb] ml-0.5 align-middle animate-blink-caret" />
    </span>
  );
}

const fetchLines = [
  { label: "os", value: "Arch Linux x86_64", color: "#89b4fa" },
  { label: "wm", value: "Hyprland (wayland)", color: "#cba6f7" },
  { label: "shell", value: "zsh 5.9 + starship", color: "#a6e3a1" },
  { label: "editor", value: "neovim (btw)", color: "#f9e2af" },
  { label: "status", value: "open to work", color: "#94e2d5" },
];

export default function HeroWidget() {
  const { openWindow, activeWorkspace } = useDesktopStore();

  // Only show on the first workspace to act as the main "Home"
  if (activeWorkspace !== 1) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] max-w-[92vw] rounded-2xl pointer-events-auto overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(24,24,37,0.88) 0%, rgba(17,17,27,0.92) 100%)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        boxShadow: "0 25px 60px -12px rgba(0,0,0,0.7)"
      }}
    >
      {/* Animated Hyprland ring */}
      <div className="hypr-ring opacity-70" />

      {/* Fake terminal title bar */}
      <div className="h-9 flex items-center justify-between px-4 bg-[#11111b]/70 border-b border-white/5 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-[#6c7086]">
          <SiArchlinux className="text-[#1793d1] text-[13px]" />
          <span>ravindran@arch: ~/portfolio</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#f9e2af]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#a6e3a1]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#f38ba8]/80" />
        </div>
      </div>

      <div className="p-8 flex gap-8 items-center">
        {/* Left: Arch logo + avatar */}
        <motion.div
          className="hidden sm:flex flex-col items-center gap-4 shrink-0 animate-float-slow"
        >
          <div className="relative">
            <img
              src="/assets/logo.png"
              alt="Logo"
              className="w-24 h-24 object-contain drop-shadow-[0_0_18px_rgba(23,147,209,0.5)]"
            />
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-xl bg-[#11111b] border border-[#1793d1]/50 flex items-center justify-center shadow-[0_0_12px_rgba(23,147,209,0.4)]">
              <SiArchlinux className="text-[#1793d1] text-lg" />
            </div>
          </div>
        </motion.div>

        {/* Right: fastfetch-style info */}
        <div className="flex-1 min-w-0 font-mono">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
          >
            <span className="text-[#1793d1] font-bold text-lg">ravindran</span>
            <span className="text-[#6c7086] text-lg">@</span>
            <span className="text-[#cba6f7] font-bold text-lg">arch</span>
          </motion.div>
          <div className="text-[#45475a] text-xs mb-3">─────────────────────────────</div>

          <h1 className="text-[#cdd6f4] text-2xl font-bold font-sans mb-1 tracking-tight">
            Hello, I'm Ravindran!
          </h1>
          <div className="text-sm h-5 mb-4"><Typewriter /></div>

          <div className="flex flex-col gap-1 mb-5">
            {fetchLines.map((line, i) => (
              <motion.div
                key={line.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="flex gap-2 text-[12.5px]"
              >
                <span className="font-bold w-14 text-right" style={{ color: line.color }}>{line.label}</span>
                <span className="text-[#6c7086]">·</span>
                <span className="text-[#a6adc8]">{line.value}</span>
              </motion.div>
            ))}
          </div>

          <p className="text-[#a6adc8] font-sans text-[13px] leading-relaxed mb-5 max-w-md">
            Building intelligent systems at the edge — from sub-1-GFLOP drone object
            detection to full-stack AI platforms.
          </p>

          <div className="flex items-center gap-3 flex-wrap">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                openWindow("explorer", "Files");
                setTimeout(() => window.dispatchEvent(new CustomEvent('open-finder-file', { detail: { id: 'projects-folder', type: 'folder' } })), 100);
              }}
              className="px-5 py-2 bg-[#1793d1] text-[#11111b] font-bold text-[12px] font-mono tracking-wider rounded-lg hover:bg-[#2aa3e0] transition-colors shadow-[0_0_18px_rgba(23,147,209,0.45)]"
            >
              $ ls ~/projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openWindow("contact", "Contact")}
              className="px-5 py-2 bg-transparent border border-[#45475a] text-[#cdd6f4] font-bold text-[12px] font-mono tracking-wider rounded-lg hover:border-[#1793d1] hover:text-[#89dceb] hover:shadow-[0_0_14px_rgba(23,147,209,0.25)] transition-all"
            >
              ./contact.sh
            </motion.button>
          </div>
        </div>
      </div>

      {/* Keybind hint footer */}
      <div className="h-8 flex items-center justify-center gap-5 bg-[#11111b]/60 border-t border-white/5 font-mono text-[10px] text-[#6c7086]">
        <span><kbd className="text-[#89b4fa]">ctrl+space</kbd> launcher</span>
        <span className="text-[#313244]">|</span>
        <span><kbd className="text-[#cba6f7]">1-5</kbd> workspaces</span>
        <span className="text-[#313244]">|</span>
        <span><kbd className="text-[#a6e3a1]">double-click</kbd> to open files</span>
      </div>
    </motion.div>
  );
}
