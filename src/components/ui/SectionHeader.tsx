import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: ReactNode;
  italic: ReactNode;
  /** Keep the title and its italic part on one line instead of two. */
  singleLine?: boolean;
  className?: string;
}

/** Serif title whose second part is italic; two lines unless singleLine is set. */
export function SectionHeader({ title, italic, singleLine = false, className = "" }: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-6 ${className}`}>
      <h2 className="display-title text-5xl md:text-6xl text-heading">
        {title}
        {singleLine ? " " : <br />}
        <em>{italic}</em>
      </h2>
    </div>
  );
}
