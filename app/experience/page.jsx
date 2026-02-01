"use client";

import { motion } from "framer-motion";

export default function ExperiencePage() {
  const experiences = [
    {
      title: "Data Entry",
      company: "Universitas Terbuka",
      period: "Agu 2025 - Nov 2025 · 4 bln",
      location: "Pondok Cabe",
      description: `Responsible for digitizing physical archive documents into digital formats using the faculty’s internal system. 
Performed data entry tasks in Microsoft Excel, including organizing and labeling digital files for efficient access and retrieval. 
Focused on maintaining high data accuracy, improving workflow efficiency, and ensuring document confidentiality throughout the digitization process.`,
    },
    {
      title: "Scroll Facebook",
      company: "Imphen",
      period: "Okt 2025 - Saat ini · 5 bln",
      location: "-",
      description: `Aktif berpartisipasi dalam riset mendalam tentang hubungan antara niat ngoding dan kebiasaan scroll media sosial.
Berpengalaman dalam:
- Membuka VSCode selama 1–2 menit sebelum akhirnya berpindah ke Facebook selama 60 menit.
- Mengembangkan kemampuan multitasking antara “buka tab coding” dan “scroll timeline”.
- Menjaga stabilitas motivasi ngoding hingga laptop mati sendiri.

Fokus utama: menemukan keseimbangan sempurna antara produktivitas dan kemalasan kreatif. Bisa sawer Vestia Zeta tanpa kepikiran push repos maupun buka VSCode.`,
    },
    {
      title: "Hackathon Developer",
      company: "Imphen",
      period: "Des 2025 · 1 bln",
      location: "-",
      description: `Mengembangkan project web berbasis AI bernama Katalis AI dalam Hackathon IMPHNEN x Kolosal.ai bersama tim Cat Lovers.
Bertanggung jawab sebagai developer dalam pengembangan aplikasi web hingga tahap deployment sebagai prototype fungsional.`,
    },
  ];

  return (
    <section id="experience" className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-[#00FFF7] mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Experience
      </motion.h2>

      <div className="flex flex-col gap-8">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            className="bg-[#1F2937] p-6 rounded-xl shadow-lg border border-[#3B82F6]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                <p className="text-[#D1D5DB] font-mono">{exp.company}</p>
              </div>
              <div className="text-[#8B5CF6] font-mono mt-2 sm:mt-0">
                <p>{exp.period}</p>
                {exp.location !== "-" && <p>{exp.location}</p>}
              </div>
            </div>

            {/* Description */}
            <p className="text-[#D1D5DB] whitespace-pre-line">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
