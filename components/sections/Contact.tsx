import { Mail, Phone, MapPin, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

const links = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/dhruvik-joshi",
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/Dhruvik1-a11y",
    href: profile.github,
    icon: Github,
  },
];

export default function Contact() {
  return (
    <SectionWrapper id="contact" className="border-t border-white/[0.05]">
      <Reveal>
        <Eyebrow>contact.sh</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Let&apos;s Work Together
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate">
          Open to frontend and full-stack opportunities. Reach out and
          I&apos;ll get back to you soon.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10 rounded-xl border border-white/[0.08] bg-panel p-6 sm:p-8">
          <p className="font-mono text-sm text-slate-dim">
            <span className="text-sage">$</span> ./contact.sh --location{" "}
            <span className="text-amber">&quot;{profile.location}&quot;</span>
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noreferrer noopener"
                    : undefined
                }
                className="group flex items-center justify-between rounded-lg border border-white/[0.06] bg-panel-raised px-4 py-3.5 transition-colors hover:border-amber/30"
              >
                <span className="flex items-center gap-3">
                  <link.icon size={17} className="shrink-0 text-circuit-soft" />
                  <span className="flex flex-col">
                    <span className="font-mono text-[11px] text-slate-dim">
                      {link.label}
                    </span>
                    <span className="text-sm text-ink">{link.value}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-slate-dim transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber"
                />
              </a>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-2 font-mono text-xs text-slate-dim">
            <MapPin size={13} />
            {profile.location}
          </div>
        </div>
      </Reveal>
    </SectionWrapper>
  );
}
