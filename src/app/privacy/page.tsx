"use client";
import { motion } from "framer-motion";
import { Lock, EyeOff, Server, CreditCard, ShieldAlert, Fingerprint, Database, Globe } from "lucide-react";

const PolicyBlock = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-8 border border-white/5 bg-white/[0.01] rounded-[1.5rem] hover:bg-indigo-500/[0.02] hover:border-indigo-500/20 transition-all group"
  >
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-500 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold tracking-tight text-white uppercase italic">{title}</h3>
    </div>
    <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
  </motion.div>
);

export default function PrivacyPage() {
  const lastUpdated = new Date().toISOString().split('T')[0];

  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans selection:bg-indigo-500/30">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER */}
        <div className="mb-20">
          <div className="flex items-center gap-2 mb-4">
            <ShieldAlert className="w-4 h-4 text-indigo-500" />
            <span className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-[0.4em]">Governance_Protocol_v2.0</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 uppercase italic">
            Privacy <span className="text-indigo-600 not-italic">Protocol</span>
          </h1>
          <div className="flex flex-wrap gap-4 text-[9px] font-mono text-slate-500 uppercase tracking-widest">
            <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10">LAST_REVISION: {lastUpdated}</span>
            <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-emerald-500">GDPR_COMPLIANT</span>
            <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-indigo-400">SOC2_TYPE_II</span>
          </div>
        </div>

        {/* POLICY GRID */}
        
        <div className="grid gap-6 mb-20">
          <PolicyBlock 
            icon={Lock} 
            title="Zero-Sale Policy" 
            desc="We do not sell, trade, or rent personal data to third parties. Your data is your property. We act only as a non-custodial processor for your neural workloads." 
          />
          <PolicyBlock 
            icon={Fingerprint} 
            title="Identity Anonymization" 
            desc="User identities are managed via Clerk. We store only a system-generated UID. Your actual credentials never touch our database layer." 
          />
          <PolicyBlock 
            icon={CreditCard} 
            title="Fiscal Security" 
            desc="Payments are proxied via Paystack. Lysergic Systems stores only the transaction ID and tier status—never your primary account numbers or CVVs." 
          />
          <PolicyBlock 
            icon={Database} 
            title="Data Sovereignty" 
            desc="You have the right to request a complete system-wide purge. Upon request, all metadata, logs, and associated identity records are permanently scrubbed from our mesh." 
          />
          <PolicyBlock 
            icon={Globe} 
            title="Regional Compliance" 
            desc="We adhere to GDPR and CCPA standards. Data is processed within isolated regional nodes to minimize cross-border data exposure." 
          />
        </div>

        {/* CONTACT FOOTNOTE */}
        <div className="p-12 border border-indigo-500/20 bg-indigo-500/5 rounded-[2rem] text-center">
          <h4 className="font-mono text-[10px] text-indigo-500 uppercase tracking-[0.3em] mb-4">Questions_Contact</h4>
          <p className="text-slate-400 text-sm italic mb-0">
            For legal inquiries or data deletion requests, transmit a query to: <br />
            <span className="text-white font-bold underline decoration-indigo-500 underline-offset-4 mt-2 inline-block">legal@lysergic.systems</span>
          </p>
        </div>
      </div>
    </main>
  );
}
