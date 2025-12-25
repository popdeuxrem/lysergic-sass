"use client";
import { RefreshCcw, XCircle, Clock } from "lucide-react";

export default function RefundsPage() {
  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans">
      <div className="max-w-3xl mx-auto text-center">
        <div className="w-20 h-20 mx-auto bg-indigo-500/10 border border-indigo-500/20 rounded-full flex items-center justify-center mb-10">
          <RefreshCcw className="w-8 h-8 text-indigo-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-12 uppercase">Refund Logic</h1>

        <div className="text-left space-y-6">
          <div className="p-8 bg-[#080808] border border-white/5 rounded-2xl flex gap-6">
            <Clock className="w-6 h-6 text-slate-500 shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-2">7-Day Conditional Window</h3>
              <p className="text-slate-400 text-sm">Refunds are available within 7 days of the initial purchase transaction, provided no significant server resources or nodes have been provisioned.</p>
            </div>
          </div>

          <div className="p-8 bg-[#080808] border border-white/5 rounded-2xl flex gap-6">
            <XCircle className="w-6 h-6 text-slate-500 shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-2">Usage-Based Forfeiture</h3>
              <p className="text-slate-400 text-sm">Once the service has been accessed, API keys generated, or traffic routed through our nodes, fees become strictly non-refundable due to incurred infrastructure costs.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
