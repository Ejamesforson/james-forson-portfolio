"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "@/data/portfolio";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            aria-label="James Forson home"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] flex items-center justify-center font-heading font-black text-white text-lg teal-glow group-hover:scale-110 transition-transform duration-200">
              JF
            </div>
            <span className="hidden sm:block font-heading font-bold text-white text-sm tracking-wider">
              {personalInfo.name.split(" ")[0]}{" "}
              <span className="text-[#00D4FF]">Forson</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-white/80 hover:text-[#00D4FF] text-sm font-medium tracking-wide transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a
              href={personalInfo.cvPath}
              download
              className="px-5 py-2 rounded-full border border-[#00D4FF] text-[#00D4FF] text-sm font-medium hover:bg-[#00D4FF] hover:text-[#0A0F1E] transition-all duration-200 tracking-wide"
            >
              Download CV
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white hover:text-[#00D4FF] transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 glass border-l border-white/10 md:hidden flex flex-col pt-20 px-8 pb-8"
            >
              <button
                onClick={closeMenu}
                className="absolute top-5 right-6 text-white/70 hover:text-white"
              >
                <X size={22} />
              </button>

              <div className="flex flex-col gap-6 mt-4">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="text-white/80 hover:text-[#00D4FF] text-lg font-medium tracking-wide transition-colors border-b border-white/10 pb-4"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <a
                  href={personalInfo.cvPath}
                  download
                  onClick={closeMenu}
                  className="mt-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white font-medium text-center hover:opacity-90 transition-opacity"
                >
                  Download CV
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
