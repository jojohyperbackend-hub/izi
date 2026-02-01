"use client";

import { motion } from "framer-motion";

export default function Footer() {
  // Bisa ditambah GitHub username dari env
  const githubAccounts = [
    { username: process.env.GITHUB_USERNAME_1, url: `https://github.com/${process.env.GITHUB_USERNAME_1}` },
    { username: process.env.GITHUB_USERNAME_2, url: `https://github.com/${process.env.GITHUB_USERNAME_2}` },
  ];

  return (
    <footer className="bg-[#0B0F16] text-white py-6 flex justify-center gap-8 border-t border-[#1F2937]">
      {githubAccounts.map((account, idx) => (
        <motion.a
          key={idx}
          href={account.url}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded hover:bg-[#00FFF7] hover:text-black transition-colors font-mono"
          whileHover={{ scale: 1.1 }}
        >
          {account.username}
        </motion.a>
      ))}
    </footer>
  );
}
