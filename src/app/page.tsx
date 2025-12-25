"use client";
import { useState, useEffect } from "react";
import { ArrowRight, Layers, Workflow, Cpu, Zap, Share2, Terminal as TerminalIcon, ShieldCheck, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BetaModal from "@/components/BetaModal";

const HoverData = ({ type }: { type: string }) => {
  const codeSnippets: Record<string, string[]> = {
    content: ["{", '  "status": "ready",', '  "schema": "neural_v2",', '  "tokens": 1024', "}"],
    workflow: ["ID: LYS-99", "AUTH: GRANTED", "STATE: ACTIVE"],
    ops: ["LATENCY: 12ms", "UPTIME: 99.99%", "NODES: 1402"]
  };
  return (
    <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="absolute right-6 top-6 font-mono text-[10px] text-indigo-400/40 pointer-events-none hidden lg:block">
      {codeSnippets[type]?.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
    </motion.div>
  );
};

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [chatMessage, setChatMessage] = useState("");

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    setIsModalOpen(true);
    setChatMessage("");
  };

  return (
    <div className="bg-[#030303] text-white min-h-screen selection:bg-indigo-500/30 font-sans overflow-x-hidden">
      <BetaModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* HERO SECTION */}
      <section className="relative pt-32 md:pt-48 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[600px] bg-indigo-500/5 blur-[160px] rounded-full pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-8">
            <div className="w-1 h-1 rounded-full bg-indigo-500 animate-ping" /> Infrastructure v2.0
          </motion.div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-tight">
            Neural Infrastructure for <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">Modern Software Teams</span>
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto px-10 py-4 bg-white text-black rounded-full font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all">
              Initialize Deployment <ArrowRight className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-10 py-4 bg-transparent border border-white/10 rounded-full font-bold hover:bg-white/5 transition-all">View Pricing</button>
          </div>
        </div>
      </section>

      {/* BENTO GRID */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-32">
        <div className="grid md:grid-cols-12 gap-6">
          <div onMouseEnter={() => setHoveredCard("content")} onMouseLeave={() => setHoveredCard(null)} className="md:col-span-8 relative group overflow-hidden rounded-[2.5rem] bg-white/[0.02] border border-white/5 p-10 min-h-[400px] flex flex-col justify-end transition-all hover:border-indigo-500/30">
            <AnimatePresence>{hoveredCard === "content" && <HoverData type="content" />}</AnimatePresence>
            <Layers className="w-12 h-12 text-indigo-500 mb-6" />
            <h3 className="text-3xl font-bold mb-4">Structured Content Generation</h3>
            <p className="text-slate-500 max-w-md italic leading-relaxed">Proprietary engines designed to produce clean, schema-ready data for global consumption.</p>
          </div>
          <div onMouseEnter={() => setHoveredCard("workflow")} onMouseLeave={() => setHoveredCard(null)} className="md:col-span-4 relative rounded-[2.5rem] bg-[#080808] border border-white/5 p-10 flex flex-col justify-center items-center text-center transition-all hover:border-indigo-500/30">
            <AnimatePresence>{hoveredCard === "workflow" && <HoverData type="workflow" />}</AnimatePresence>
            <Workflow className="w-12 h-12 text-indigo-500 mb-6" />
            <h3 className="text-xl font-bold mb-2">Publishing Workflows</h3>
            <p className="text-slate-500 text-sm italic">Automated routing & user-controlled approvals.</p>
          </div>
        </div>
      </section>

      {/* SUPPORT CHAT */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="absolute bottom-20 right-0 w-80 h-96 bg-[#0D0D0D] border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
              <div className="p-4 bg-indigo-600 font-bold text-[10px] uppercase tracking-widest flex justify-between items-center text-white">
                <span>Support Ingress</span>
                <button onClick={() => setIsChatOpen(false)} className="text-lg">&times;</button>
              </div>
              <div className="flex-1 p-4 font-mono text-[10px] text-indigo-400 space-y-4 overflow-y-auto">
                <div>&gt; [SYSTEM]: Secure channel open.</div>
                <div>&gt; [ADMIN]: How can we assist with your deployment?</div>
              </div>
              <form onSubmit={handleChatSubmit} className="p-4 border-t border-white/5">
                <input value={chatMessage} onChange={(e) => setChatMessage(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-[10px] outline-none focus:border-indigo-500 text-white font-mono" placeholder="QUERY_SYSTEM..." />
              </form>
            </motion.div>
          )}
        </AnimatePresence>
        <button onClick={() => setIsChatOpen(!isChatOpen)} className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
          <MessageCircle className="w-8 h-8 text-white" />
        </button>
      </div>
    </div>
  );
}
