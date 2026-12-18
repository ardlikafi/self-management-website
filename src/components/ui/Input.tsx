import React from "react";
import { cn } from "../../lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] px-3.5 py-2 text-sm text-[#22211F] placeholder:text-[#8C857D] focus:outline-none focus:border-[#B65E44] focus:ring-2 focus:ring-[#B65E44]/15 transition-colors font-sans",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full rounded-xl bg-[#FFFDF9] border border-[#E4DDD3] px-3.5 py-2.5 text-sm text-[#22211F] placeholder:text-[#8C857D] focus:outline-none focus:border-[#B65E44] focus:ring-2 focus:ring-[#B65E44]/15 transition-colors font-sans",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
