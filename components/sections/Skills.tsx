import { skillGroups } from "@/lib/data";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";

const toneByKey: Record<string, "amber" | "circuit" | "sage"> = {
  frontend: "amber",
  backend: "circuit",
  core: "sage",
};

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="border-t border-white/[0.05]">
      <Reveal>
        <Eyebrow>skills.json</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Skills
        </h2>
      </Reveal>

      <div className="mt-10 rounded-xl border border-white/[0.08] bg-panel p-6 sm:p-8">
        <p className="font-mono text-sm text-slate-dim">{"{"}</p>
        <div className="mt-1 space-y-6 pl-4 sm:pl-6">
          {skillGroups.map((group, index) => (
            <Reveal key={group.key} delay={index * 0.08}>
              <div className="font-mono text-sm">
                <span className="text-circuit-soft">&quot;{group.key}&quot;</span>
                <span className="text-slate-dim">: [</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 pl-4 sm:pl-6">
                {group.items.map((skill) => (
                  <Tag key={skill} tone={toneByKey[group.key] ?? "neutral"}>
                    {skill}
                  </Tag>
                ))}
              </div>
              <p className="mt-3 font-mono text-sm text-slate-dim">
                ]{index < skillGroups.length - 1 ? "," : ""}
              </p>
              <p className="mt-1 pl-4 text-xs text-slate-dim/70 sm:pl-6">
                {"// "}
                {group.label}
              </p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 font-mono text-sm text-slate-dim">{"}"}</p>
      </div>
    </SectionWrapper>
  );
}
