"use client";
import { motion } from "framer-motion";
import { Check, Terminal, ShieldAlert, Cpu, Zap, HelpCircle, ChevronDown } from "lucide-react";
import { useState } from "react";

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/5 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left group"
      >
        <span className="text-lg font-bold tracking-tight uppercase group-hover:text-indigo-500 transition-colors">
          {question}
        </span>
        <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 text-slate-400 text-sm leading-relaxed font-mono"
        >
          {answer}
        </motion.div>
      )}
    </div>
  );
};

export default function PricingPage() {
  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-24">
          <div className="text-[10px] font-mono text-indigo-500 font-bold tracking-[0.4em] uppercase mb-6">Fiscal_Allocation_v4.2</div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 italic uppercase leading-[0.9]">
            Scalable <span className="text-indigo-600 not-italic">Capital.</span>
          </h1>
          <p className="max-w-xl mx-auto text-slate-500 text-lg">
            Choose your infrastructure tier. All nodes are provisioned instantly upon settlement.
          </p>
        </div>

        {/* PRICING GRID */}
        <div className="grid md:grid-cols-2 gap-px bg-white/5 border border-white/5 mb-32">
          {/* CORE PLAN */}
          <div className="bg-[#030303] p-12 flex flex-col">
            <div className="mb-8">
              <h3 className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest mb-4">Core_Platform</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold">₦50,000</span>
                <span className="text-slate-500 text-sm">/perpetual</span>
              </div>
            </div>
            <ul className="space-y-4 mb-12 flex-grow">
              {[
                "Neural Core Access",
                "Basic Workflow Automation",
                "Content Delivery Mesh",
                "Standard API Limits"
              ].map(feat => (
                <li key={feat} className="flex items-center gap-3 text-slate-400 text-sm">
                  <Check className="w-4 h-4 text-indigo-500" /> {feat}
                </li>
              ))}
            </ul>
            <form action="/api/paystack/checkout" method="POST">
              <input type="hidden" name="plan" value="core" />
              <button type="submit" className="w-full py-5 border border-white/10 hover:bg-white/5 font-bold uppercase tracking-widest text-[10px] transition-all">
                Initialize Core
              </button>
            </form>
          </div>

          {/* PRO PLAN */}
          <div className="bg-[#080808] p-12 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 bg-indigo-600 text-white text-[8px] font-bold uppercase tracking-widest rotate-90 translate-x-4 translate-y-4">RECOMMENDED</div>
            <div className="mb-8">
              <h3 className="text-xs font-mono font-bold text-indigo-500 uppercase tracking-widest mb-4">Professional_Platform</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold">₦120,000</span>
                <span className="text-slate-500 text-sm">/perpetual</span>
              </div>
            </div>
            <ul className="space-y-4 mb-12 flex-grow">
              {[
                "Everything in Core",
                "Advanced API Logic",
                "Priority Node Routing",
                "Enterprise Support Protocol",
                "Custom Integration Hooks"
              ].map(feat => (
                <li key={feat} className="flex items-center gap-3 text-white text-sm">
                  <Zap className="w-4 h-4 text-indigo-500 fill-indigo-500" /> {feat}
                </li>
              ))}
            </ul>
            <form action="/api/paystack/checkout" method="POST">
              <input type="hidden" name="plan" value="pro" />
              <button type="submit" className="w-full py-5 bg-white text-black hover:bg-indigo-500 hover:text-white font-bold uppercase tracking-widest text-[10px] transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                Initialize Pro
              </button>
            </form>
          </div>
        </div>

        {/* FAQ SECTION */}
        <section className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <HelpCircle className="w-6 h-6 text-indigo-500" />
            </div>
            <h2 className="text-3xl font-bold tracking-tighter uppercase italic">Frequently Asked <span className="text-indigo-500 not-italic">Questions</span></h2>
          </div>

          <div className="space-y-4">
            <FAQItem 
              question="Is this a recurring subscription?" 
              answer="No. All pricing tiers are perpetual licenses for the current major version of the Lysergic Core infrastructure. No recurring monthly fees."
            />
            <FAQItem 
              question="Do you store my third-party credentials?" 
              answer="Zero. We operate a non-custodial software model. We never store or access your logins for platforms like Meta, X, or TikTok. You retain 100% control."
            />
            <FAQItem 
              question="How is the software delivered?" 
              answer="Upon successful settlement via Paystack, your account is upgraded instantly. You will receive a unique Access Key to initialize your nodes."
            />
            <FAQItem 
              question="What is the refund protocol?" 
              answer="Refunds are available within 7 days of purchase, provided that no significant API usage or node deployment has occurred. See our Refund Policy for details."
            />
          </div>
        </section>

      </div>
    </main>
  );
}
