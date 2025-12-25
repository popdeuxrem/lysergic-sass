"use client";
import { motion } from "framer-motion";

export default function Logo() {
  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative w-8 h-8">
        <motion.svg 
          viewBox="0 0 24 24" 
          fill="none" 
          className="w-full h-full stroke-indigo-500 stroke-[1.5]"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <path d="M12 2L2 7L2 17L12 22L22 17L22 7L12 2Z" />
          <motion.circle 
            cx="12" cy="12" r="3" 
            className="fill-indigo-500/20"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.svg>
        <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
      </div>
      <span className="text-xl font-bold tracking-tighter text-white uppercase italic">
        Lysergic <span className="text-indigo-500 not-italic">Systems</span>
      </span>
    </div>
  );
}
