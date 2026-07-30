"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  FileCode2,
  FileText,
  Braces,
  FolderGit2,
  GraduationCap,
  ScrollText,
  Terminal,
  Github,
  Linkedin,
} from "lucide-react";
import { navItems, profile } from "@/lib/data";
import { useActiveSection } from "@/hooks/useActiveSection";

const iconMap: Record<string, React.ElementType> = {
  "hero.tsx": FileCode2,
  "about.md": FileText,
  "skills.json": Braces,
  "projects/": FolderGit2,
  "education.yaml": GraduationCap,
  "certifications.log": ScrollText,
  "contact.sh": Terminal,
};

export default function SideNav() {
  const activeId = useActiveSection(navItems.map((item) => item.id));

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[260px] flex-col border-r border-white/[0.06] bg-panel/80 backdrop-blur-sm z-40">
      <div className="flex items-center gap-3 px-6 py-6 border-b border-white/[0.06]">
        <div className="relative h-10 w-10 overflow-hidden rounded-md ring-1 ring-white/10">
          <Image
            src={profile.photo}
            alt={profile.name}
            fill
            sizes="40px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-ink">
            {profile.name}
          </p>
          <span className="flex items-center gap-1.5 text-[11px] font-mono text-sage">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sage" />
            </span>
            open to work
          </span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5">
        <p className="px-3 pb-2 font-mono text-[11px] uppercase tracking-wider text-slate-dim">
          explorer
        </p>
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = iconMap[item.label] ?? FileCode2;
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="relative flex items-center gap-2.5 rounded-md px-3 py-2 font-mono text-[13px] transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidenav-active"
                      className="absolute inset-0 rounded-md bg-white/[0.06] ring-1 ring-amber/30"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  <Icon
                    size={15}
                    className={`relative z-10 shrink-0 ${
                      isActive ? "text-amber" : "text-slate-dim"
                    }`}
                  />
                  <span
                    className={`relative z-10 ${
                      isActive ? "text-ink" : "text-slate"
                    }`}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-white/[0.06] px-6 py-5">
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="text-slate hover:text-amber transition-colors"
          >
            <Github size={17} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            className="text-slate hover:text-amber transition-colors"
          >
            <Linkedin size={17} />
          </a>
        </div>
        <p className="mt-3 font-mono text-[11px] text-slate-dim">
          CPI {profile.cpi} · {profile.location}
        </p>
      </div>
    </aside>
  );
}
