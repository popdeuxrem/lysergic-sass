"use client";
import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { Activity, Key, CreditCard, Box, Cpu, RefreshCw, Terminal as TerminalIcon, ShieldCheck } from "lucide-react";
import { useState } from "react";

const StatCard = ({ label, value, icon: Icon, color = "text-indigo-500" }: { label: string; value: string; icon: any; color?: string }) => (
  <div className="bg-[#080808] border border-white/5 p-6 rounded-2xl group hover:border-indigo-500/30 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2 bg-white/5 rounded-lg ${color} group-hover:bg-indigo-500 group-hover:text-white transition-all`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-[9px] font-mono text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-tighter">Live_Node</div>
    </div>
    <div className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.2em] mb-1">{label}</div>
    <div className="text-2xl font-bold tracking-tight text-white">{value}</div>
  </div>
);

export default function DashboardPage() {
  const { user } = useUser();
  const [apiKeyVisible, setApiKeyVisible] = useState(false);

  // Extract Metadata from Clerk Webhook sync
  const userTier = (user?.publicMetadata?.tier as string) || "GUEST";
  const isPro = userTier === "PRO";

  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER & TIER BADGE */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TerminalIcon className="w-4 h-4 text-indigo-500" />
              <div className="text-[10px] font-mono text-indigo-500 font-bold tracking-[0.4em] uppercase">
                Secure_Session_v4.2
              </div>
            </div>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tighter uppercase italic leading-none">
              Welcome, <span className="text-indigo-600 not-italic">{user?.firstName || "Operator"}</span>
            </h1>
          </div>

          <div className={`px-6 py-3 border ${isPro ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 bg-white/5'} rounded-full flex items-center gap-3`}>
            {isPro ? <ShieldCheck className="w-5 h-5 text-indigo-400" /> : <Box className="w-5 h-5 text-slate-500" />}
            <span className="text-xs font-bold uppercase tracking-widest">
              Level: <span className={isPro ? "text-indigo-400" : "text-slate-400"}>{userTier}</span>
            </span>
          </div>
        </div>

        {/* METRICS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <StatCard label="Provisioned Nodes" value={isPro ? "12" : "02"} icon={Box} />
          <StatCard label="Neural Compute" value={isPro ? "4.8T" : "0.5T"} icon={Cpu} />
          <StatCard label="Priority Routing" value={isPro ? "ENABLED" : "LOW"} icon={Activity} color={isPro ? "text-emerald-500" : "text-amber-500"} />
          <StatCard label="Mesh Stability" value="99.99%" icon={RefreshCw} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* SECURITY & TELEMETRY */}
          <div className="lg:col-span-2 space-y-6">
            <section className="bg-[#080808] border border-white/5 rounded-[2rem] p-10">
              <div className="flex items-center gap-3 mb-8">
                <Key className="w-5 h-5 text-indigo-500" />
                <h3 className="text-xl font-bold tracking-tight uppercase italic text-white">Ingress Credentials</h3>
              </div>
              <div className="p-6 bg-black border border-white/10 rounded-2xl flex items-center justify-between font-mono text-sm">
                <div className="truncate text-slate-400">
                  {apiKeyVisible ? `lsy_${userTier.toLowerCase()}_${user?.id.slice(-8)}` : "••••••••••••••••••••••••••••"}
                </div>
                <button onClick={() => setApiKeyVisible(!apiKeyVisible)} className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
                  {apiKeyVisible ? "Mask" : "Reveal"}
                </button>
              </div>
            </section>

            <section className="bg-[#080808] border border-white/5 rounded-[2rem] p-10">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xl font-bold tracking-tight uppercase italic text-white">System Pulse</h3>
                {!isPro && <span className="text-[9px] font-mono text-amber-500">UPGRADE TO UNLOCK FULL BANDWIDTH</span>}
              </div>
              <div className="h-40 flex items-end gap-1.5">
                {[...Array(isPro ? 24 : 8)].map((_, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.random() * 80 + 20}%` }}
                    className={`flex-1 ${isPro ? 'bg-indigo-500' : 'bg-slate-700'} border-t border-white/10`}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* FISCAL ARCHIVE */}
          <section className="bg-[#080808] border border-white/5 rounded-[2rem] p-10">
             <div className="flex items-center gap-3 mb-10">
              <CreditCard className="w-5 h-5 text-indigo-500" />
              <h3 className="text-xl font-bold tracking-tight uppercase italic text-white">Billing</h3>
            </div>
            <div className="space-y-6">
              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-widest text-white">Last Settlement</div>
                  <div className="text-[9px] font-mono text-slate-600">REF: {userTier}_PROVISION</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-mono font-bold text-emerald-500">PAID</div>
                </div>
              </div>
            </div>
            <button className="w-full mt-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-indigo-500 hover:text-white transition-all">
              Manage Billing
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
