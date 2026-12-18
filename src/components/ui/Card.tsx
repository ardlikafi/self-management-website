import React from "react";
import { cn } from "../../lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "raised";
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card: React.FC<CardProps> = ({
  variant = "default",
  padding = "md",
  className,
  children,
  ...props
}) => {
  const bgClass = variant === "raised" ? "bg-[#F1ECE3]" : "bg-[#FFFDF9]";
  const padClass =
    padding === "none"
      ? ""
      : padding === "sm"
      ? "p-4"
      : padding === "lg"
      ? "p-6 sm:p-8"
      : "p-5 sm:p-6";

  return (
    <div
      className={cn(
        "rounded-2xl border border-[#E4DDD3] shadow-calm transition-colors",
        bgClass,
        padClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
