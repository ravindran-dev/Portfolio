import { FiAward, FiStar, FiTrendingUp, FiCpu, FiCode } from "react-icons/fi";

const achievements = [
  {
    id: 1,
    title: "LeetCode Knight (Rating: 2085)",
    description: "Peak contest rating of 2085 (Knight badge holder) · CodeChef 1716 (3★) · Codeforces 1135 (Newbie).",
    icon: FiStar,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10"
  },
  {
    id: 2,
    title: "ICPC 2025 Preliminary Contest — Global Rank 2605",
    description: "Secured Global Rank 2605 in the ICPC 2025 Preliminary Contest.",
    icon: FiStar,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10"
  },
  {
    id: 3,
    title: "Ti Forge Hackathon Winner",
    description: "Won Rs. 50,000 cash prize for Machine Guard, an edge IoT anomaly monitoring platform.",
    icon: FiAward,
    color: "text-blue-400",
    bg: "bg-blue-500/10"
  },
  {
    id: 4,
    title: "AI for Sustainability Hackathon Winner",
    description: "Won $125 + Amazon vouchers worth 300 AED at the AI for Sustainability Hackathon.",
    icon: FiTrendingUp,
    color: "text-green-400",
    bg: "bg-green-500/10"
  },
  {
    id: 5,
    title: "ServiceNow Bootcamp Hackathon — 1st Place",
    description: "1st place among 20 finalist teams; awarded ServiceNow goodies.",
    icon: FiAward,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10"
  },
  {
    id: 6,
    title: "TGF 2.0 TechSprint Hackathon Finalist",
    description: "Top 10 finalist among 300 teams.",
    icon: FiCpu,
    color: "text-purple-400",
    bg: "bg-purple-500/10"
  },
  {
    id: 7,
    title: "Open Source: AWS s2n-tls & SWOC",
    description: "Merged patches in AWS s2n-tls (C, TLS 1.3 implementation); Social Winter of Code (SWOC) participant.",
    icon: FiCode,
    color: "text-sky-400",
    bg: "bg-sky-500/10"
  },
  {
    id: 8,
    title: "Cisco Networking Academy (90–100%)",
    description: "Python Fundamentals, Cybersecurity, Modern AI, Data Science, CCNA.",
    icon: FiCode,
    color: "text-orange-400",
    bg: "bg-orange-500/10"
  },
  {
    id: 9,
    title: "NPTEL (IIT Kharagpur) — Introduction to IoT",
    description: "Elite, 75% (Jul–Oct 2025, 12-week course).",
    icon: FiCpu,
    color: "text-amber-400",
    bg: "bg-amber-500/10"
  },
  {
    id: 10,
    title: "NPTEL (IIT Roorkee) — Data Analytics with Python",
    description: "Elite, 70% (Jan–Apr 2026, 12-week course).",
    icon: FiTrendingUp,
    color: "text-indigo-400",
    bg: "bg-indigo-500/10"
  },
  {
    id: 11,
    title: "MongoDB Certifications (5x)",
    description: "RAG with MongoDB, AI Data Strategy with MongoDB, Vector Search Fundamentals, AI Agents with MongoDB, MongoDB Basics for Students.",
    icon: FiCode,
    color: "text-rose-400",
    bg: "bg-rose-500/10"
  }
];

export default function Achievements() {
  return (
    <div className="font-sans p-2 sm:p-6 text-white">
      <h2 className="text-2xl font-extrabold font-display mb-6 text-white tracking-wide border-b border-white/10 pb-3 flex items-center gap-2">
        <FiAward className="text-cyan-400" /> Key Achievements
      </h2>
      <div className="grid gap-4">
        {achievements.map((item) => (
          <div 
            key={item.id} 
            className="flex gap-4 items-start p-4 rounded-xl border border-white/5 bg-[#18181b]/50 backdrop-blur-md hover:border-cyan-500/30 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all duration-300 group"
          >
            <div className={`p-3 rounded-lg ${item.bg} group-hover:scale-110 transition-transform duration-300`}>
              <item.icon className={`text-xl ${item.color}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">{item.title}</h3>
              <p className="text-[12px] text-white/70 leading-relaxed font-light">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
