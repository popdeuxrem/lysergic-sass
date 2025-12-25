"use client";
import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

const lines = [
  { text: "> Initializing Neural Core...", color: "text-white" },
  { text: "> [OK] Handshake established.", color: "text-green-400" },
  { text: "> [OK] API Gateway listening on port 443.", color: "text-green-400" },
  { text: "> $ lysergic deploy --agent 'ContentEngine'", color: "text-indigo-400" },
  { text: "Processing... [||||||||||] 100%", color: "text-indigo-500" },
  { text: "> Deployment successful. Node LYS-01 Active.", color: "text-green-400 font-bold" },
];

export default function NeuralTerminal({ triggerCount = 0 }: { triggerCount?: number }) {
  const [visibleLines, setVisibleLines] = useState<number>(0);

  // Reset and play whenever triggerCount changes
  useEffect(() => {
    setVisibleLines(0);
    let current = 0;
    const interval = setInterval(() => {
      if (current < lines.length) {
        setVisibleLines(prev => prev + 1);
        current++;
      } else {
        clearInterval(interval);
      }
    }, 600);
    return () => clearInterval(interval);
  }, [triggerCount]);

  return (
    <div className="w-full max-w-2xl mx-auto mt-10 group">
      <div className="bg-[#0D0D0D] rounded-t-xl border-x border-t border-white/10 p-3 flex justify-between items-center">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
        </div>
        <div className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.2em]">
          lysergic-v2.core
        </div>
        <button 
          onClick={() => setVisibleLines(0)} 
          className="text-[9px] text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity uppercase font-bold"
        >
          Replay
        </button>
      </div>
      
      <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-b-xl p-6 font-mono text-xs sm:text-sm min-h-[260px] relative overflow-hidden">
        {/* Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
        
        <div className="relative z-10 space-y-2">
          {lines.slice(0, visibleLines).map((line, i) => (
            <motion.div 
              key={`${triggerCount}-${i}`} 
              initial={{ opacity: 0, x: -5 }} 
              animate={{ opacity: 1, x: 0 }}
              className={line.color}
            >
              {line.text}
            </motion.div>
          ))}
          {visibleLines < lines.length && (
            <motion.div 
              animate={{ opacity: [0, 1] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-2 h-4 bg-indigo-500 inline-block ml-1"
            />
          )}
        </div>
      </div>
    </div>
  );
}
