"use client";

import { motion } from "framer-motion";
import { Globe, Link, ExternalLink, Heart } from "lucide-react";
import { personalInfo, navLinks } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#05080F] border-t border-white/5 py-12 overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center md:items-start gap-2"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] flex items-center justify-center font-heading font-black text-white text-sm">
                JF
              </div>
              <span className="font-heading font-bold text-white">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-white/40 text-sm text-center md:text-left">
              {personalInfo.title}
            </p>
          </motion.div>

          {/* Nav links */}
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/50 hover:text-[#00D4FF] text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>

          {/* Social icons placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-4"
          >
            {[
              { icon: <Link size={18} />, label: "LinkedIn" },
              { icon: <Globe size={18} />, label: "GitHub" },
              { icon: <ExternalLink size={18} />, label: "Portfolio" },
            ].map(({ icon, label }) => (
              <button
                key={label}
                aria-label={label}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/50 hover:text-[#00D4FF] hover:border-[#00D4FF]/40 transition-all duration-200 border border-white/10"
              >
                {icon}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Divider */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs text-center sm:text-left">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <p className="text-white/30 text-xs flex items-center gap-1.5">
            Built with{" "}
            <Heart
              size={11}
              className="text-[#7C3AED] fill-[#7C3AED]"
            />{" "}
            using Next.js &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
