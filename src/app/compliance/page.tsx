"use client";
import { CheckCircle2, Globe, FileCheck } from "lucide-react";

export default function CompliancePage() {
  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 uppercase">Operational Compliance</h1>
        <p className="text-xl text-slate-400 mb-16">Lysergic Systems operates strictly as a software services provider.</p>

        <div className="space-y-8">
          <div className="flex items-start gap-6 border-b border-white/5 pb-8">
            <Globe className="w-8 h-8 text-indigo-500 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-3">Platform Terms</h3>
              <p className="text-slate-400">Users must comply with the Terms of Service of all target platforms, including but not limited to Meta (Facebook/Instagram), X (Twitter), TikTok, and LinkedIn. Lysergic Systems is not responsible for bans or suspensions resulting from policy violations.</p>
            </div>
          </div>

          <div className="flex items-start gap-6 border-b border-white/5 pb-8">
            <FileCheck className="w-8 h-8 text-indigo-500 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-3">Local Law</h3>
              <p className="text-slate-400">Users must adhere to all applicable local laws and digital communication regulations within their jurisdiction.</p>
            </div>
          </div>

          <div className="flex items-start gap-6 pb-8">
            <CheckCircle2 className="w-8 h-8 text-indigo-500 mt-1" />
            <div>
              <h3 className="text-2xl font-bold mb-3">Payment Compliance</h3>
              <p className="text-slate-400">All transactions are subject to the Paystack Acceptable Use Policy. Fraudulent chargebacks or suspicious financial activity will result in immediate termination.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
