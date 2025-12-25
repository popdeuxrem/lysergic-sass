"use client";
import Link from "next/link";
import { Terminal, Globe, Shield, Cpu, Activity } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#030303] border-t border-white/5 pt-24 pb-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* BRAND & STATUS */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-6 group">
              <Terminal className="w-5 h-5 text-indigo-500" />
              <span className="font-bold tracking-tighter uppercase italic text-white">
                LYSERGIC<span className="text-indigo-500 not-italic">.SYSTEMS</span>
              </span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                System_Status: Operational
              </div>
              <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                <Globe className="w-3 h-3" /> 
                Nodes_Online: 452
              </div>
            </div>
          </div>

          {/* NAVIGATION MAPS */}
          <div className="grid grid-cols-2 md:col-span-3 gap-8 md:gap-24">
            <div>
              <h4 className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-[0.4em] mb-8">Infrastructure</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                <li><Link href="/enterprise" className="hover:text-white transition-colors underline-offset-4 hover:underline decoration-indigo-500">Global Mesh</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="/docs" className="hover:text-white transition-colors">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-[0.4em] mb-8">Governance</h4>
              <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-slate-400">
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Mesh</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Protocol</Link></li>
                <li><Link href="/security" className="hover:text-white transition-colors">Security Audit</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-8">
          <div className="text-[9px] font-mono text-slate-600 uppercase tracking-[0.3em]">
            © {currentYear} LYSERGIC SYSTEMS // NON-CUSTODIAL NEURAL INFRASTRUCTURE
          </div>
          
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2 opacity-30 grayscale">
                <Shield className="w-3 h-3 text-white" />
                <span className="text-[8px] font-mono uppercase tracking-widest">SOC2_TYPE_II</span>
             </div>
             <div className="flex items-center gap-2 opacity-30 grayscale">
                <Activity className="w-3 h-3 text-white" />
                <span className="text-[8px] font-mono uppercase tracking-widest">GDPR_CERT</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
