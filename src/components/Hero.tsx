"use client";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-64 pb-32 px-6 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 text-[10px] font-bold tracking-[0.3em] uppercase text-indigo-500 mb-8 font-mono"
        >
          <span className="w-12 h-[1px] bg-indigo-500" /> STATUS: READY_FOR_DEPLOYMENT
        </motion.div>

        <h1 className="text-6xl md:text-[9rem] font-bold tracking-tighter leading-[0.85] mb-12 uppercase italic">
          Neural <br />
          <span className="not-italic text-indigo-600">Infrastructure</span>
        </h1>

        <div className="grid md:grid-cols-2 gap-12 items-end">
          <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-md">
            Deploy modular software tools and content architecture on a globally distributed mesh. Built for the next era of high-velocity teams.
          </p>
          
          <div className="flex flex-col gap-4">
            <button className="group relative px-10 py-6 bg-white text-black font-bold uppercase tracking-widest text-xs flex items-center justify-between hover:bg-indigo-500 hover:text-white transition-all">
              Initialize Protocol <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="px-10 py-6 border border-white/10 text-white font-bold uppercase tracking-widest text-xs flex items-center justify-between hover:bg-white/5 transition-all">
              View Whitepaper <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
