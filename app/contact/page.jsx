"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <section
      id="contact"
      className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center"
    >
      {/* Judul */}
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-[#00FFF7] mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Contact Me
      </motion.h2>

      {/* Email */}
      <motion.div
        className="mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <p className="text-[#D1D5DB] text-lg sm:text-xl">
          Email:{" "}
          <a
            href="mailto:jojo@example.com"
            className="text-[#00FFF7] font-mono hover:underline"
          >
            {/* isi email */}
            
          </a>
        </p>
      </motion.div>

      {/* GitHub Accounts */}
      <motion.div
        className="flex flex-col sm:flex-row justify-center gap-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <a
          href="https://github.com/IzziVanSatoru"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1F2937] hover:bg-[#00FFF7] hover:text-black px-5 py-3 rounded-xl shadow-lg border border-[#3B82F6] font-mono transition-colors"
        >
          IzziVanSatoru
        </a>

        <a
          href="https://github.com/jojohyperbackend-hub"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1F2937] hover:bg-[#00FFF7] hover:text-black px-5 py-3 rounded-xl shadow-lg border border-[#3B82F6] font-mono transition-colors"
        >
          jojohyperbackend-hub
        </a>
      </motion.div>
    </section>
  );
}
