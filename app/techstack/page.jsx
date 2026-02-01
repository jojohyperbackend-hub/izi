"use client";

import { motion } from "framer-motion";

// Contoh icon bisa diganti dengan img/svg sebenarnya
const techStack = [
  { name: "Next.js", icon: "https://cdn.worldvectorlogo.com/logos/nextjs-2.svg" },
  { name: "Supabase", icon: "/Supabase.svg" },
  { name: "Firebase Oauth", icon: "https://cdn.worldvectorlogo.com/logos/firebase-1.svg" },
  { name: "MariaDB / MySQL", icon: "https://cdn.worldvectorlogo.com/logos/mariadb.svg" },
  { name: "Golang", icon: "https://cdn.worldvectorlogo.com/logos/gopher.svg" },
  { name: "Postman", icon: "https://cdn.worldvectorlogo.com/logos/postman.svg" },
  { name: "GIT Bash", icon: "https://cdn.worldvectorlogo.com/logos/git-icon.svg" },
  { name: "PHP", icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUXbDN6MjKqhEQLKobn2Ffg4goxiTe6xptfw&s" },
];

export default function TechStackPage() {
  return (
    <section id="techstack" className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-[#00FFF7] mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Tech Stack
      </motion.h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">
        {techStack.map((tech, idx) => (
          <motion.div
            key={idx}
            className="bg-[#1F2937] p-6 rounded-xl shadow-lg border border-[#3B82F6] flex flex-col items-center justify-center w-40 h-40 hover:bg-[#00FFF7] hover:text-black transition-colors"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
          >
            <img src={tech.icon} alt={tech.name} className="w-16 h-16 mb-4 object-contain" />
            <p className="text-white font-mono text-center">{tech.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
