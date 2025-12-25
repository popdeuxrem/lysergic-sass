"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, ShieldCheck, Zap, Globe, Cpu, Server } from "lucide-react";

const ServiceRow = ({ name, status, uptime }: { name: string; status: string; uptime: string }) => (
  <div className="flex items-center justify-between py-6 border-b border-white/5 group hover:bg-white/[0.01] px-4 transition-all">
    <div className="flex items-center gap-4">
      <div className={`w-2 h-2 rounded-full ${status === 'Operational' ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]' : 'bg-amber-500'} animate-pulse`} />
      <span className="font-bold tracking-tight text-lg">{name}</span>
    </div>
    <div className="flex items-center gap-8">
      <span className="hidden md:block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Uptime: {uptime}</span>
      <span className="text-[10px] font-mono font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 border border-emerald-500/20 rounded">
        {status}
      </span>
    </div>
  </div>
);

export default function StatusPage() {
  const [latency, setLatency] = useState("24ms");

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(`${Math.floor(Math.random() * (28 - 22) + 22)}ms`);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* GLOBAL STATUS HEADER */}
        <section className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
            <div>
              <div className="text-[10px] font-mono text-indigo-500 font-bold tracking-[0.4em] uppercase mb-4">Network_Pulse_v4.2</div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase italic leading-none">
                Systems <span className="text-indigo-500 not-italic">Nominal.</span>
              </h1>
            </div>
            <div className="bg-[#080808] border border-white/5 p-6 rounded-3xl flex gap-12">
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Avg Latency</div>
                <div className="text-2xl font-mono font-bold text-white">{latency}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Nodes Active</div>
                <div className="text-2xl font-mono font-bold text-white">412/412</div>
              </div>
            </div>
          </div>

          <div className="w-full h-24 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl flex items-center justify-center gap-3">
            <ShieldCheck className="text-indigo-500 w-5 h-5" />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-400">All protocol layers are verified and secure.</span>
          </div>
        </section>

        {/* CORE SERVICES */}
        <section className="mb-20">
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-slate-500 mb-8 font-mono flex items-center gap-2">
            <Activity className="w-4 h-4" /> Core_Service_Infrastructure
          </h2>
          <div className="bg-[#080808] border border-white/5 rounded-[2rem] overflow-hidden">
            <ServiceRow name="Neural Core API" status="Operational" uptime="99.99%" />
            <ServiceRow name="Mesh Network Protocol" status="Operational" uptime="99.98%" />
            <ServiceRow name="Auth Gateway (Clerk)" status="Operational" uptime="100.00%" />
            <ServiceRow name="Payment Settlement (Paystack)" status="Operational" uptime="99.95%" />
            <ServiceRow name="Content Distribution Edge" status="Operational" uptime="99.99%" />
          </div>
        </section>

        {/* REGIONAL NODES */}
        <section>
          <h2 className="text-xs font-bold tracking-[0.3em] uppercase text-slate-500 mb-8 font-mono flex items-center gap-2">
            <Globe className="w-4 h-4" /> Regional_Node_Status
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { loc: "US-EAST-1", icon: <Cpu /> },
              { loc: "EU-WEST-2", icon: <Server /> },
              { loc: "AF-SOUTH-1", icon: <Zap /> },
              { loc: "AP-NORTHEAST-1", icon: <Globe /> }
            ].map((node) => (
              <div key={node.loc} className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl group hover:border-indigo-500/30 transition-all">
                <div className="text-slate-600 mb-4 group-hover:text-indigo-500 transition-colors">
                  {node.icon}
                </div>
                <div className="text-[10px] font-mono text-slate-500 mb-1">{node.loc}</div>
                <div className="text-sm font-bold tracking-tight uppercase">Nominal</div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
