"use client";
import { useState } from "react";
import { Mail, MessageSquare, Terminal, Clock, Filter, Search } from "lucide-react";

export default function LeadInbox() {
  const [leads] = useState([
    { id: 1, email: "cto@quantum.io", source: "Terminal", message: "Initial node setup successful. Interested in bulk pricing.", time: "12m ago", priority: "High" },
    { id: 2, email: "dev-ops@axon.tech", source: "Live Chat", message: "How do you handle cross-region data replication?", time: "1h ago", priority: "Medium" },
    { id: 3, email: "security@neural.ly", source: "Security Page", message: "Download: SOC2 Whitepaper", time: "3h ago", priority: "Low" },
  ]);

  return (
    <div className="min-h-screen bg-[#030303] text-white p-8 pt-32">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight">Lead Intelligence</h1>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-xs outline-none focus:border-indigo-500" placeholder="Search leads..." />
            </div>
            <button className="bg-white/5 p-2 rounded-lg border border-white/10"><Filter className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="space-y-4">
          {leads.map((lead) => (
            <div key={lead.id} className="bg-[#080808] border border-white/5 p-6 rounded-3xl flex items-center justify-between group hover:border-indigo-500/30 transition-all">
              <div className="flex items-center gap-6">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${lead.priority === 'High' ? 'bg-indigo-500/10 text-indigo-500' : 'bg-white/5 text-slate-500'}`}>
                  {lead.source === 'Terminal' ? <Terminal className="w-5 h-5" /> : <Mail className="w-5 h-5" />}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-bold">{lead.email}</span>
                    <span className="text-[10px] uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded text-slate-500">{lead.source}</span>
                  </div>
                  <p className="text-sm text-slate-400 max-w-md line-clamp-1">{lead.message}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono text-slate-600 mb-2 flex items-center justify-end gap-2">
                  <Clock className="w-3 h-3" /> {lead.time}
                </p>
                <button className="text-[10px] uppercase tracking-widest font-bold text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  View Detail &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
