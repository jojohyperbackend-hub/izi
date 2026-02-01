"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Loading() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2; // kecepatan animasi boot
      });
    }, 50);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#0B0F16] flex flex-col justify-center items-center z-50">
      <motion.div
        className="text-white text-xl mb-6 font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Loading izi Portfolio...
      </motion.div>

      <div className="w-80 bg-[#1F2937] h-4 rounded overflow-hidden">
        <motion.div
          className="h-4 bg-[#00FFF7]"
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      <motion.div
        className="text-[#D1D5DB] mt-4 font-mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        {progress >= 100 ? "Welcome, Jojo Hyper" : "Initializing UI..."}
      </motion.div>
    </div>
  );
}
