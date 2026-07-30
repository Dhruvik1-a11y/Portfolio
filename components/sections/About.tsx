import { CheckCircle2 } from "lucide-react";
import { about } from "@/lib/data";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <SectionWrapper id="about">
      <Reveal>
        <Eyebrow>about.md</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          About Me
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal delay={0.05}>
          <p className="text-lg leading-relaxed text-ink text-balance">
            {about.intro}
          </p>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-slate">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-xl border border-white/[0.08] bg-panel p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-dim">
              strengths
            </p>
            <ul className="mt-4 space-y-3.5">
              {about.strengths.map((strength) => (
                <li key={strength} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-sage"
                  />
                  <span className="text-sm leading-relaxed text-slate">
                    {strength}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </SectionWrapper>
  );
}
