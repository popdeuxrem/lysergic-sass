"use client";
import { useState } from "react";
import { MessageSquare, X, Send, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Neural Core connection established. How can I assist with your deployment today?" }
  ]);

  return (
    <div className="fixed bottom-8 left-8 z-[250]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: "bottom left" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-6 w-[350px] h-[500px] glass bg-[#080808] border-indigo-500/20 rounded-[2rem] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 bg-indigo-600/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-tighter">Neural Core</div>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[8px] text-green-500 font-bold uppercase">Operational</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            {/* Chat Feed */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 font-mono text-[11px]">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "bot" ? "justify-start" : "justify-end"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl ${m.role === "bot" ? "bg-white/5 text-indigo-300 border border-white/5" : "bg-indigo-600 text-white"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 bg-black/40 border-t border-white/5">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type message..." 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-500 hover:text-indigo-400">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-indigo-500/40 relative"
      >
        <AnimatePresence mode="wait">
          {isOpen ? <X key="x" /> : <MessageSquare key="m" />}
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 border-4 border-[#030303] rounded-full" />
        )}
      </motion.button>
    </div>
  );
}
