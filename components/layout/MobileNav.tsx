"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/lib/data";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b border-white/[0.06] bg-void/90 backdrop-blur-sm px-5 py-3">
        <div className="flex items-center gap-2.5">
          <div className="relative h-8 w-8 overflow-hidden rounded-md ring-1 ring-white/10">
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              sizes="32px"
              className="object-cover"
            />
          </div>
          <span className="font-display text-sm font-semibold text-ink">
            {profile.name}
          </span>
        </div>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open navigation menu"
          className="rounded-md p-2 text-slate hover:text-amber transition-colors"
        >
          <Menu size={22} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60"
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              className="fixed right-0 top-0 z-50 h-full w-[78%] max-w-xs bg-panel border-l border-white/[0.08] px-6 py-6"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-dim">
                  explorer
                </p>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="text-slate hover:text-amber transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <ul className="mt-6 space-y-1">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="block rounded-md px-3 py-2.5 font-mono text-sm text-slate hover:bg-white/[0.05] hover:text-amber transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
