type TagProps = {
  children: React.ReactNode;
  tone?: "amber" | "circuit" | "sage" | "neutral";
};

const toneMap: Record<NonNullable<TagProps["tone"]>, string> = {
  amber: "border-amber/40 text-amber-soft bg-amber/10",
  circuit: "border-circuit/40 text-circuit-soft bg-circuit/10",
  sage: "border-sage/40 text-sage-soft bg-sage/10",
  neutral: "border-slate-dim/50 text-slate bg-white/[0.03]",
};

export default function Tag({ children, tone = "neutral" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs sm:text-[13px] font-mono ${toneMap[tone]}`}
    >
      {children}
    </span>
  );
}
