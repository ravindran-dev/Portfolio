"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    name: "languages",
    skills: [
      { name: "Python", value: 95 },
      { name: "C_C++", value: 85 },
      { name: "Go", value: 88 },
      { name: "Rust", value: 82 },
      { name: "TypeScript", value: 92 },
      { name: "JavaScript", value: 90 },
      { name: "SQL", value: 80 },
      { name: "CUDA", value: 84 },
    ]
  },
  {
    name: "ml_ai",
    skills: [
      { name: "PyTorch", value: 94 },
      { name: "TensorFlow_Lite", value: 85 },
      { name: "TensorRT", value: 90 },
      { name: "TinyGrad", value: 82 },
      { name: "DeepStream_SDK", value: 80 },
      { name: "LangChain", value: 86 },
      { name: "SentenceTransformers", value: 83 },
    ]
  },
  {
    name: "systems_infra",
    skills: [
      { name: "Linux", value: 96 },
      { name: "Docker", value: 90 },
      { name: "Nginx", value: 82 },
      { name: "Redis", value: 84 },
      { name: "MQTT", value: 85 },
      { name: "WebSockets", value: 83 },
      { name: "Git", value: 92 },
    ]
  },
  {
    name: "web_fullstack",
    skills: [
      { name: "React.js", value: 90 },
      { name: "FastAPI", value: 87 },
      { name: "Streamlit", value: 85 },
      { name: "Firebase", value: 86 },
    ]
  },
  {
    name: "core_competencies",
    skills: [
      { name: "AOSP", value: 80 },
      { name: "ComputerVision", value: 95 },
      { name: "EdgeInference", value: 92 },
      { name: "LLM_Systems_RAG_Agents", value: 88 },
      { name: "DistributedSystems", value: 85 },
      { name: "GPU_Optimization", value: 88 },
      { name: "Multithreading", value: 84 },
    ]
  }
];

export default function Skills() {
  let globalIndex = 0;
  return (
    <div className="font-mono text-sm sm:text-base text-white/90 p-2 sm:p-6">
      <div><span className="text-blue-400">{"{"}</span></div>
      <div className="pl-4 sm:pl-6 flex flex-col gap-6 my-4">
        {skillGroups.map((group, groupIdx) => (
          <div key={group.name}>
            <div className="mb-2">
              <span className="text-cyan-400">"{group.name}"</span>
              <span className="text-blue-400 mr-2">:</span>
              <span className="text-blue-400">{"{"}</span>
            </div>
            <div className="pl-6 sm:pl-8 flex flex-col gap-3">
              {group.skills.map((skill, index) => {
                const delay = globalIndex * 0.06;
                globalIndex++;
                return (
                  <div key={skill.name} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center">
                      <span className="text-amber-300">"{skill.name}"</span>
                      <span className="text-blue-400 mr-4">:</span>
                      <span className="text-purple-400">{skill.value}</span>
                      <span className="text-blue-400 ml-1">{index < group.skills.length - 1 ? "," : ""}</span>
                    </div>
                    <div className="w-full sm:w-1/2 h-2 bg-white/10 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.value}%` }}
                        transition={{ duration: 1, delay: delay + 0.3, ease: "easeOut" }}
                        className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="pl-4 sm:pl-6">
              <span className="text-blue-400">{"}"}</span>
              <span className="text-blue-400">{groupIdx < skillGroups.length - 1 ? "," : ""}</span>
            </div>
          </div>
        ))}
      </div>
      <div><span className="text-blue-400">{"}"}</span></div>
    </div>
  );
}
