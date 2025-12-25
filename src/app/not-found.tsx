"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, Terminal, RefreshCw } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#030303] flex items-center justify-center px-6 relative overflow-hidden text-white">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 blur-[120px] rounded-full -z-10" />
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md w-full glass p-8 rounded-[2.5rem] border-red-500/20 text-center">
        <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 mx-auto mb-6">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold mb-2 tracking-tighter uppercase italic">Error <span className="text-red-500 not-italic">404</span></h1>
        <div className="font-mono text-[10px] text-slate-500 mb-8 uppercase tracking-widest">Exception: Route_Not_Found</div>
        <div className="bg-black/60 rounded-xl p-4 mb-8 text-left font-mono text-xs text-red-400 border border-red-500/10">
          <p>&gt; Requesting non-existent sector...</p>
          <p>&gt; [FAIL] Memory address invalid.</p>
          <p>&gt; Kernel panic prevented.</p>
        </div>
        <Link href="/" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-slate-200 transition-all">
          <RefreshCw className="w-4 h-4" /> System Reboot
        </Link>
      </motion.div>
    </div>
  );
}
