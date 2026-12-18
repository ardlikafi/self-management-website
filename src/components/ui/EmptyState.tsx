import React from "react";
import { cn } from "../../lib/utils";

interface EmptyStateProps {
  illustrationSrc?: string;
  illustrationAlt?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  illustrationSrc,
  illustrationAlt = "",
  title,
  description,
  action,
  className,
}) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-8 px-4 rounded-2xl bg-[#F8F6F1]/70 border border-dashed border-[#E4DDD3]",
        className
      )}
    >
      {illustrationSrc && (
        <img
          src={illustrationSrc}
          alt={illustrationAlt}
          className="w-44 h-auto mb-4 select-none rounded-2xl"
        />
      )}
      <h3 className="text-sm font-semibold text-[#22211F]">{title}</h3>
      {description && (
        <p className="mt-1 text-xs text-[#655F59] max-w-sm leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};
