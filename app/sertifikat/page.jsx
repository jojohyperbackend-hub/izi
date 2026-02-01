"use client";

import { motion } from "framer-motion";

export default function SertifikatPage() {
  return (
    <section
      id="sertifikat"
      className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center"
    >
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-[#00FFF7] mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Sertifikat
      </motion.h2>

      <motion.p
        className="text-[#D1D5DB] text-lg sm:text-xl font-mono text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Belum ada sertifikat yang ditambahkan.
      </motion.p>
    </section>
  );
}
