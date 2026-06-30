"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { MapPin, Mail, Phone, Globe } from "lucide-react";
import { personalInfo, stats } from "@/data/portfolio";

function CounterStat({
  value,
  label,
  delay,
}: {
  value: string;
  label: string;
  delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <div className="font-heading font-black text-4xl md:text-5xl text-gradient-teal">
        {value}
      </div>
      <div className="text-white/60 text-sm uppercase tracking-widest mt-2">
        {label}
      </div>
    </motion.div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: i * 0.15 },
    }),
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 overflow-hidden diagonal-clip-reverse"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/about-bg.jpg"
          alt="Professional analytics workspace"
          fill
          className="object-cover object-center"
          quality={85}
        />
        <div className="absolute inset-0 section-overlay" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_0%_50%,rgba(124,58,237,0.25),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_100%_30%,rgba(0,212,255,0.12),transparent)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex items-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-gradient-to-r from-[#00D4FF] to-transparent" />
          <span className="text-[#00D4FF] text-sm uppercase tracking-widest font-medium">
            About Me
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — asymmetric image frame */}
          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="relative"
          >
            {/* Decorative border frame */}
            <div className="absolute -top-4 -left-4 w-2/3 h-2/3 border border-[#00D4FF]/30 rounded-3xl" />
            <div className="absolute -bottom-4 -right-4 w-2/3 h-2/3 border border-[#7C3AED]/30 rounded-3xl" />

            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] max-w-md mx-auto teal-glow">
              <Image
                src="/images/about-bg.jpg"
                alt="James Forson — Data Analytics Professional"
                fill
                className="object-cover object-top"
                quality={90}
              />
              {/* Gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -right-6 top-1/4 glass-teal rounded-2xl px-4 py-3 text-center"
            >
              <div className="font-heading font-black text-2xl text-[#00D4FF]">
                15+
              </div>
              <div className="text-white/70 text-xs uppercase tracking-wider">
                Years Exp.
              </div>
            </motion.div>
          </motion.div>

          {/* Right — content */}
          <div className="flex flex-col gap-6">
            <motion.h2
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="font-heading font-black text-4xl md:text-5xl text-white leading-tight"
            >
              Turning Data Into{" "}
              <span className="text-gradient-teal">Decisions</span>
            </motion.h2>

            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="glass rounded-2xl p-6 border-l-2 border-[#00D4FF]"
            >
              <p className="text-white/80 leading-relaxed text-base">
                {personalInfo.profile}
              </p>
            </motion.div>

            {/* Contact info chips */}
            <motion.div
              custom={4}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="flex flex-wrap gap-3"
            >
              {[
                {
                  icon: <MapPin size={14} />,
                  text: personalInfo.location,
                },
                {
                  icon: <Mail size={14} />,
                  text: personalInfo.email,
                  href: `mailto:${personalInfo.email}`,
                },
                {
                  icon: <Phone size={14} />,
                  text: personalInfo.phone,
                  href: `tel:${personalInfo.phone}`,
                },
                {
                  icon: <Globe size={14} />,
                  text: "UK & Ghana Experience",
                },
              ].map(({ icon, text, href }) => {
                const Comp = href ? "a" : "div";
                return (
                  <Comp
                    key={text}
                    {...(href ? { href } : {})}
                    className="flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-white/70 hover:text-[#00D4FF] transition-colors cursor-default"
                  >
                    <span className="text-[#00D4FF]">{icon}</span>
                    {text}
                  </Comp>
                );
              })}
            </motion.div>

            {/* Stats */}
            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="grid grid-cols-3 gap-4 mt-4"
            >
              {stats.map((stat, i) => (
                <CounterStat
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  delay={i * 0.15}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
