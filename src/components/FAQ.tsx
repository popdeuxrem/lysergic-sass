"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "How does Lysergic handle data security?", a: "We use enterprise-grade AES-256 encryption for all data at rest and TLS 1.3 for data in transit. Your workflows are isolated in secure environments." },
  { q: "Can I integrate with existing CRM systems?", a: "Yes, our Professional and Enterprise tiers include full API access and pre-built connectors for Salesforce, HubSpot, and Microsoft Dynamics." },
  { q: "What is usage-based billing?", a: "You only pay for the automation cycles you use. Our Professional plan includes a generous base, with transparent per-unit pricing for overages." },
  { q: "Do you offer custom AI model training?", a: "Exclusively for Enterprise clients, we provide fine-tuning on private datasets to ensure maximum relevance to your industry niche." }
];

export default function FAQ() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 lg:px-8 max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-bold text-white text-center mb-16">Common <span className="text-indigo-500">Questions</span>.</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="glass rounded-2xl overflow-hidden border border-white/5">
            <button 
              onClick={() => setActiveIdx(activeIdx === i ? null : i)}
              className="w-full p-6 text-left flex justify-between items-center transition-colors hover:bg-white/5"
            >
              <span className="text-lg font-medium text-white">{faq.q}</span>
              <span className="text-indigo-500">{activeIdx === i ? <Minus /> : <Plus />}</span>
            </button>
            <AnimatePresence>
              {activeIdx === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6 text-slate-400 leading-relaxed"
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
