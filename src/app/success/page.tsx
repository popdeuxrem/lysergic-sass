"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Terminal, Globe, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#030303] text-white min-h-screen flex items-center justify-center px-6 font-sans">
      <div className="max-w-2xl w-full text-center">
        
        {/* SUCCESS ICON ANIMATION */}
        <motion.div 
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", damping: 12, stiffness: 200 }}
          className="w-24 h-24 bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(99,102,241,0.2)]"
        >
          <CheckCircle2 className="w-12 h-12 text-indigo-500" />
        </motion.div>

        {/* MESSAGING */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Node Provisioned.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-slate-400 text-lg mb-12 font-mono"
        >
          Initializing neural credentials{dots}
        </motion.p>

        {/* ONBOARDING STEPS */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid gap-4 text-left mb-12"
        >
          {[
            { icon: <ShieldCheck className="w-5 h-5" />, title: "Secure Handshake", desc: "Check your email for encrypted login keys." },
            { icon: <Terminal className="w-5 h-5" />, title: "Terminal Access", desc: "Your CLI access has been whitelisted." },
            { icon: <Globe className="w-5 h-5" />, title: "Global Mesh", desc: "Region assignment: US-EAST-1 (Optimized)." }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl flex items-center gap-6">
              <div className="text-indigo-500">{item.icon}</div>
              <div>
                <h3 className="font-bold text-sm uppercase tracking-widest">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* PRIMARY CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Link 
            href="/admin"
            className="inline-flex items-center gap-3 px-10 py-4 bg-white text-black rounded-full font-bold hover:bg-slate-200 transition-all shadow-xl"
          >
            Enter Mission Control <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
