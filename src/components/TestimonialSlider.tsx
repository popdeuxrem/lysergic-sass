"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquareText } from "lucide-react";

const testimonials = [
  {
    quote: "Lysergic Systems transformed our content pipeline. We saw a 40% efficiency gain in the first quarter.",
    author: "Dr. Evelyn Reed",
    title: "Chief Innovation Officer, Quantum Labs",
    logo: "QUANTUM_LABS",
  },
  {
    quote: "The modularity is a game-changer. We seamlessly integrated their tools into our existing infrastructure.",
    author: "Marcus Aurelius",
    title: "Head of Digital Ops, Aurelius AI",
    logo: "AURELIUS_AI",
  },
  {
    quote: "Unparalleled support and rock-solid performance. Our autonomous agents run flawlessly.",
    author: "Samantha X",
    title: "Lead Systems Architect, Project AXON",
    logo: "PROJECT_AXON",
  },
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 8000); // Change testimonial every 8 seconds
    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="relative w-full max-w-4xl mx-auto rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-10 min-h-[300px] flex items-center justify-center text-center">
      <MessageSquareText className="absolute top-10 left-10 text-indigo-500/10 w-24 h-24" />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <p className="text-2xl md:text-3xl font-bold italic mb-8 max-w-2xl mx-auto leading-relaxed">
            &ldquo;{currentTestimonial.quote}&rdquo;
          </p>
          <div className="space-y-2">
            <p className="font-semibold text-white/90">{currentTestimonial.author}</p>
            <p className="text-sm text-slate-500">{currentTestimonial.title}</p>
            <p className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 opacity-60 mt-2">
              {currentTestimonial.logo}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
