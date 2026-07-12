"use client";

import { useState, useEffect } from "react";
import Window from "@/components/Window";
import { motion } from "framer-motion";

const logs = [
  "> Object Detection in Drones @ CIT Drone Technology Team",
  "> Competition: NIDAR | Oct 2025 - Dec 2025",
  "> Engineered a sub-1 GFLOP real-time object detection model",
  "> (NanoDet backbone, YOLO-style heads) achieving 96% mAP",
  "> and 30+ FPS on-device inference via TensorRT INT8 quantization",
  "> Evaluated FP32 vs. INT8 and backbone trade-offs to meet strict",
  "> compute constraints for autonomous drone payloads",
  "> Presented results at NIDAR 2025",
  "",
  "> Full-Stack Development @ AI/ML Virtual Internship (AICTE & EduSkills)",
  "> Apr 2025 - Jun 2025",
  "> Built and deployed a full-stack web application",
  "> (React frontend, Flask/Python backend) serving ML model",
  "> predictions via REST APIs",
  "> Supported 100+ concurrent user requests during testing",
  "",
  "> Open Source Contributor @ AWS s2n-tls",
  "> 2024 - Present",
  "> Contributed patches to AWS s2n-tls (C, TLS 1.3 implementation)",
  "> Addressed documentation gaps and correctness issues,",
  "> reviewed and merged by maintainers"
];

export default function Experience() {
  const [displayedLogs, setDisplayedLogs] = useState<string[]>([]);

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < logs.length) {
        setDisplayedLogs(prev => [...prev, logs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-mono text-sm sm:text-base text-white/80">
      <div className="mb-4 text-blue-400 font-bold">
        [System Log: Experience Records]
      </div>
      <div className="flex flex-col gap-1">
        {displayedLogs.map((log, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`${log?.startsWith(">") ? "" : "h-4"} ${log?.includes("@") ? "text-cyan-400 font-bold mt-2" : ""}`}
          >
            {log}
          </motion.div>
        ))}
        {displayedLogs.length < logs.length && (
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            className="w-2.5 h-4 bg-cyan-400 mt-1 shadow-[0_0_8px_rgba(34,211,238,0.5)]"
          />
        )}
      </div>
    </div>
  );
}
