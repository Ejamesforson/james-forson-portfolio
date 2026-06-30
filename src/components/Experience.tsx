"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { experience } from "@/data/portfolio";

export default function Experience() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-28 overflow-hidden diagonal-clip-reverse"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/ghana-work.jpg"
          alt="Ghana Health Service community outreach"
          fill
          className="object-cover object-center"
          quality={85}
        />
        <div className="absolute inset-0 section-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_50%,rgba(10,15,30,0.6),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_0%,rgba(0,212,255,0.1),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_100%_100%,rgba(124,58,237,0.15),transparent)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00D4FF]" />
            <span className="text-[#00D4FF] text-sm uppercase tracking-widest font-medium">
              Career
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00D4FF]" />
          </div>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-white leading-tight">
            Work <span className="text-gradient-teal">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-px" />

          <div className="flex flex-col gap-12">
            {experience.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={`${item.company}-${i}`}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.65, delay: i * 0.15 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] border-2 border-[#0A0F1E] z-10 mt-6 teal-glow" />

                  {/* Spacer for desktop alternating layout */}
                  <div className="hidden md:block md:w-[45%]" />

                  {/* Card */}
                  <div
                    className={`ml-10 md:ml-0 md:w-[45%] ${
                      isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                    }`}
                  >
                    <div className="glass rounded-2xl p-6 hover:teal-glow transition-all duration-300 group border border-white/5 hover:border-[#00D4FF]/20">
                      {/* Period badge */}
                      <div className="inline-flex items-center gap-2 glass-teal rounded-full px-3 py-1 text-[#00D4FF] text-xs font-medium mb-4">
                        <Calendar size={12} />
                        {item.period}
                      </div>

                      <h3 className="font-heading font-bold text-white text-lg leading-snug mb-2 group-hover:text-[#00D4FF] transition-colors">
                        {item.role}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="flex items-center gap-1.5 text-sm font-medium text-[#7C3AED]">
                          <Briefcase size={13} />
                          {item.company}
                        </span>
                        <span className="flex items-center gap-1.5 text-sm text-white/50">
                          <MapPin size={13} />
                          {item.location}
                        </span>
                      </div>

                      <ul className="flex flex-col gap-2">
                        {item.bullets.map((bullet, j) => (
                          <li
                            key={j}
                            className="flex items-start gap-2 text-sm text-white/70"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#00D4FF] shrink-0" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
