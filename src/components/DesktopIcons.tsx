"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useDesktopStore } from "@/store/useDesktopStore";
import { FolderIcon, FileCard } from "./FileIcons";
import { FiFileText, FiUser } from "react-icons/fi";

interface DesktopIconItem {
  id: string;
  label: string;
  isFolder: boolean;
  ext?: string;
  badge?: string;
  glyph?: React.ReactNode;
}

const desktopIcons: DesktopIconItem[] = [
  { id: "projects-folder", label: "projects", isFolder: true },
  { id: "resume", label: "resume.pdf", isFolder: false, ext: "PDF", badge: "#f38ba8", glyph: <FiFileText /> },
  { id: "about", label: "about.md", isFolder: false, ext: "MD", badge: "#89b4fa", glyph: <FiUser /> },
];

export default function DesktopIcons() {
  const { openWindow } = useDesktopStore();
  const [hovered, setHovered] = useState<string | null>(null);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({
    "projects-folder": { x: 0, y: 0 },
    "resume": { x: 0, y: 0 },
    "about": { x: 0, y: 0 }
  });

  const handleDoubleClick = (id: string) => {
    if (id === "projects-folder") {
      openWindow("explorer", "Files");
      setTimeout(() => window.dispatchEvent(new CustomEvent('open-finder-file', { detail: { id: 'projects-folder', type: 'folder' } })), 100);
    } else if (id === "resume") {
      openWindow("resume", "Resume");
    } else if (id === "about") {
      openWindow("explorer", "Files");
      setTimeout(() => window.dispatchEvent(new CustomEvent('open-finder-file', { detail: { id: 'about', type: 'file' } })), 100);
    }
  };

  const snapToGrid = (event: any, info: any, id: string) => {
    const gridX = 104;
    const gridY = 104;
    const snappedX = Math.round(info.offset.x / gridX) * gridX;
    const snappedY = Math.round(info.offset.y / gridY) * gridY;
    setPositions(prev => ({
      ...prev,
      [id]: { x: snappedX, y: snappedY }
    }));
  };

  return (
    <div className="absolute inset-y-0 left-0 pt-20 pb-24 pl-6 pr-4 flex flex-col gap-6 items-start justify-start pointer-events-none z-20">
      {desktopIcons.map((icon, i) => (
        <motion.div
          key={icon.id}
          drag
          dragMomentum={false}
          dragElastic={0.05}
          onDragEnd={(e, info) => snapToGrid(e, info, icon.id)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, ...(positions[icon.id] || { x: 0, y: 0 }) }}
          transition={{ delay: 0.3 + i * 0.1 }}
          onMouseEnter={() => setHovered(icon.id)}
          onMouseLeave={() => setHovered(null)}
          onDoubleClick={() => handleDoubleClick(icon.id)}
          className="flex flex-col items-center gap-1.5 cursor-pointer group w-24 p-2 rounded-xl hover:bg-[#1793d1]/10 border border-transparent hover:border-[#1793d1]/25 transition-all pointer-events-auto"
        >
          <div className="drop-shadow-lg group-hover:scale-105 transition-transform">
            {icon.isFolder ? (
              <FolderIcon size={52} open={hovered === icon.id} />
            ) : (
              <div className="group">
                <FileCard ext={icon.ext!} badge={icon.badge!} icon={icon.glyph} size={44} />
              </div>
            )}
          </div>
          <span className="text-[11px] font-mono text-[#cdd6f4] font-medium text-center drop-shadow-md px-2 py-0.5 rounded group-hover:bg-[#1793d1] group-hover:text-[#11111b] transition-colors select-none">
            {icon.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
