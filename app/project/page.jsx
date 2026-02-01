"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ProjectPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const externalProjects = [
    { name: "Project Alpha", link: "https://alpha.example.com", description: "Website landing page untuk Alpha" },
    { name: "coffee-analyzer", link: "https://coffee-analyzer.vercel.app/", description: "Web aplikasi analisis biji coffee via RAG" },
    { name: "restorant-melin", link: "https://restorant-melin.vercel.app/", description: "Web aplikasi restoran" },
    { name: "campind Ai", link: "https://campmind-ai.vercel.app/", description: "Web aplikasi chatbot AI" },
    { name: "Aku-Angular", link: "https://aku-fullstack.vercel.app/", description: "Web aplikasi uji coba Angular" },
    { name: "Katalis AI", link: "https://katalis-ai-two.vercel.app/", description: "Web tool katalog berbasis AI" },
    { name: "Prez", link: "https://web-pzez.vercel.app/", description: "Web prez" },
  ];

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/router", { method: "GET" });
        if (!res.ok) throw new Error(`Failed to fetch API: ${res.status}`);
        const data = await res.json();
        if (data.success) setProjects(data.projects);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  return (
    <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <motion.h2 className="text-3xl sm:text-4xl font-bold text-[#00FFF7] mb-12 text-center"
        initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        Projects
      </motion.h2>

      {loading ? (
        <p className="text-center text-[#D1D5DB] font-mono">Loading projects...</p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((proj, idx) => (
            <motion.div key={idx} className="bg-[#1F2937] p-6 rounded-xl border border-[#3B82F6] hover:bg-[#00FFF7] hover:text-black transition-colors"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
              <h3 className="text-xl font-semibold text-white mb-2">{proj.name}</h3>
              <p className="text-[#D1D5DB] mb-4 text-sm">{proj.description}</p>
              <a href={proj.html_url} target="_blank" rel="noopener noreferrer"
                 className="mt-auto inline-block px-4 py-2 bg-[#00FFF7] text-black rounded font-mono text-sm hover:bg-[#1793D1]">
                 View Repo
              </a>
            </motion.div>
          ))}
        </div>
      )}

      <h3 className="text-2xl sm:text-3xl font-bold text-[#8B5CF6] mt-16 mb-8 text-center">Deployed Projects</h3>
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {externalProjects.map((proj, idx) => (
          <motion.a key={idx} href={proj.link} target="_blank" rel="noopener noreferrer"
            className="bg-[#1F2937] p-5 rounded-xl border border-[#3B82F6] hover:bg-[#00FFF7] hover:text-black transition-colors"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
            <h4 className="text-lg font-semibold">{proj.name}</h4>
            <p className="text-[#D1D5DB] text-sm mt-2">{proj.description}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
