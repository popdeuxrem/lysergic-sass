"use client";
import { useState } from "react";
import ProjectStepper from "@/components/ProjectStepper";
import { Mail, Send, Globe, Terminal } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleStandardSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    
    const formData = new FormData(e.currentTarget);
    const payload = {
      email: formData.get("email"),
      name: formData.get("name"),
      message: formData.get("message"),
      type: "GENERAL_INQUIRY"
    };

    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) setStatus("success");
      else setStatus("error");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="pt-44 pb-32 bg-[#030303] text-white px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* SECTION 1: HIGH-INTENT INGRESS */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
              <Globe className="text-indigo-500 w-8 h-8" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-indigo-500 font-bold tracking-[0.4em] uppercase mb-2">Protocol_Initialization</div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase italic">
                Project <span className="text-indigo-500 not-italic">Ingress</span>
              </h1>
            </div>
          </div>
          
          <div className="bg-[#080808] border border-white/5 rounded-[3rem] p-8 md:p-12 shadow-[0_0_100px_-20px_rgba(99,102,241,0.1)]">
            <ProjectStepper />
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-32" />

        {/* SECTION 2: STANDARD CORRESPONDENCE */}
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                <Mail className="text-slate-400 w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold tracking-tighter uppercase">General <span className="text-slate-500">Inquiry</span></h2>
            </div>
            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-md">
              For technical support, partnership inquiries, or administrative queries, initiate a direct transmission below.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-6 bg-white/[0.02] border border-white/5 rounded-3xl group hover:border-indigo-500/30 transition-all">
                <Terminal className="w-5 h-5 text-indigo-500" />
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Direct_Mail</div>
                  <a href="mailto:lysergic.services@gmail.com" className="text-white font-mono hover:text-indigo-400 transition-colors">lysergic.services@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleStandardSubmit} className="space-y-6 bg-[#080808] border border-white/5 p-10 rounded-[3rem]">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-2">Full Name</label>
                <input name="name" required className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-indigo-500 transition-all font-mono text-sm" placeholder="IDENT_USER" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-2">Email Protocol</label>
                <input name="email" type="email" required className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-indigo-500 transition-all font-mono text-sm" placeholder="name@company.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-2">Transmission Message</label>
              <textarea name="message" required rows={5} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-indigo-500 transition-all resize-none font-mono text-sm" placeholder="Enter transmission data..." />
            </div>
            
            <button 
              type="submit" 
              disabled={status === "sending"}
              className="w-full py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-indigo-600 hover:text-white transition-all disabled:opacity-50 active:scale-95"
            >
              {status === "sending" ? "Processing..." : status === "success" ? "Received" : <>Initialize Send <Send className="w-4 h-4" /></>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
