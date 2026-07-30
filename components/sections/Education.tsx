import { education } from "@/lib/data";
import SectionWrapper from "@/components/ui/SectionWrapper";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

export default function Education() {
  return (
    <SectionWrapper id="education" className="border-t border-white/[0.05]">
      <Reveal>
        <Eyebrow>education.yaml</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Education
        </h2>
      </Reveal>

      <div className="mt-10 space-y-0">
        {education.map((item, index) => (
          <Reveal key={item.degree} delay={index * 0.08}>
            <div className="relative flex gap-5 pb-10 last:pb-0">
              <div className="flex flex-col items-center">
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-amber bg-void" />
                {index < education.length - 1 && (
                  <span className="mt-1 w-px flex-1 bg-white/10" />
                )}
              </div>
              <div className="flex-1 rounded-xl border border-white/[0.08] bg-panel p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                      {item.degree}
                    </h3>
                    {item.institution && (
                      <p className="mt-1 text-sm text-slate">
                        {item.institution}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 rounded-md border border-amber/30 bg-amber/10 px-3 py-1.5 text-right">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-amber-soft">
                      {item.metricLabel}
                    </p>
                    <p className="font-mono text-sm font-medium text-amber">
                      {item.metricValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </SectionWrapper>
  );
}
