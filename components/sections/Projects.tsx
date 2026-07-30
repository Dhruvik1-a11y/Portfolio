"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projects, profile } from "@/lib/data";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="border-t border-white/[0.05]">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>projects/</Eyebrow>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              Projects
            </h2>
          </div>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-1.5 font-mono text-sm text-slate transition-colors hover:text-amber"
          >
            <Github size={16} />
            more on GitHub
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={(index % 2) * 0.08}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group h-full overflow-hidden rounded-xl border border-white/[0.08] bg-panel transition-colors hover:border-amber/30"
            >
              <div className="overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="aspect-[8/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Tag key={tech} tone="circuit">
                      {tech}
                    </Tag>
                  ))}
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
