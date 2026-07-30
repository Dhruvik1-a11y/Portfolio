"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden px-6 pt-24 sm:px-10 lg:px-16 lg:pt-0"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-fade bg-grid opacity-40"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 100%)",
        }}
      />

      <motion.div
        variants={prefersReducedMotion ? undefined : container}
        initial="hidden"
        animate="visible"
        className="mx-auto grid w-full max-w-content grid-cols-1 items-center gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-24"
      >
        <div className="order-2 lg:order-1">
          <motion.p
            variants={item}
            className="font-mono text-sm text-amber"
          >
            <span className="text-slate-dim">{"// "}</span>frontend_developer.tsx
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-ink text-balance sm:text-5xl lg:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-3 flex items-center gap-2 font-mono text-base text-slate sm:text-lg"
          >
            <span>{profile.role}</span>
            <span
              aria-hidden
              className="inline-block h-5 w-[2px] animate-blink bg-amber"
            />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate sm:text-lg"
          >
            Computer Science Engineering student with a current CPI of{" "}
            <span className="text-ink">{profile.cpi}</span>, building a
            strong foundation in front-end development and web technologies —
            eager to contribute clean, user-focused code to a professional
            development team.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-amber px-5 py-3 font-mono text-sm font-medium text-void transition-transform hover:-translate-y-0.5 hover:bg-amber-soft"
            >
              View Projects
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 px-5 py-3 font-mono text-sm font-medium text-ink transition-colors hover:border-amber/50 hover:text-amber"
            >
              Get In Touch
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-slate-dim"
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={13} /> {profile.location}
            </span>
            <span>{profile.university}</span>
            <span className="flex items-center gap-1.5 text-sage">
              <Sparkles size={13} /> open to opportunities
            </span>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
            <div className="absolute -inset-3 rounded-2xl border border-amber/25" />
            <span className="absolute -left-1.5 -top-1.5 h-4 w-4 border-l-2 border-t-2 border-amber" />
            <span className="absolute -right-1.5 -top-1.5 h-4 w-4 border-r-2 border-t-2 border-amber" />
            <span className="absolute -left-1.5 -bottom-1.5 h-4 w-4 border-b-2 border-l-2 border-amber" />
            <span className="absolute -right-1.5 -bottom-1.5 h-4 w-4 border-b-2 border-r-2 border-amber" />

            <div className="relative overflow-hidden rounded-xl bg-panel-raised">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={720}
                height={720}
                priority
                className="aspect-square w-full object-cover grayscale-[15%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/40 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-4 left-1/2 w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-lg border border-white/10 bg-panel/95 px-4 py-2 backdrop-blur-sm shadow-lg shadow-black/40">
              <p className="truncate font-mono text-[11px] text-slate">
                <span className="text-sage">$</span> status --available
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
