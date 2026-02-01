"use client";

import { motion } from "framer-motion";

export default function AkademikPage() {
  const akademik = [
    {
      level: "SMK",
      school: "Rahasia / Secret",
      year: "",
    },
    {
      level: "Universitas",
      school: "Rahasia / Secret",
      year: "",
    },
  ];

  return (
    <section id="akademik" className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-[#00FFF7] mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Akademik
      </motion.h2>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {akademik.map((item, index) => (
          <motion.div
            key={index}
            className="bg-[#1F2937] p-6 rounded-xl shadow-lg border border-[#3B82F6]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.3, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-white mb-2">{item.level}</h3>
            <p className="text-[#D1D5DB] mb-1">{item.school}</p>
            <p className="text-[#8B5CF6] font-mono">{item.year || "—"}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
