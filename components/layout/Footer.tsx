import { Github, Linkedin, Mail } from "lucide-react";
import { profile, navItems } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-content flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-ink">
            {profile.name}
          </p>
          <p className="mt-1 max-w-xs text-sm text-slate">
            {profile.role} · {profile.tagline}
          </p>
          <div className="mt-4 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="text-slate hover:text-amber transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="text-slate hover:text-amber transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Send an email"
              className="text-slate hover:text-amber transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <p className="font-mono text-xs uppercase tracking-wider text-slate-dim">
            index
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="font-mono text-sm text-slate hover:text-amber transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-10 max-w-content border-t border-white/[0.06] pt-6">
        <p className="font-mono text-xs text-slate-dim">
          © {year} {profile.name}. Built with Next.js, Tailwind CSS &amp;
          Framer Motion.
        </p>
      </div>
    </footer>
  );
}
