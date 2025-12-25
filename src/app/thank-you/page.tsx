"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft, Clock, ShieldCheck } from "lucide-react";

export default function ThankYou() {
  return (
    <div className="pt-32 pb-20 bg-[#030303] text-white px-6 min-h-screen flex flex-col items-center justify-center text-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full glass p-12 rounded-[3rem] border-white/5 shadow-2xl shadow-indigo-500/10"
      >
        <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-10 h-10 text-indigo-500" />
        </div>
        
        <h1 className="text-4xl font-bold tracking-tighter uppercase italic mb-4">
          Transmission <span className="text-indigo-500 not-italic">Received</span>
        </h1>
        <p className="text-slate-400 mb-10 leading-relaxed text-sm">
          Your project specifications have been ingested into our neural core. A system architect will review the payload and initiate contact within 24 standard cycles.
        </p>

        <div className="grid grid-cols-2 gap-4 mb-10 text-left">
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <Clock className="w-4 h-4 text-indigo-400 mb-2" />
            <div className="text-[10px] uppercase tracking-widest text-slate-500">Response Window</div>
            <div className="text-sm font-bold font-mono text-indigo-300">24H</div>
          </div>
          <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
            <ShieldCheck className="w-4 h-4 text-indigo-400 mb-2" />
            <div className="text-[10px] uppercase tracking-widest text-slate-500">Security</div>
            <div className="text-sm font-bold font-mono text-indigo-300">AES-256</div>
          </div>
        </div>

        <Link 
          href="/" 
          className="flex items-center justify-center gap-2 text-indigo-400 hover:text-white transition-all group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold uppercase tracking-widest">Return to Terminal</span>
        </Link>
      </motion.div>
    </div>
  );
}
