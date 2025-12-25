"use client";
import { useEffect } from "react";
import { AlertTriangle, RefreshCcw, Home } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to your internal monitoring system
    console.error("Neural System Exception:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#030303] flex items-center justify-center px-6 text-center">
      <div className="max-w-md w-full glass p-10 rounded-[2.5rem] border-red-500/20 shadow-2xl shadow-red-500/5">
        <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        
        <h2 className="text-2xl font-bold text-white uppercase tracking-tighter italic mb-3">
          System <span className="text-red-500 not-italic">Exception</span>
        </h2>
        
        <p className="text-slate-400 text-sm mb-8 leading-relaxed">
          The neural pathway encountered an unexpected obstruction. Protocol requires a manual node reset or return to terminal.
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={() => reset()}
            className="w-full py-4 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-slate-200 transition-all active:scale-95"
          >
            <RefreshCcw className="w-4 h-4" /> Reset Node
          </button>
          
          <Link
            href="/"
            className="w-full py-4 bg-white/5 text-white font-bold rounded-2xl flex items-center justify-center gap-2 border border-white/10 hover:bg-white/10 transition-all"
          >
            <Home className="w-4 h-4" /> Return to Terminal
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5">
          <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">
            Error Digest: {error.digest || "CORE_SYNC_FAILURE"}
          </p>
        </div>
      </div>
    </div>
  );
}
