"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, message } = form;
    const subject = encodeURIComponent(
      `Portfolio Enquiry from ${name}`
    );
    const body = encodeURIComponent(
      `Hi James,\n\nMy name is ${name} (${email}).\n\n${message}\n\nBest regards,\n${name}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const fadeUp = (delay: number) => ({
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
  });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 overflow-hidden bg-[#0A0F1E]"
    >
      {/* Radial gradient decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_50%,rgba(124,58,237,0.2),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_100%_30%,rgba(0,212,255,0.12),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_30%_at_50%_100%,rgba(0,212,255,0.08),transparent)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#00D4FF]" />
            <span className="text-[#00D4FF] text-sm uppercase tracking-widest font-medium">
              Get In Touch
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#00D4FF]" />
          </div>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-white leading-tight mb-4">
            Let&apos;s <span className="text-gradient-teal">Connect</span>
          </h2>
          <p className="text-white/60 max-w-lg mx-auto">
            Open to data analytics, health informatics, and IT opportunities.
            Reach out — I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — contact info */}
          <motion.div
            variants={fadeUp(0.15)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="flex flex-col gap-6"
          >
            {/* Large email display */}
            <a
              href={`mailto:${personalInfo.email}`}
              className="group glass rounded-2xl p-8 flex flex-col gap-3 hover:teal-glow transition-all duration-300 border border-white/5 hover:border-[#00D4FF]/20"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00D4FF]/20 to-[#7C3AED]/20 flex items-center justify-center text-[#00D4FF]">
                <Mail size={28} />
              </div>
              <div>
                <p className="text-white/50 text-sm uppercase tracking-widest mb-1">
                  Email
                </p>
                <p className="font-heading font-bold text-xl text-white group-hover:text-[#00D4FF] transition-colors break-all">
                  {personalInfo.email}
                </p>
              </div>
            </a>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={`tel:${personalInfo.phone}`}
                className="group glass rounded-2xl p-6 flex flex-col gap-3 hover:teal-glow transition-all duration-300 border border-white/5 hover:border-[#00D4FF]/20"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7C3AED]/20 to-[#00D4FF]/20 flex items-center justify-center text-[#7C3AED]">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-1">
                    Phone
                  </p>
                  <p className="text-white text-sm font-medium group-hover:text-[#00D4FF] transition-colors">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>

              <div className="glass rounded-2xl p-6 flex flex-col gap-3 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D4FF]/20 to-[#7C3AED]/20 flex items-center justify-center text-[#00D4FF]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-1">
                    Location
                  </p>
                  <p className="text-white text-sm font-medium">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — contact form */}
          <motion.div
            variants={fadeUp(0.3)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 border border-white/5 flex flex-col gap-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-white/60 text-sm uppercase tracking-wider mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="James Smith"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#00D4FF] transition-colors text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-white/60 text-sm uppercase tracking-wider mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="james@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#00D4FF] transition-colors text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-white/60 text-sm uppercase tracking-wider mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  placeholder="Hi James, I'd like to discuss..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[#00D4FF] transition-colors text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="group flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#7C3AED] text-white font-semibold text-base hover:opacity-90 hover:scale-[1.02] transition-all duration-200 teal-glow mt-2"
              >
                {sent ? (
                  <>
                    <CheckCircle size={18} />
                    Opening Email Client…
                  </>
                ) : (
                  <>
                    <Send
                      size={18}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
