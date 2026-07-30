import { BadgeCheck } from "lucide-react";
import { certifications } from "@/lib/data";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" className="border-t border-white/[0.05]">
      <Reveal>
        <Eyebrow>certifications.log</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Certifications
        </h2>
      </Reveal>

      <div className="mt-10 overflow-hidden rounded-xl border border-white/[0.08] bg-panel">
        {certifications.map((cert, index) => (
          <Reveal key={cert.title} delay={index * 0.06}>
            <div
              className={`flex items-center gap-4 px-5 py-4 sm:px-6 ${
                index < certifications.length - 1
                  ? "border-b border-white/[0.06]"
                  : ""
              }`}
            >
              <span className="font-mono text-xs text-slate-dim">
                [{String(index + 1).padStart(2, "0")}]
              </span>
              <BadgeCheck size={18} className="shrink-0 text-sage" />
              <p className="text-sm text-ink sm:text-base">{cert.title}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
