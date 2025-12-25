"use client";
import { motion } from "framer-motion";
import { Shield, Globe, Cpu, Zap, Lock, Database, Server, ChevronRight, Check, Minus } from "lucide-react";

const FeatureDetail = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
  <div className="flex gap-6 p-8 bg-white/[0.02] border border-white/5 rounded-[2rem] hover:border-indigo-500/30 transition-all group">
    <div className="p-4 bg-indigo-500/10 rounded-2xl text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-all h-fit">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <h3 className="text-xl font-bold mb-2 uppercase tracking-tight text-white">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed italic">{desc}</p>
    </div>
  </div>
);

const specs = [
  { feature: "Global Edge Nodes", core: "12 Nodes", enterprise: "450+ Dedicated" },
  { feature: "Latency Guarantee", core: "< 50ms", enterprise: "< 10ms Global" },
  { feature: "Neural Compute", core: "Shared Cycles", enterprise: "Dedicated H100 Clusters" },
  { feature: "Security Protocol", core: "Standard TLS", enterprise: "Hardware-Level HSM" },
  { feature: "SLA Tier", core: "99.9%", enterprise: "99.99% Financial-Grade" },
  { feature: "Support Ingress", core: "Email/Chat", enterprise: "L3 Dedicated Engineer" },
];

export default function EnterprisePage() {
  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto">
        
        {/* HERO SECTION */}
        <div className="max-w-4xl mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            className="text-[10px] font-mono text-indigo-500 font-bold tracking-[0.4em] uppercase mb-6"
          >
            Protocol: Enterprise_Grade_Ingress
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase italic leading-[0.9] mb-10 text-white">
            Deploy at the <br />
            <span className="text-indigo-600 not-italic">Edge of Neural</span> Speed
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed mb-12">
            Lysergic Enterprise provides the dedicated infrastructure required for high-velocity teams. 
            Custom node clusters, zero-trust security, and sub-10ms global latency.
          </p>
          <button className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-3">
            Request Cluster Provisioning <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* FEATURES GRID */}
        <div className="grid md:grid-cols-2 gap-6 mb-32">
          <FeatureDetail icon={Shield} title="Zero-Trust Architecture" desc="Every packet is verified. We implement hardware-level encryption protocols across all provisioned clusters." />
          <FeatureDetail icon={Globe} title="Global Mesh Network" desc="450+ Edge nodes strategically positioned to ensure your infrastructure is never more than 10ms away." />
          <FeatureDetail icon={Database} title="Sovereign Data Storage" desc="Non-custodial data protocols. Your data lives in your region, under your keys." />
          <FeatureDetail icon={Cpu} title="Dedicated Compute" desc="Enterprise clients receive dedicated neural cores optimized for high-throughput AI workloads." />
        </div>

        {/* TECH SPECS TABLE */}
        <section className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold uppercase tracking-tighter italic text-white mb-4">Technical Specification <span className="text-indigo-500 not-italic">Matrix</span></h2>
            <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest">Comp_System_Report_v2.0</p>
          </div>
          
          <div className="overflow-x-auto border border-white/5 rounded-[2rem] bg-white/[0.01]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/5">
                  <th className="p-8 text-[10px] font-mono text-slate-500 uppercase tracking-widest">Protocol_Feature</th>
                  <th className="p-8 text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center">Core_Tier</th>
                  <th className="p-8 text-[10px] font-mono text-indigo-500 uppercase tracking-widest text-center bg-indigo-500/5">Enterprise_Mesh</th>
                </tr>
              </thead>
              <tbody className="text-sm font-mono uppercase tracking-tighter">
                {specs.map((s, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="p-8 text-slate-300 font-bold">{s.feature}</td>
                    <td className="p-8 text-slate-500 text-center">{s.core}</td>
                    <td className="p-8 text-white text-center font-bold bg-indigo-500/5">{s.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* COMPLIANCE LOGISTICS */}
        <section className="relative overflow-hidden rounded-[3rem] bg-indigo-600 p-12 md:p-24 flex flex-col items-center text-center">
          <div className="relative z-10 max-w-2xl">
            <Lock className="w-12 h-12 text-white/50 mb-8 mx-auto" />
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase italic mb-8 text-white">
              Infrastructure Built for <span className="text-black">Compliance</span>
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {['SOC2_TYPE_II', 'GDPR_CERT', 'HIPAA_READY', 'ISO_27001'].map(cert => (
                <span key={cert} className="px-4 py-2 bg-black/20 rounded-lg text-[10px] font-mono font-bold tracking-widest uppercase text-white">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
