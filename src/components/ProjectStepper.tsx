"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronRight, Terminal, Cpu, Zap, ShieldCheck } from "lucide-react";

const STEPS = [
  { id: "SERVICE", label: "Select Protocol", options: ["Software Engineering", "Automation", "Content Systems", "API Integration"] },
  { id: "BUDGET", label: "Capital Allocation", options: ["$2k - $5k", "$5k - $15k", "$15k - $50k", "Enterprise"] },
  { id: "TIMELINE", label: "Deployment Window", options: ["< 1 Month", "1 - 3 Months", "Ongoing Support"] },
];

export default function ProjectStepper() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);

  const handleSelect = (val: string) => {
    const key = STEPS[currentStep].id;
    setSelections({ ...selections, [key]: val });
    
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsComplete(true);
    }
  };

  if (isComplete) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="relative w-24 h-24 mx-auto mb-8">
          <motion.div 
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-2 border-dashed border-indigo-500/30 rounded-full"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.5)]">
              <Check className="text-white w-8 h-8" />
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold tracking-tighter uppercase mb-4 italic">
          Ingress <span className="text-indigo-500 not-italic">Confirmed.</span>
        </h2>
        
        <div className="max-w-sm mx-auto space-y-3 font-mono text-[10px] text-slate-500 uppercase tracking-[0.2em] mb-8">
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span>Protocol:</span> <span className="text-white">{selections.SERVICE}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span>Allocation:</span> <span className="text-white">{selections.BUDGET}</span>
          </div>
          <div className="flex justify-between border-b border-white/5 pb-2">
            <span>ID_REF:</span> <span className="text-white">LYS-{Math.floor(Math.random() * 9000) + 1000}</span>
          </div>
        </div>

        <p className="text-slate-400 text-sm mb-8 leading-relaxed max-w-md mx-auto">
          Technical operations have been notified. A solutions architect will initialize contact within 24 operational hours.
        </p>

        <button 
          onClick={() => { setIsComplete(false); setCurrentStep(0); setSelections({}); }}
          className="text-indigo-400 font-bold uppercase tracking-widest text-[10px] hover:text-white transition-colors"
        >
          New Ingress Request &rarr;
        </button>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="flex gap-2 mb-12">
        {STEPS.map((_, idx) => (
          <div key={idx} className={`h-1 flex-1 rounded-full transition-all duration-500 ${idx <= currentStep ? 'bg-indigo-500' : 'bg-white/10'}`} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="min-h-[300px]"
        >
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-4">Step_0{currentStep + 1}</div>
          <h3 className="text-3xl font-bold tracking-tight mb-8 uppercase italic">{STEPS[currentStep].label}</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            {STEPS[currentStep].options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelect(opt)}
                className="group p-6 border border-white/5 bg-white/[0.02] rounded-2xl text-left hover:border-indigo-500/50 hover:bg-indigo-500/[0.02] transition-all flex justify-between items-center"
              >
                <span className="font-bold text-slate-300 group-hover:text-white transition-colors">{opt}</span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
