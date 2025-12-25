"use client";
import { Terminal, Copy, ChevronRight, BookOpen, Code2, Shield, Zap } from "lucide-react";
import { useState } from "react";

const CodeBlock = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group bg-[#080808] border border-white/10 rounded-xl overflow-hidden my-6">
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Protocol_Input</span>
        <button onClick={copyToClipboard} className="text-slate-500 hover:text-white transition-colors">
          {copied ? <span className="text-[10px] text-emerald-500">COPIED</span> : <Copy className="w-3 h-3" />}
        </button>
      </div>
      <pre className="p-6 text-sm font-mono text-indigo-300 overflow-x-auto">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default function DocsPage() {
  return (
    <main className="bg-[#030303] text-white min-h-screen pt-44 pb-32 px-6 font-sans">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[250px_1fr] gap-16">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="hidden lg:block space-y-8">
          <div>
            <h4 className="text-[10px] font-mono text-indigo-500 font-bold uppercase tracking-[0.3em] mb-6">Introduction</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="text-white font-bold flex items-center gap-2"><ChevronRight className="w-4 h-4 text-indigo-500" /> Getting Started</li>
              <li className="hover:text-white transition-colors cursor-pointer">Architecture Overview</li>
              <li className="hover:text-white transition-colors cursor-pointer">Authentication</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-[0.3em] mb-6">Endpoints</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li className="hover:text-white transition-colors cursor-pointer">/mesh/provision</li>
              <li className="hover:text-white transition-colors cursor-pointer">/neural/compute</li>
              <li className="hover:text-white transition-colors cursor-pointer">/data/telemetry</li>
            </ul>
          </div>
        </aside>

        {/* CONTENT */}
        <section className="max-w-3xl">
          <div className="flex items-center gap-3 mb-8">
            <BookOpen className="w-6 h-6 text-indigo-500" />
            <h1 className="text-4xl font-bold tracking-tighter uppercase italic text-white">Getting <span className="text-indigo-500 not-italic">Started</span></h1>
          </div>

          <p className="text-slate-400 text-lg leading-relaxed mb-10 font-medium">
            To interface with the Lysergic Systems Neural Mesh, you must first initialize a secure node environment. Our API uses non-custodial handshakes to ensure total data sovereignty.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-12">
            <div className="p-6 border border-white/5 bg-white/[0.01] rounded-2xl">
              <Shield className="w-5 h-5 text-indigo-500 mb-4" />
              <h5 className="text-xs font-bold uppercase mb-2">Secure</h5>
              <p className="text-[10px] text-slate-500 leading-normal">Zero-storage policy for third-party credentials.</p>
            </div>
            <div className="p-6 border border-white/5 bg-white/[0.01] rounded-2xl">
              <Zap className="w-5 h-5 text-indigo-500 mb-4" />
              <h5 className="text-xs font-bold uppercase mb-2">Fast</h5>
              <p className="text-[10px] text-slate-500 leading-normal">Sub-12ms latency across global edge nodes.</p>
            </div>
            <div className="p-6 border border-white/5 bg-white/[0.01] rounded-2xl">
              <Code2 className="w-5 h-5 text-indigo-500 mb-4" />
              <h5 className="text-xs font-bold uppercase mb-2">Modular</h5>
              <p className="text-[10px] text-slate-500 leading-normal">Extensible API hooks for any workflow.</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-slate-500" /> Initializing the Mesh
          </h2>
          <p className="text-slate-400 mb-6 italic text-sm">
            Execute the following protocol to generate your transient access token.
          </p>

          <CodeBlock code={`curl -X POST https://api.lysergic.systems/v1/ingress \\
  -H "Authorization: Bearer YOUR_SECRET_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "protocol": "neural_mesh",
    "region": "us-east-1",
    "nodes": 4
  }'`} />

          <div className="p-6 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Note: Handshake Logic</h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Tokens generated via the Ingress endpoint are transient. They exist only for the duration of the operational session and are never archived in our central registry.
            </p>
          </div>
        </section>

      </div>
    </main>
  );
}
