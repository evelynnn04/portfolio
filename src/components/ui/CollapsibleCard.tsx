import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface CollapsibleCardProps {
  /** Always-visible top part of the card; clicking it toggles the body. */
  header: ReactNode;
  /** Content shown when expanded. Without it the card is a plain, non-collapsible card. */
  children?: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

/** Light pink glass card whose body slides open and shut when the header is clicked. */
export function CollapsibleCard({ header, children, defaultOpen = false, className = "" }: CollapsibleCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();

  if (!children) {
    return <div className={`glass-card rounded-3xl p-6 md:p-8 ${className}`}>{header}</div>;
  }

  return (
    <div className={`glass-card rounded-3xl ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="group w-full text-left p-6 md:p-8 flex items-start gap-4 cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-deep"
      >
        <div className="flex-1 min-w-0">{header}</div>

        <span className="btn-circle-outline mt-0.5">
          <ChevronDown
            size={16}
            className={`transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      {/* Collapsible body: animates height via grid rows */}
      <div
        id={panelId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        inert={!isOpen}
      >
        <div className="overflow-hidden">
          <div className="px-6 md:px-8 pb-6 md:pb-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
