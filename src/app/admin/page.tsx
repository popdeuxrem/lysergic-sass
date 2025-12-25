"use client";
import { useState, useEffect } from "react";
import { Users, Zap, Shield, BarChart3, Terminal, MessageSquare, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalLeads: 124,
    terminalDeploys: 842,
    activeNodes: 1402,
    securityDownloads: 45
  });

  return (
    <div className="min-h-screen bg-[#030303] text-white p-6 md:p-12 pt-32 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {[
            { label: "Total Leads", value: stats.totalLeads, icon: <Users />, color: "text-indigo-500" },
            { label: "Terminal Activity", value: stats.terminalDeploys, icon: <Terminal />, color: "text-emerald-500" },
            { label: "Node Health", value: "99.9%", icon: <Zap />, color: "text-amber-500" },
            { label: "Security Queries", value: stats.securityDownloads, icon: <Shield />, color: "text-blue-500" }
          ].map((stat, i) => (
            <div key={i} className="bg-white/[0.02] border border-white/5 p-6 rounded-[2rem] hover:border-white/10 transition-all">
              <div className={`${stat.color} mb-4`}>{stat.icon}</div>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-1">{stat.label}</p>
              <p className="text-3xl font-bold tracking-tighter">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* RECENT INGRESS (LEADS) */}
          <div className="lg:col-span-2 bg-[#080808] border border-white/5 rounded-[2.5rem] overflow-hidden">
            <div className="p-8 border-b border-white/5 flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-indigo-500" /> Recent Ingress
              </h2>
              <button className="text-[10px] uppercase tracking-widest font-bold text-slate-500 hover:text-white transition-colors">Export CSV</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/[0.01] text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                  <tr>
                    <th className="px-8 py-4">Source</th>
                    <th className="px-8 py-4">Context</th>
                    <th className="px-8 py-4">Timestamp</th>
                    <th className="px-8 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm border-t border-white/5">
                  {[
                    { source: "Live Chat", context: "Enterprise node pricing inquiry", time: "2m ago", status: "New" },
                    { source: "Beta Modal", context: "CTO @ Quantum Labs requested access", time: "14m ago", status: "Contacted" },
                    { source: "Security Page", context: "Whitepaper Download: SOC2 Docs", time: "1h ago", status: "New" },
                    { source: "Terminal", context: "Successful Node Initialization (v2.0)", time: "3h ago", status: "Verified" }
                  ].map((lead, idx) => (
                    <tr key={idx} className="border-b border-white/5 group hover:bg-white/[0.01] transition-colors cursor-pointer">
                      <td className="px-8 py-6 font-bold flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${lead.source === "Live Chat" ? "bg-indigo-500" : "bg-slate-500"}`} />
                        {lead.source}
                      </td>
                      <td className="px-8 py-6 text-slate-400">{lead.context}</td>
                      <td className="px-8 py-6 text-slate-500 font-mono text-xs">{lead.time}</td>
                      <td className="px-8 py-6">
                         <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-[10px] font-bold uppercase tracking-widest border border-indigo-500/20">
                           {lead.status}
                         </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* SYSTEM MESSAGES / LIVE FEED */}
          <div className="bg-[#080808] border border-white/5 rounded-[2.5rem] p-8">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-2 italic uppercase">
              <MessageSquare className="w-5 h-5 text-indigo-500 not-italic" /> System <span className="text-indigo-500 not-italic">Log</span>
            </h2>
            <div className="space-y-6">
              {[1, 2, 3, 4].map((_, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="w-1 px-[1px] bg-indigo-500/20 group-hover:bg-indigo-500 transition-colors" />
                  <div className="flex-1">
                    <p className="text-xs font-mono text-indigo-400 mb-1">05:38:28_UTC_NODE_{i+102}</p>
                    <p className="text-sm text-slate-400">Incoming websocket handshake from region: US-EAST-1</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 border border-white/10 rounded-2xl text-[10px] uppercase tracking-widest font-bold hover:bg-white/5 transition-all flex items-center justify-center gap-2">
              View All Logs <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
