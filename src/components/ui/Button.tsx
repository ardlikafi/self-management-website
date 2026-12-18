import React from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "terracotta" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) => {
  const variantClasses = {
    primary: "bg-[#22211F] text-[#FFFDF9] hover:bg-[#363430] border border-transparent shadow-calm",
    terracotta: "bg-[#B65E44] text-[#FFFDF9] hover:bg-[#9F4F37] border border-transparent shadow-calm",
    secondary: "bg-[#F1ECE3] text-[#22211F] hover:bg-[#E7E0D3] border border-[#E4DDD3]",
    outline: "bg-[#FFFDF9] text-[#22211F] hover:bg-[#F1ECE3] border border-[#E4DDD3]",
    ghost: "bg-transparent text-[#655F59] hover:text-[#22211F] hover:bg-[#F1ECE3]/70 border border-transparent",
  };

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs rounded-lg",
    md: "px-4 py-2 text-sm rounded-xl",
    lg: "px-5 py-2.5 text-sm rounded-xl",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-sans font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B65E44]/40",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
