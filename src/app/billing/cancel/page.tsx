import Link from "next/link";

export default function BillingCancel() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white px-6 font-sans">
      <div className="max-w-lg text-center border border-white/5 bg-white/[0.01] p-12 rounded-[3rem]">
        <h1 className="text-3xl font-bold mb-4">Transaction Aborted</h1>
        <p className="text-slate-500 mb-8 font-mono text-xs">
          No charges were applied. Connection to payment gateway closed securely.
        </p>
        <Link href="/pricing" className="text-indigo-400 hover:text-indigo-300 font-bold uppercase tracking-widest text-[10px]">
          Retry Secure Initialization
        </Link>
      </div>
    </main>
  );
}
