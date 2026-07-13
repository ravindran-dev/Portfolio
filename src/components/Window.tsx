"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useDragControls } from "framer-motion";
import { useDesktopStore, AppId } from "@/store/useDesktopStore";
import { FiX, FiMinus, FiSquare } from "react-icons/fi";

interface WindowProps {
  id: AppId;
  title?: string;
  children: React.ReactNode | ((startDrag: (event: React.PointerEvent) => void) => React.ReactNode);
  defaultWidth?: number;
  defaultHeight?: number;
  variant?: "default" | "macos-dark";
  hideHeader?: boolean;
}

export default function Window({
  id,
  title,
  children,
  defaultWidth = 800,
  defaultHeight = 600,
  variant = "default",
  hideHeader = false
}: WindowProps) {
  const windowState = useDesktopStore((state) => state.windows[id]);
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, focusedWindow } = useDesktopStore();
  const dragControls = useDragControls();
  const windowRef = useRef<HTMLDivElement>(null);

  const [initPos, setInitPos] = useState({ x: 100, y: 100 });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const x = (screenWidth - defaultWidth) / 2;
      const y = (screenHeight - defaultHeight - 40) / 2;

      // Cascading offset based on window id
      const windowOrder = ["explorer", "terminal", "resume", "contact"];
      const orderIndex = windowOrder.indexOf(id);
      const offset = orderIndex >= 0 ? orderIndex * 28 : 0;

      setInitPos({
        x: Math.max(20, x + offset),
        y: Math.max(60, y + offset)
      });
    }
  }, [defaultWidth, defaultHeight, id]);

  if (!windowState || !windowState.isOpen) return null;

  const isFocused = focusedWindow === id;

  const startDrag = (event: React.PointerEvent) => {
    dragControls.start(event);
  };

  const isMacosDark = variant === "macos-dark";

  return (
    <motion.div
      ref={windowRef}
      drag={!windowState.isMaximized}
      dragControls={dragControls}
      dragConstraints={{
        top: typeof window !== "undefined" ? -initPos.y - 20 : -100,
        bottom: typeof window !== "undefined" ? window.innerHeight - initPos.y - 60 : 500,
        left: typeof window !== "undefined" ? -initPos.x - defaultWidth + 100 : -500,
        right: typeof window !== "undefined" ? window.innerWidth - initPos.x - 100 : 500
      }}
      dragElastic={0}
      dragListener={false}
      dragMomentum={false}
      initial={{ scale: 0.92, opacity: 0 }}
      animate={
        windowState.isMaximized
          ? { width: "100vw", height: "calc(100vh - 40px)", top: 40, left: 0, x: 0, y: 0, scale: 1, opacity: 1 }
          : windowState.isMinimized
          ? { scale: 0, opacity: 0, y: 200 }
          : { scale: 1, opacity: 1 }
      }
      exit={{ scale: 0.92, opacity: 0, filter: "blur(10px)" }}
      transition={{ type: "spring", damping: 26, stiffness: 220 }}
      onPointerDown={() => focusWindow(id)}
      style={{
        zIndex: windowState.zIndex,
        width: windowState.isMaximized ? undefined : defaultWidth,
        height: windowState.isMaximized ? undefined : defaultHeight,
        left: windowState.isMaximized ? undefined : initPos.x,
        top: windowState.isMaximized ? undefined : initPos.y,
        ...(isMacosDark ? {
          background: "rgba(22, 22, 26, 0.72)",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          boxShadow: isFocused ? "0 30px 80px rgba(0,0,0,0.5)" : "0 20px 40px rgba(0,0,0,0.4)",
          borderRadius: "14px"
        } : {
          background: "rgba(24, 24, 37, 0.82)",
          backdropFilter: "blur(32px) saturate(150%)",
          WebkitBackdropFilter: "blur(32px) saturate(150%)",
          boxShadow: isFocused ? "0 30px 80px rgba(0,0,0,0.55)" : "0 20px 40px rgba(0,0,0,0.4)",
          borderRadius: "12px"
        })
      }}
      className={`absolute flex flex-col overflow-hidden max-w-[100vw] max-h-[calc(100vh-40px)] pointer-events-auto ${
        !windowState.isMaximized && "resize"
      }`}
    >
      {/* Hyprland border: animated gradient ring when focused, dim ring when idle */}
      <div className={isFocused ? "hypr-ring z-[60]" : "hypr-ring-idle z-[60]"} />

      {/* Title Bar (Hyprland/GTK style — buttons on the right) */}
      {!hideHeader && (
        <div
          onPointerDown={startDrag}
          className={`h-9 flex items-center justify-between px-3 select-none touch-none ${
            isFocused ? "bg-[#1e1e2e]/90" : "bg-[#181825]/80"
          } border-b border-white/5 cursor-grab active:cursor-grabbing w-full shrink-0`}
        >
          {/* Left: app dot + title path */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
              isFocused ? "bg-[#1793d1] shadow-[0_0_8px_rgba(23,147,209,0.8)]" : "bg-[#45475a]"
            }`} />
            <span className={`font-mono text-[12px] tracking-wide truncate transition-colors ${
              isFocused ? "text-[#cdd6f4]" : "text-[#6c7086]"
            }`}>
              {title || windowState.title}
            </span>
          </div>

          {/* Right: window controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              title="Minimize"
              onPointerDown={(e) => { e.stopPropagation(); }}
              onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
              className="w-6 h-6 rounded-md flex items-center justify-center text-[#a6adc8] hover:bg-[#f9e2af]/20 hover:text-[#f9e2af] active:scale-90 transition-all"
            >
              <FiMinus className="text-[13px]" />
            </button>
            <button
              type="button"
              title="Maximize"
              onPointerDown={(e) => { e.stopPropagation(); }}
              onClick={(e) => { e.stopPropagation(); maximizeWindow(id); }}
              className="w-6 h-6 rounded-md flex items-center justify-center text-[#a6adc8] hover:bg-[#a6e3a1]/20 hover:text-[#a6e3a1] active:scale-90 transition-all"
            >
              <FiSquare className="text-[11px]" />
            </button>
            <button
              type="button"
              title="Close"
              onPointerDown={(e) => { e.stopPropagation(); }}
              onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
              className="w-6 h-6 rounded-md flex items-center justify-center text-[#a6adc8] hover:bg-[#f38ba8]/25 hover:text-[#f38ba8] active:scale-90 transition-all"
            >
              <FiX className="text-[14px]" />
            </button>
          </div>
        </div>
      )}

      {/* Window Content */}
      <div className={`flex-1 flex flex-col relative w-full h-full min-h-0 ${!isMacosDark && "overflow-hidden"}`}>
        {typeof children === "function" ? children(startDrag) : children}
      </div>
    </motion.div>
  );
}
