"use client";

import { motion } from "framer-motion";

export default function OrganisasiPage() {
  const organisasi = [
    {
      name: "Imphen",
      description: "Sebuah komunitas di Facebook membahas seputar IT",
      avatar: "https://imphnen.dev/_next/image?url=%2Flogo.webp&w=1200&q=75",
    },
  ];

  return (
    <section id="organisasi" className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-[#00FFF7] mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Organisasi
      </motion.h2>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center">
        {organisasi.map((org, idx) => (
          <motion.div
            key={idx}
            className="bg-[#1F2937] p-6 rounded-xl shadow-lg border border-[#3B82F6] flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.3, duration: 0.6 }}
          >
            {/* Avatar */}
            <img
              src={org.avatar}
              alt={`${org.name} avatar`}
              className="w-28 h-28 rounded-full mb-4 object-cover border-2 border-[#00FFF7]"
            />

            {/* Name */}
            <h3 className="text-xl font-semibold text-white mb-2">{org.name}</h3>

            {/* Description */}
            <p className="text-[#D1D5DB] font-mono">{org.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
