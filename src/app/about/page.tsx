"use client";
import { motion } from "framer-motion";
import { Code2, Zap, Layers, Share2, Terminal, ShieldAlert } from "lucide-react";

const Pillar = ({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) => (
  <div className="p-8 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all group">
    <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-6 group-hover:border-indigo-500 transition-colors">
      <Icon className="w-6 h-6 text-indigo-500" />
    </div>
    <h3 className="text-xl font-bold mb-3 tracking-tighter uppercase">{title}</h3>
    <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
  </div>
);

export default function AboutPage() {
  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        <section className="mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[10px] font-bold tracking-[0.4em] text-indigo-500 mb-6 uppercase font-mono"
          >
            {/* REGISTERED_ENTITY_LOG: 2025_INIT */}
            OPERATIONAL_ID: 2025_INIT
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-10 italic uppercase leading-[0.9]">
            Digital <span className="text-indigo-600 not-italic">Systems.</span> <br />
            Technical <span className="text-indigo-600 not-italic">Authority.</span>
          </h1>
          <p className="max-w-2xl text-slate-400 text-xl leading-relaxed font-medium">
            Lysergic Services is a registered software company engineered to provide high-precision digital systems, modular tools, and specialized technical services to global businesses and creators.
          </p>
        </section>

        <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5 mb-32">
          <Pillar icon={Code2} title="Software Engineering" desc="Building resilient, scalable applications using modern architectural patterns." />
          <Pillar icon={Zap} title="Workflow Infra" desc="Developing autonomous automation pipelines to optimize operational throughput." />
          <Pillar icon={Layers} title="Content Systems" desc="Engineering distributed frameworks for content management and delivery." />
          <Pillar icon={Share2} title="API Integrations" desc="Facilitating secure, high-speed data handshakes between enterprise platforms." />
        </section>

        <section className="relative p-12 border border-indigo-500/30 bg-indigo-500/5">
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-indigo-400 mb-6 font-mono flex items-center gap-3">
              <Terminal className="w-4 h-4" /> Operational_Liability_Clause
            </h2>
            <p className="text-2xl font-bold tracking-tight mb-6">Lysergic Systems maintains a non-custodial operational model.</p>
            <p className="text-slate-400 text-lg leading-relaxed">
              We provide the tools and the infrastructure, but we do not operate, control, or maintain access to customer accounts on third-party platforms.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
