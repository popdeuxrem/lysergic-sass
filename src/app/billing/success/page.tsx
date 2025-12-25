"use client";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BillingSuccess() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#030303] text-white px-6 font-sans">
      <div className="max-w-lg text-center">
        <motion.div 
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          className="w-20 h-20 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_40px_rgba(99,102,241,0.2)]"
        >
          <CheckCircle2 className="w-10 h-10 text-indigo-500" />
        </motion.div>
        <h1 className="text-4xl font-bold tracking-tighter mb-4 uppercase italic">Payment <span className="text-indigo-500 not-italic">Verified.</span></h1>
        <p className="text-slate-400 mb-10 leading-relaxed font-mono text-sm">
          Node provisioning complete. Your subscription is now active on the global mesh.
        </p>
        <Link 
          href="/admin" 
          className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-slate-200 transition-all"
        >
          Return to Mission Control <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </main>
  );
}
