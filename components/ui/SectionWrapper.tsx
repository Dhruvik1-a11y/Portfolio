import { ReactNode } from "react";

type SectionWrapperProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

export default function SectionWrapper({
  id,
  children,
  className = "",
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 px-6 sm:px-10 lg:px-16 py-20 sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-content">{children}</div>
    </section>
  );
}
