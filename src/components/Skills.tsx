"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import {
  BarChart3,
  Monitor,
  ShieldCheck,
  FileText,
  Brain,
} from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  BarChart3: <BarChart3 size={28} />,
  Monitor: <Monitor size={28} />,
  ShieldCheck: <ShieldCheck size={28} />,
  FileText: <FileText size={28} />,
  Brain: <Brain size={28} />,
};

const sizeClasses: Record<SkillCategory["size"], string> = {
  large: "col-span-2 row-span-2",
  medium: "col-span-2 row-span-1 sm:col-span-1",
  small: "col-span-1 row-span-1",
};

const gradients = [
  "from-[#00D4FF]/20 to-[#7C3AED]/10",
  "from-[#7C3AED]/20 to-[#00D4FF]/10",
  "from-[#00D4FF]/15 to-transparent",
  "from-[#7C3AED]/15 to-transparent",
  "from-[#0A9B8E]/15 to-[#00D4FF]/10",
];

export default function Skills() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={sectionRef} className="relative py-28 overflow-hidden diagonal-clip">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/skills-bg.jpg"
          alt="Community health team in Ghana"
          fill
          className="object-cover object-center"
          quality={85}
        />
        <div className="absolute inset-0 section-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(0,212,255,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_100%,rgba(124,58,237,0.2),transparent)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00D4FF]" />
            <span className="text-[#00D4FF] text-sm uppercase tracking-widest font-medium">
              Expertise
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00D4FF]" />
          </div>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-white leading-tight">
            Skills &{" "}
            <span className="text-gradient-purple">Capabilities</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            A multidisciplinary toolkit built across 15+ years spanning public
            health, data systems, and IT.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 auto-rows-min gap-4">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`${sizeClasses[cat.size]} glass rounded-2xl p-6 bg-gradient-to-br ${gradients[i]} hover:scale-[1.02] hover:teal-glow transition-all duration-300 group`}
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00D4FF]/20 to-[#7C3AED]/20 flex items-center justify-center text-[#00D4FF] mb-4 group-hover:scale-110 transition-transform">
                {iconMap[cat.icon]}
              </div>

              <h3 className="font-heading font-bold text-white text-lg mb-3">
                {cat.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs text-white/70 bg-white/5 border border-white/10 rounded-full px-3 py-1 hover:border-[#00D4FF]/40 hover:text-[#00D4FF] transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional info strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 glass-teal rounded-2xl p-6 flex flex-wrap gap-6 justify-center"
        >
          {[
            "Right to work in UK",
            "Fluent in English",
            "GDPR Compliant",
            "International Experience",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-sm text-white/80"
            >
              <span className="w-2 h-2 rounded-full bg-[#00D4FF]" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
