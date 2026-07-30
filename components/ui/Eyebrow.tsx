type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`font-mono text-xs sm:text-sm text-amber tracking-wide ${className}`}
    >
      <span className="text-slate-dim">{"// "}</span>
      {children}
    </p>
  );
}
