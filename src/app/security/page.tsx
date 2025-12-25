"use client";
import { useState } from "react";
import { ShieldCheck, Lock, EyeOff, Server, FileCheck, Download, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import BetaModal from "@/components/BetaModal";

const securityFeatures = [
  {
    icon: <Lock className="w-6 h-6 text-indigo-500" />,
    title: "Encryption at Rest & Transit",
    desc: "All data is encrypted using AES-256 at rest. In-transit data is protected via TLS 1.3 with Perfect Forward Secrecy."
  },
  {
    icon: <EyeOff className="w-6 h-6 text-indigo-500" />,
    title: "Zero-Knowledge Architecture",
    desc: "Optional end-to-end encryption for neural weights. Lysergic Systems never sees your proprietary model logic."
  },
  {
    icon: <Server className="w-6 h-6 text-indigo-500" />,
    title: "Regional Data Residency",
    desc: "Choose your ingress point. Support for GDPR-compliant nodes in EU, US, and APAC regions."
  },
  {
    icon: <FileCheck className="w-6 h-6 text-indigo-500" />,
    title: "SOC2 Type II & ISO 27001",
    desc: "Our infrastructure partners are fully compliant. Regular third-party penetration testing is standard."
  }
];

export default function SecurityPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="bg-[#030303] text-white min-h-screen pt-32 pb-20 px-6 font-sans">
      <BetaModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      <div className="max-w-7xl mx-auto">
        {/* HERO SECTION */}
        <div className="max-w-3xl mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-6"
          >
            <ShieldCheck className="w-3 h-3" /> Enterprise Security
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
            Hardened by Design. <br />
            <span className="text-slate-500">Secure by Default.</span>
          </h1>
          <p className="text-xl text-slate-400 leading-relaxed mb-10">
            Lysergic Systems employs a multi-layered security protocol to ensure your autonomous infrastructure remains resilient against modern threat vectors.
          </p>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-sm font-bold hover:bg-white/10 transition-all"
          >
            <Download className="w-4 h-4 text-indigo-500" />
            Download Security Whitepaper
            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
          </button>
        </div>

        {/* SECURITY PROTOCOLS GRID */}
        <div className="grid md:grid-cols-2 gap-6 mb-32">
          {securityFeatures.map((f, i) => (
            <div key={i} className="p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* TECHNICAL SPECIFICATIONS TABLE */}
        <div className="rounded-[2.5rem] bg-[#0A0A0A] border border-white/10 p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-10 italic uppercase">
            Technical <span className="text-indigo-500 not-italic">Specs</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  <th className="pb-6">Protocol</th>
                  <th className="pb-6">Standard</th>
                  <th className="pb-6">Implementation</th>
                </tr>
              </thead>
              <tbody className="text-sm font-mono">
                {[
                  { p: "Inbound Traffic", s: "TLS 1.3 / HSTS", i: "Encrypted via Cloudflare Edge" },
                  { p: "Data Storage", s: "AES-256-GCM", i: "Hardware Security Module (HSM)" },
                  { p: "Auth Mechanism", s: "OAuth2 + OIDC", i: "Multi-Factor Authentication (MFA)" },
                  { p: "Audit Logs", s: "SIEM Integration", i: "Immutable Write-Once logs" }
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 group">
                    <td className="py-6 text-white font-bold">{row.p}</td>
                    <td className="py-6 text-indigo-400">{row.s}</td>
                    <td className="py-6 text-slate-500">{row.i}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
