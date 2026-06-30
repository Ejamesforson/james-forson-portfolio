"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import { education } from "@/data/portfolio";

export default function Education() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-28 overflow-hidden diagonal-clip"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/education-bg.jpg"
          alt="University library with research analytics"
          fill
          className="object-cover object-center"
          quality={85}
        />
        <div className="absolute inset-0 section-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,rgba(124,58,237,0.2),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_0%_50%,rgba(0,212,255,0.1),transparent)]" />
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
              Academic
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00D4FF]" />
          </div>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-white leading-tight">
            Education &{" "}
            <span className="text-gradient-purple">Qualifications</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto">
            Continuous learning across health, data, and technology — from West
            Africa to Scotland.
          </p>
        </motion.div>

        {/* Horizontal scroll on desktop, stacked on mobile */}
        <div className="relative">
          {/* Desktop: horizontal scroll */}
          <div className="hidden md:flex gap-6 overflow-x-auto pb-6 scrollbar-thin snap-x snap-mandatory">
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="snap-start shrink-0 w-72 glass rounded-2xl p-6 flex flex-col gap-4 hover:scale-105 hover:purple-glow transition-all duration-300 group"
              >
                {/* Gradient top bar */}
                <div
                  className={`h-1 rounded-full bg-gradient-to-r ${edu.gradient} w-full`}
                />

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#00D4FF]/20 flex items-center justify-center text-[#7C3AED] group-hover:text-[#00D4FF] transition-colors">
                  <GraduationCap size={24} />
                </div>

                {/* Content */}
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="font-heading font-bold text-white text-base leading-snug group-hover:text-gradient-teal transition-all">
                    {edu.degree}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {edu.institution}
                  </p>
                </div>

                {/* Date */}
                <div className="flex items-center gap-2 text-[#00D4FF] text-xs font-medium">
                  <Calendar size={12} />
                  {edu.period}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile: stacked cards */}
          <div className="md:hidden flex flex-col gap-4">
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="glass rounded-2xl p-5 flex gap-4 items-start"
              >
                <div
                  className={`w-1 self-stretch rounded-full bg-gradient-to-b ${edu.gradient} shrink-0`}
                />
                <div className="flex flex-col gap-1.5 flex-1">
                  <h3 className="font-heading font-bold text-white text-base leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-white/60 text-sm">{edu.institution}</p>
                  <div className="flex items-center gap-1.5 text-[#00D4FF] text-xs mt-1">
                    <Calendar size={11} />
                    {edu.period}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
