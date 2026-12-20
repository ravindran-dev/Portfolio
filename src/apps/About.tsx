"use client";

import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FiMapPin, FiUser, FiCompass, FiTarget, FiBook, FiBriefcase,
  FiDownload, FiGithub, FiLinkedin, FiAward, FiCpu, FiZap, FiCloud, FiCode,
} from "react-icons/fi";
import { TbDrone } from "react-icons/tb";

const focusAreas = ["Edge AI", "Computer Vision", "LLM Systems (RAG/Agents)", "Linux", "Rust", "AOSP"];

const experience = [
  { role: "Object Detection in Drones", org: "CIT Drone Technology Team (NIDAR)", period: "Oct 2025 – Dec 2025" },
  { role: "Full-Stack Development (AI/ML Virtual Intern)", org: "AICTE & EduSkills", period: "Apr 2025 – Jun 2025" },
  { role: "Open Source Contributor", org: "AWS s2n-tls", period: "C · TLS 1.3" },
];

const highlights = [
  { icon: FiAward, label: "3× Hackathon Winner", bg: "bg-arch/10", fg: "text-arch", ring: "hover:border-arch/40" },
  { icon: FiCpu, label: "AI/ML Engineer", bg: "bg-ctp-mauve/10", fg: "text-ctp-mauve", ring: "hover:border-ctp-mauve/40" },
  { icon: FiZap, label: "Full Stack Developer", bg: "bg-ctp-yellow/10", fg: "text-ctp-yellow", ring: "hover:border-ctp-yellow/40" },
  { icon: TbDrone, label: "Drone AI Developer", bg: "bg-ctp-teal/10", fg: "text-ctp-teal", ring: "hover:border-ctp-teal/40" },
  { icon: FiCloud, label: "AWS Contributor", bg: "bg-ctp-sky/10", fg: "text-ctp-sky", ring: "hover:border-ctp-sky/40" },
  { icon: FiCode, label: "Open Source Contributor", bg: "bg-ctp-green/10", fg: "text-ctp-green", ring: "hover:border-ctp-green/40" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 26 } },
};

