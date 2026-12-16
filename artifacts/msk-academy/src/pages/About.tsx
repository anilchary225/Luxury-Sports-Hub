import React from "react";
import { Target, Activity, TrendingUp, Shield, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const VALUES = [
  { icon: <Target className="w-7 h-7" />, title: "Excellence", desc: "Every program and coach is held to the highest international standard of sports training." },
  { icon: <Shield className="w-7 h-7" />, title: "Integrity", desc: "We develop athletes of character - honest competitors and resilient individuals." },
  { icon: <Users className="w-7 h-7" />, title: "Inclusivity", desc: "Zenithh is for every aspiring athlete - regardless of fitness level or prior experience." },
  { icon: <Activity className="w-7 h-7" />, title: "Innovation", desc: "Combining science-backed conditioning and modern coaching methodologies for maximum performance." },
  { icon: <TrendingUp className="w-7 h-7" />, title: "Growth", desc: "Structured pathways from beginner to competitive level ensure measurable development." },
  { icon: <Award className="w-7 h-7" />, title: "Achievement", desc: "We celebrate every victory - from first rally completions to national championship podiums." }
];

const MILESTONES = [
  { year: "2024", title: "Vision Conceived", desc: "The blueprint for Hyderabad's most advanced multi-sport arena was finalized." },
  { year: "2025", title: "Infrastructure Development", desc: "Construction of the elite multi-sport facility began with international standards." },
  { year: "2026", title: "Zenithh Grand Opening", desc: "Officially launched from 2026, unveiling the most advanced athletic hub in Telangana." }
];

export default function About() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* ═══ PAGE HERO ═══ */}
      <section className="about-hero relative flex min-h-screen min-h-[100svh] items-center justify-center overflow-hidden bg-grain pt-24 pb-12">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/about-arena-generated.webp"
            alt="Zenithh Sports Arena"
            className="about-hero-background h-full w-full object-cover object-top"
            style={{ filter: "brightness(var(--hero-brightness))" }}
          />
          <div className="absolute inset-0 hero-contrast-scrim" />
          <div className="absolute inset-0 hero-bottom-fade" />
        </div>

        <div className="relative z-10 px-6 text-center">
          <motion.span initial={{ opacity: 0, translateY: "10px" }} animate={{ opacity: 1, translateY: 0 }} className="mb-6 block text-[10px] font-bold uppercase tracking-[0.5em] text-[var(--color-gold-primary)]">OUR LEGACY</motion.span>
          <motion.h1 initial={{ opacity: 0, translateY: "20px" }} animate={{ opacity: 1, translateY: 0 }} transition={{ delay: 0.1 }} className="mb-6 text-4xl font-black uppercase leading-[1.15] tracking-widest text-white md:text-5xl">
            <span className="block sm:inline">ELITE</span>
            <span className="mt-2 block italic text-[var(--color-gold-primary)] sm:mt-0 sm:ml-4 sm:inline">STORY</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, translateY: "20px" }} animate={{ opacity: 1, translateY: 0 }} transition={{ delay: 0.2 }} className="mx-auto max-w-2xl text-lg font-light leading-relaxed text-white/80">
            Empowering Hyderabad's Next Generation of Champions Since 2026. A New Era of Athletic Excellence.
          </motion.p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link to="/contact" className="btn-primary min-h-11 justify-center text-center">BOOK A TRIAL</Link>
            <Link to="/sports" className="btn-secondary min-h-11 justify-center text-center">EXPLORE SPORTS</Link>
          </div>
        </div>
      </section>
      {/* ═══ ABOUT INTRO ═══ */}
      <section className="py-40 bg-[var(--bg-primary)]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 relative group">
              <div className="premium-image-hover relative aspect-[4/3] overflow-hidden rounded-lg border border-[var(--border-light)]">
                <img loading="lazy" src="/images/about-interior.webp" alt="Zenithh Arena Interior" className="w-full h-full object-cover" />
                <div className="absolute top-8 left-8 bg-[var(--color-gold-primary)] text-[var(--text-inverse)] text-[10px] font-black uppercase tracking-[0.3em] px-5 py-3">EST. 2026</div>
              </div>
              <div className="absolute -top-6 -left-6 w-32 h-32 border-t border-l border-[var(--color-gold-primary)]/30 z-10 pointer-events-none" />
            </div>

            <div className="w-full lg:w-1/2">
              <span className="text-[var(--color-gold-primary)] font-bold tracking-[0.5em] uppercase text-[10px] block mb-6">PREMIER ACADEMY</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase  text-[var(--text-primary)] leading-[1.25] tracking-widest mb-6 md:mb-10">
                WE BUILD <span className="text-[var(--color-gold-primary)] italic">CHAMPIONS</span> <br /> WITH PRECISION
              </h2>
              <div className="w-20 h-[1px] bg-[var(--color-gold-primary)] mb-8 md:mb-12" />
              <div className="space-y-8 text-[var(--text-muted)] text-lg leading-relaxed font-light">
                <p>
                  Zenithh Sports Arena is an institution of athletic excellence. Founded in Hyderabad with a mission to create world-class infrastructure for serious athletes, schools, and colleges.
                </p>
                <p>
                  We offer 9 professionally coached sports disciplines under one roof - supported by national-level coaches and a structured development pathway from beginner to elite performance.
                </p>
              </div>
              <div className="mt-8 md:mt-16">
                <Link to="/contact" className="btn-primary">
                  PARTNER WITH US
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ═══ VALUES ═══ */}
      <section className="py-40 bg-[var(--bg-secondary)] border-y border-[var(--border-light)] relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 text-[var(--text-primary)] tracking-widest">
              CORE <span className="text-[var(--color-gold-primary)] italic">VALUES</span>
            </h2>
            <div className="w-20 h-[1px] bg-[var(--color-gold-primary)] mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {VALUES.map((val, i) => (
              <div key={i} className="p-6 md:p-12 border border-[var(--border-light)] bg-[var(--bg-primary)] hover:border-[var(--color-gold-primary)]/30 transition-all duration-500 group relative">
                <div className="text-[var(--color-gold-primary)] opacity-20 group-hover:opacity-100 mb-6 md:mb-8 transition-all duration-500 transform group-hover:scale-110 origin-left">{val.icon}</div>
                <h3 className="text-xl font-black uppercase tracking-widest text-[var(--text-primary)] mb-4">{val.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed font-light">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ═══ JOURNEY ═══ */}
      <section className="py-40 bg-[var(--bg-primary)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-32">
            <h2 className="text-3xl md:text-6xl font-black uppercase mb-6 text-[var(--text-primary)] tracking-widest leading-[1.2] md:leading-[1.1]">
              <span className="mb-3 block sm:mb-0 sm:inline">THE</span>{" "}<span className="block text-[var(--color-gold-primary)] italic sm:inline">JOURNEY</span>
            </h2>
          </div>

          <div className="relative mx-auto max-w-4xl">
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-10 left-8 top-10 z-0 w-px origin-top bg-[var(--color-gold-primary)]/70 sm:left-12"
            />
            {MILESTONES.map((m, i) => (
              <div key={i} className="relative z-10 mb-16 flex items-center gap-4 sm:mb-24 sm:gap-16 group">
                <div className="flex flex-col items-center flex-shrink-0">
                  <motion.div
                    initial={{ x: -24, scale: 0.94 }}
                    whileInView={{ x: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-16 w-16 items-center justify-center border border-[var(--color-gold-primary)] bg-[var(--bg-secondary)] text-xs font-black text-[var(--color-gold-primary)] sm:h-24 sm:w-24 sm:text-sm"
                  >{m.year}</motion.div>
                </div>
                <motion.div
                  initial={{ x: 28 }}
                  whileInView={{ x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.75, delay: i * 0.08 + 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="min-w-0 flex-1 break-words"
                >
                  <h4 className="mb-3 text-xl font-black uppercase leading-[1.25] tracking-widest text-[var(--text-primary)] sm:mb-6 sm:text-3xl">{m.title}</h4>
                  <p className="text-[var(--text-muted)] text-base sm:text-xl leading-relaxed font-light">{m.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ═══ CTA ═══ */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-gold-primary)]" />
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="mb-[48px] flex flex-col items-center gap-3 pt-0 pb-0 pl-0 pr-0 text-center text-[clamp(1.875rem,6vw,6rem)] font-black uppercase leading-none tracking-widest text-[var(--text-inverse)] md:mb-12">
            <span>JOIN THE</span>
            <span className="flex flex-col items-center gap-2 md:flex-row md:gap-6 md:whitespace-nowrap">
              <span>ZENITH</span>
              <span>ELITE</span>
            </span>
          </h2>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScxSW3CxICNVxvRtKCAJnJFk1FDjap4rkQ9vcBOS_fo0JJ9Gg/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-highlight"
          >
            REGISTER NOW
          </a>
        </div>
      </section>
    </div>
  );
}
