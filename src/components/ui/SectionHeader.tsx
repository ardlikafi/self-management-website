import React from "react";
import { cn } from "../../lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  action,
  className,
}) => {
  return (
    <div className={cn("flex flex-col sm:flex-row sm:items-end justify-between gap-4", className)}>
      <div className="space-y-1">
        {eyebrow && (
          <div className="flex items-center gap-2 text-xs font-medium text-[#B65E44] tracking-wide">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B65E44]" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h1 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#22211F]">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-[#655F59] max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