function InfoCard({
  icon: Icon, label, accent = false, children,
}: { icon: IconType; label: string; accent?: boolean; children: React.ReactNode }) {
  return (
    <motion.div
      variants={fadeUp}
      className={`p-5 rounded-xl border space-y-3 ${
        accent ? "bg-surface-container-high border-arch/25" : "bg-surface-container border-white/10"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <Icon className="text-arch shrink-0" />
        <h3 className="font-mono text-[11px] font-bold text-white uppercase tracking-widest">{label}</h3>
      </div>
      {children}
    </motion.div>
  );
}

function ActionBtn({ href, download, icon: Icon, label }: { href: string; download?: boolean; icon: IconType; label: string }) {
  return (
    <a
      href={href}
      download={download}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noreferrer"}
      title={label}
      aria-label={label}
      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-arch hover:border-arch/40 hover:bg-arch/10 hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
    >
      <Icon className="text-[15px]" />
    </a>
  );
}

export default function About() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="@container font-sans p-2 sm:p-6 max-w-none">
      <motion.span
        variants={fadeUp}
        className="block font-mono text-[11px] font-bold tracking-[0.25em] text-white/40 uppercase mb-6"
      >
        {"// About Me"}
      </motion.span>

      <div className="grid grid-cols-1 @2xl:grid-cols-[1fr_260px] @4xl:grid-cols-[1fr_340px] gap-6 @2xl:gap-6 @4xl:gap-10 items-start">
        {/* Profile card — right on desktop, first on mobile */}
        <motion.div
          variants={fadeUp}
          className="order-1 @2xl:order-2 w-full max-w-[320px] mx-auto @2xl:w-[260px] @2xl:max-w-none @2xl:mx-0 @2xl:sticky @2xl:top-2 @4xl:w-[340px]"
        >
          <div className="relative rounded-[24px] bg-surface-container-high/50 backdrop-blur-2xl border border-arch/15 shadow-2xl p-5 flex flex-col items-center">
            <div className="relative w-full h-[280px] sm:h-[320px] flex items-center justify-center">
              <img
                src="/assets/photo.png"
                alt="Ravindran S"
                className="h-full w-auto object-contain rounded-2xl drop-shadow-[0_20px_35px_rgba(0,0,0,0.5)]"
              />
              <div className="absolute bottom-0 left-0 bg-black/50 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-ctp-green/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-ctp-green animate-pulse" />
                <span className="text-[10px] font-mono font-bold text-ctp-green tracking-widest uppercase">Available</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/10 w-full justify-center">
              <ActionBtn href="/assets/Resume%20(2).pdf" download icon={FiDownload} label="Download Resume" />
              <ActionBtn href="https://github.com/ravindran-dev" icon={FiGithub} label="GitHub" />
              <ActionBtn href="https://www.linkedin.com/in/ravindran-s-982702327" icon={FiLinkedin} label="LinkedIn" />
            </div>
          </div>
        </motion.div>

        {/* Content column */}
        <div className="@container/content order-2 @2xl:order-1 flex flex-col gap-5 min-w-0">
          <motion.div variants={fadeUp}>
            <h1 className="text-4xl sm:text-5xl font-black font-display tracking-tighter text-white drop-shadow-sm mb-3">
              Ravindran S
            </h1>
            <div className="flex flex-wrap items-center gap-3 mb-2.5">
              <span className="font-mono text-[11px] tracking-[0.15em] uppercase font-bold text-arch bg-arch/10 px-3 py-1.5 rounded-lg border border-arch/25">
                AI/ML Engineer
              </span>
              <span className="flex items-center gap-1 text-[12px] text-white/50">
                <FiMapPin className="text-[13px]" /> Chennai, India
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[12px] text-ctp-green">
              <span className="w-1.5 h-1.5 rounded-full bg-ctp-green animate-pulse" />
              Available for opportunities
            </div>
          </motion.div>

          <InfoCard icon={FiUser} label="About Me">
            <p className="text-[14px] text-white/70 leading-relaxed">
              Computer Science undergraduate (AI &amp; ML) specializing in edge AI, computer vision, and distributed systems.
            </p>
          </InfoCard>

          <InfoCard icon={FiCompass} label="Mission">
            <p className="text-[14px] text-white/70 leading-relaxed">
              Building scalable AI-powered systems that combine intelligent software with high-performance backend engineering.
            </p>
          </InfoCard>

          <InfoCard icon={FiTarget} label="Current Focus">
            <div className="flex flex-wrap gap-2">
              {focusAreas.map((f) => (
                <span
                  key={f}
                  className="text-[11px] font-mono font-medium text-white/70 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full hover:border-arch/40 hover:text-arch transition-colors"
                >
                  {f}
                </span>
              ))}
            </div>
          </InfoCard>

          <InfoCard icon={FiBook} label="Education" accent>
            <h4 className="text-white font-bold text-[15px]">B.E. Computer Science &amp; Engineering (AI &amp; ML)</h4>
            <div className="space-y-1.5 text-[13px] pt-1">
              <div className="flex justify-between gap-4">
                <span className="text-white/40">College</span>
                <span className="text-white/80 font-medium text-right">Chennai Institute of Technology</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-white/40">CGPA</span>
                <span className="text-arch font-bold">9.24 / 10</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-white/40">Expected Graduation</span>
                <span className="text-white/80 font-medium">2028</span>
              </div>
            </div>
          </InfoCard>

          <InfoCard icon={FiBriefcase} label="Experience">
            <ul className="space-y-3">
              {experience.map((item) => (
                <li key={item.role} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-arch shrink-0" />
                  <div>
                    <p className="text-white text-[13.5px] font-semibold leading-snug">
                      {item.role} <span className="text-white/40 font-normal">· {item.org}</span>
                    </p>
                    <p className="text-white/45 text-[11.5px] font-mono">{item.period}</p>
                  </div>
                </li>
              ))}
            </ul>
          </InfoCard>

          <motion.div variants={fadeUp} className="grid grid-cols-1 @sm/content:grid-cols-2 @lg/content:grid-cols-3 gap-3 pt-1">
            {highlights.map((h) => (
              <div
                key={h.label}
                className={`flex items-center gap-2.5 bg-surface-container p-3.5 rounded-xl border border-white/10 transition-colors ${h.ring}`}
              >
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-base shrink-0 ${h.bg} ${h.fg}`}>
                  <h.icon />
                </span>
                <span className="text-[12px] font-semibold text-white/80 leading-tight">{h.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
