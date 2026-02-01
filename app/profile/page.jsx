"use client";

import { motion } from "framer-motion";

export default function ProfilePage() {
  return (
    <section
      id="profile"
      className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center"
    >
      {/* Nama */}
      <motion.h1
        className="text-4xl sm:text-5xl font-bold text-[#00FFF7] mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Farizi Ata daza
      </motion.h1>

      {/* Deskripsi */}
      <motion.p
        className="text-[#D1D5DB] text-lg sm:text-xl leading-relaxed mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Saya seorang{" "}
        <span className="text-[#00FFF7] font-semibold">Full Stack Developer</span>, namun fokus saya lebih ke arah{" "}
        <span className="text-[#00FFF7] font-semibold">backend</span>.  
        Berpengalaman membangun aplikasi yang scalable dan reliable,
         dan seorang suami vestia zeta.
      </motion.p>

      {/* Foto Profil */}
      <motion.div
        className="w-40 h-40 mx-auto rounded-full border-4 border-[#00FFF7] bg-[#1F2937] shadow-lg overflow-hidden"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <img
          src="/profile.jpg" // letakkan file foto di folder /public/profile.jpg
          alt="Farizi Ata daza"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
}
