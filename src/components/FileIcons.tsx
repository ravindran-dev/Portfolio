"use client";

/*
 * Papirus-inspired Catppuccin file/folder icons.
 * FolderIcon animates open on hover (back panel + tilting front panel),
 * matching the "everything visible and clear" folder-opening idea.
 */

export function FolderIcon({
  size = 64,
  open = false,
  accent = "#89b4fa",
  accentDark = "#5f87d7",
}: {
  size?: number;
  open?: boolean;
  accent?: string;
  accentDark?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] transition-transform duration-300"
    >
      {/* Back panel */}
      <path
        d="M6 14c0-2.2 1.8-4 4-4h13.2c1.2 0 2.3.5 3.1 1.4l3.4 3.8c.8.9 1.9 1.4 3.1 1.4H54c2.2 0 4 1.8 4 4v29c0 2.2-1.8 4-4 4H10c-2.2 0-4-1.8-4-4V14Z"
        fill={accentDark}
      />
      {/* Paper peeking out when open */}
      <rect
        x="12"
        y={open ? 14 : 20}
        width="40"
        height="26"
        rx="2"
        fill="#f5e0dc"
        className="transition-all duration-300"
        opacity={open ? 1 : 0}
      />
      {/* Front panel — tilts open on hover */}
      <path
        d="M6 24c0-2.2 1.8-4 4-4h44c2.2 0 4 1.8 4 4v25c0 2.2-1.8 4-4 4H10c-2.2 0-4-1.8-4-4V24Z"
        fill={accent}
        style={{
          transformOrigin: "32px 53px",
          transform: open ? "perspective(120px) rotateX(-14deg)" : "none",
          transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      />
      {/* Subtle top highlight on front panel */}
      <path
        d="M6 24c0-2.2 1.8-4 4-4h44c2.2 0 4 1.8 4 4v2H6v-2Z"
        fill="rgba(255,255,255,0.18)"
        style={{
          transformOrigin: "32px 53px",
          transform: open ? "perspective(120px) rotateX(-14deg)" : "none",
          transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
        }}
      />
    </svg>
  );
}

/* Flat Linux "mimetype" file card with extension badge */
export function FileCard({
  ext,
  badge,
  icon,
  size = 60,
}: {
  ext: string;
  badge: string; // hex color for the extension strip
  icon: React.ReactNode;
  size?: number;
}) {
  return (
    <div
      style={{ width: size, height: size * 1.15 }}
      className="relative rounded-lg bg-[#313244] border border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center overflow-hidden group-hover:border-white/25 transition-colors"
    >
      {/* Dog-ear corner */}
      <div
        className="absolute top-0 right-0 w-3.5 h-3.5"
        style={{
          background: "linear-gradient(225deg, #11111b 50%, #45475a 50%)",
        }}
      />
      <div className="text-[1.6em] mb-1" style={{ color: badge }}>
        {icon}
      </div>
      <div
        className="absolute bottom-0 w-full py-[3px] text-center text-[8px] font-bold font-mono tracking-widest text-[#11111b]"
        style={{ background: badge }}
      >
        {ext}
      </div>
    </div>
  );
}
