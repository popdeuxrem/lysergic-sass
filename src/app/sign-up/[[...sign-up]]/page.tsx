import { SignUp } from "@clerk/nextjs";
import { Terminal } from "lucide-react";

export default function SignUpPage() {
  return (
    <main className="bg-[#030303] min-h-screen flex flex-col items-center justify-center p-6 selection:bg-indigo-500/30">
      <div className="mb-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Terminal className="w-8 h-8 text-indigo-500" />
          <span className="text-2xl font-bold tracking-tighter uppercase italic text-white">
            LYSERGIC<span className="text-indigo-500 not-italic">.SYSTEMS</span>
          </span>
        </div>
        <p className="text-slate-500 font-mono text-[10px] uppercase tracking-[0.4em]">
          Node_Provisioning_Sequence_INIT
        </p>
      </div>

      <SignUp 
        appearance={{
          elements: {
            card: "bg-[#080808] border border-white/5 shadow-2xl rounded-[2rem]",
            headerTitle: "text-white font-bold tracking-tight uppercase",
            formButtonPrimary: "bg-white text-black hover:bg-indigo-600 hover:text-white font-bold uppercase tracking-widest text-xs py-4",
            formFieldInput: "bg-white/5 border-white/10 text-white focus:border-indigo-500",
            footerActionLink: "text-indigo-500 font-bold",
          }
        }}
      />
    </main>
  );
}
