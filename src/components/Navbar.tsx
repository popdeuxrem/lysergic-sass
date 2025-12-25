"use client";
import { UserButton, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";
import { Terminal } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-[100] bg-[#030303]/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Terminal className="w-5 h-5 text-indigo-500 group-hover:rotate-12 transition-transform" />
          <span className="font-bold tracking-tighter uppercase italic text-white">
            LYSERGIC<span className="text-indigo-500 not-italic">.SYSTEMS</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest">
          <Link href="/enterprise" className="text-slate-400 hover:text-white transition-colors">Enterprise</Link>
          <Link href="/pricing" className="text-slate-400 hover:text-white transition-colors">Pricing</Link>
          <Link href="/docs" className="text-slate-400 hover:text-white transition-colors">Docs</Link>
          
          <SignedOut>
            <Link href="/sign-in" className="px-4 py-2 bg-white text-black hover:bg-indigo-600 hover:text-white transition-all">
              Initialize
            </Link>
          </SignedOut>
          
          <SignedIn>
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-indigo-400 hover:text-white transition-colors">Dashboard</Link>
              <UserButton appearance={{ elements: { userButtonAvatarBox: "w-8 h-8 rounded-none border border-indigo-500" } }} />
            </div>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
}
