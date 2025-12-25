"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Zap } from "lucide-react";

interface BetaModalProps { isOpen?: boolean; onClose?: () => void; }

export default function BetaModal({ isOpen: externalOpen, onClose }: BetaModalProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!localStorage.getItem("lysergic_beta_seen")) setInternalOpen(true);
    }, 30000);
    return () => clearTimeout(timer);
  }, []);

  const isVisible = externalOpen !== undefined ? externalOpen : internalOpen;
  const handleClose = () => {
    if (onClose) onClose();
    setInternalOpen(false);
    localStorage.setItem("lysergic_beta_seen", "true");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center px-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handleClose} className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-lg bg-[#080808] border border-indigo-500/30 p-10 rounded-[2.5rem] shadow-2xl">
            <button onClick={handleClose} className="absolute top-6 right-6 text-slate-500 hover:text-white"><X /></button>
            <div className="flex items-center gap-3 mb-6"><Zap className="text-indigo-500" /> <span className="text-[10px] font-mono text-indigo-500 tracking-widest uppercase font-bold">Priority_Access</span></div>
            <h2 className="text-3xl font-bold uppercase italic mb-4 text-white">Join the <span className="text-indigo-500 not-italic">Neural Mesh</span></h2>
            <input type="email" placeholder="ACCESS_EMAIL_PROTOCOL" className="w-full bg-white/5 border border-white/10 p-5 rounded-2xl outline-none focus:border-indigo-500 text-white font-mono text-xs mb-4" />
            <button className="w-full py-5 bg-white text-black font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-indigo-600 hover:text-white transition-all">Request Ingress Access</button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
