"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

const pricingFaqs = [
  { 
    q: "How do 'Autonomous Workflows' work in the Starter plan?", 
    a: "A workflow is a single end-to-end automated process. In the Starter plan, you can have up to 5 active workflows running concurrently. You can delete and replace them at any time." 
  },
  { 
    q: "What happens if I exceed my monthly usage limits?", 
    a: "We won't cut off your service. For Professional plans, overages are billed at a transparent rate per 1,000 tasks. You will receive an automated alert when you reach 80% of your current tier." 
  },
  { 
    q: "Can I switch between plans mid-month?", 
    a: "Yes. Upgrades take effect immediately and are prorated. Downgrades take effect at the start of your next billing cycle." 
  },
  { 
    q: "Is there a discount for annual billing?", 
    a: "Absolutely. Annual commitments receive a 20% discount across all tiers. Contact our sales team to set up annual invoicing." 
  },
  { 
    q: "Do you offer SOC2 compliance reports for the Enterprise tier?", 
    a: "Yes. Enterprise customers have access to our full security portal, which includes SOC2 Type II reports, penetration test results, and our real-time uptime dashboard." 
  }
];

export default function PricingFAQ() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-center gap-2 mb-4 text-indigo-500 font-bold tracking-widest uppercase text-xs">
        <HelpCircle className="w-4 h-4" /> Billing Support
      </div>
      <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-16 tracking-tighter">
        Pricing <span className="text-indigo-500">FAQ</span>.
      </h2>
      <div className="space-y-4">
        {pricingFaqs.map((faq, i) => (
          <div key={i} className="glass rounded-2xl overflow-hidden border border-white/5 transition-all duration-300">
            <button 
              onClick={() => setActiveIdx(activeIdx === i ? null : i)}
              className="w-full p-6 text-left flex justify-between items-center transition-colors hover:bg-white/5"
            >
              <span className="text-lg font-medium text-white tracking-tight">{faq.q}</span>
              <span className="text-indigo-500">{activeIdx === i ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}</span>
            </button>
            <AnimatePresence>
              {activeIdx === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-white/5 pt-4"
                >
                  {faq.a}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
