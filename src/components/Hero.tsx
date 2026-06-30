"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Download, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
}));

const DATA_LABELS = [
  "HR: 72 BPM",
  "KPI +18.4%",
  "Records: 1,247",
  "Data Quality: 98%",
  "Reports: 342",
];

function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (charIndex < current.length) {
            setDisplay(current.slice(0, charIndex + 1));
            setCharIndex((c) => c + 1);
          } else {
            setTimeout(() => setDeleting(true), pause);
          }
        } else {
          if (charIndex > 0) {
            setDisplay(current.slice(0, charIndex - 1));
            setCharIndex((c) => c - 1);
          } else {
            setDeleting(false);
            setWordIndex((w) => (w + 1) % words.length);
          }
        }
      },
      deleting ? speed / 2 : speed
    );
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  return display;
}

export default function Hero() {
  const typed = useTypewriter([
    "Data Analytics Professional",
    "Health Informatics Expert",
    "IT & Records Specialist",
    "Public Health Data Analyst",
  ]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Data analytics dashboard background"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
        <div className="absolute inset-0 section-overlay" />
        {/* Extra radial glow overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(124,58,237,0.3),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_70%,rgba(0,212,255,0.15),transparent)]" />
      </div>

      {/* Floating data particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-[#00D4FF]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              opacity: 0.4,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Floating data labels */}
        {DATA_LABELS.map((label, i) => (
          <motion.div
            key={label}
            className="absolute glass-teal rounded-lg px-3 py-1.5 text-[#00D4FF] text-xs font-mono font-medium whitespace-nowrap"
            style={{
              left: `${8 + i * 18}%`,
              top: `${15 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              opacity: [0.5, 0.9, 0.5],
            }}
            transition={{
              duration: 5 + i * 1.2,
              delay: i * 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {label}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass-teal rounded-full px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#00D4FF] animate-pulse" />
          <span className="text-[#00D4FF] text-sm font-medium tracking-widest uppercase">
            Available for Opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-heading font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-none tracking-tight mb-6"
        >
          {personalInfo.name.split(" ").map((word, i) => (
            <span
              key={i}
              className={i === 1 ? "text-gradient-teal block sm:inline" : ""}
            >
              {i === 1 ? " " : ""}
              {word}
              {i < personalInfo.name.split(" ").length - 1 && i !== 0
                ? " "
                : ""}
            </span>
          ))}
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="h-10 mb-4 flex items-center justify-center"
        >
          <p className="text-xl sm:text-2xl text-white/80 font-medium">
            <span className="text-[#00D4FF]">{typed}</span>
            <span className="animate-pulse text-[#00D4FF]">|</span>
          </p>
        </motion.div>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-white/50 text-sm tracking-widest uppercase mb-12"
        >
          📍 {personalInfo.location}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href={personalInfo.cvPath}
            download
            className="group flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white font-semibold text-base hover:opacity-90 hover:scale-105 transition-all duration-200 teal-glow"
          >
            <Download size={18} className="group-hover:animate-bounce" />
            Download CV
          </a>
          <a
            href="#contact"
            className="group flex items-center gap-3 px-8 py-4 rounded-full glass border border-[#00D4FF]/40 text-[#00D4FF] font-semibold text-base hover:bg-[#00D4FF]/10 hover:scale-105 transition-all duration-200"
          >
            <Mail size={18} />
            Contact Me
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="mt-16 flex justify-center gap-12 sm:gap-16"
        >
          {[
            { value: "15+", label: "Years" },
            { value: "4", label: "Roles" },
            { value: "2", label: "Countries" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading font-black text-3xl text-[#00D4FF]">
                {stat.value}
              </div>
              <div className="text-white/50 text-xs uppercase tracking-widest mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-[#00D4FF] transition-colors group"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
