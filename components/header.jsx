"use client";

import React, { useEffect, useState } from "react";

const NAV_ITEMS = [
  { label: "Profile", href: "#profile" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [active, setActive] = useState("#profile");
  const [scrolled, setScrolled] = useState(false);

  // Smooth scroll handler
  const handleClick = (e, href) => {
    e.preventDefault();
    const section = document.querySelector(href);
    if (!section) return;

    const yOffset = -80; // offset untuk fixed header
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  // Highlight menu saat scroll
  useEffect(() => {
    const sections = NAV_ITEMS.map(item => document.querySelector(item.href));
    const onScroll = () => {
      const scrollPos = window.scrollY + 90; // 90 = offset header
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && scrollPos >= sections[i].offsetTop) {
          setActive(NAV_ITEMS[i].href);
          break;
        }
      }
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-sm bg-[#0B0F16]/70 border-b border-[#1F2937] transition-all ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-[#00FFF7] font-mono text-lg font-bold">izi</h1>

        <nav>
          <ul className="flex space-x-6">
            {NAV_ITEMS.map(item => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={e => handleClick(e, item.href)}
                  className={`font-mono transition-colors ${
                    active === item.href
                      ? "text-[#00FFF7] border-b-2 border-[#00FFF7]"
                      : "text-[#D1D5DB] hover:text-[#00FFF7]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
