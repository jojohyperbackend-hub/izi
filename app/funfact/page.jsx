"use client";

import { motion } from "framer-motion";

export default function FunFactPage() {
  const funFacts = [
    "Suka anime romance",
    "Suka Vestia Zeta",
  ];

  return (
    <section id="funfact" className="max-w-5xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-[#00FFF7] mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Fun Fact
      </motion.h2>

      <div className="flex flex-col gap-6 sm:gap-8">
        {funFacts.map((fact, idx) => (
          <motion.div
            key={idx}
            className="bg-[#1F2937] p-5 rounded-xl shadow-md border border-[#3B82F6] text-white font-mono text-center text-lg sm:text-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.3, duration: 0.6 }}
          >
            {fact}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
