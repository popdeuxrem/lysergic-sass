"use client";
import { Scale, AlertTriangle, ShieldX, Terminal } from "lucide-react";

export default function TermsPage() {
  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 uppercase">Terms of Service</h1>
        <div className="text-[10px] font-mono text-indigo-500 mb-16 tracking-widest">LAST_UPDATED: 2025_CYCLE_1</div>

        <div className="space-y-12">
          <section className="border-l-2 border-indigo-500 pl-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Terminal className="w-5 h-5 text-slate-500" /> Software Provisioning Only</h2>
            <p className="text-slate-400 leading-relaxed">
              Lysergic Systems provides software tools and technical infrastructure only. We function solely as a utility provider.
            </p>
          </section>

          <section className="border-l-2 border-white/10 pl-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Scale className="w-5 h-5 text-slate-500" /> &quot;As Is&quot; Protocol</h2>
            <p className="text-slate-400 leading-relaxed">
              Services are provided &quot;as is&quot; without warranties of any kind. We make no guarantees regarding performance, reach, or engagement metrics on third-party platforms.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
