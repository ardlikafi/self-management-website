import React from "react";
import { motion } from "framer-motion";

export interface JellyRadioOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface JellyRadioProps<T extends string> {
  options: JellyRadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function JellyRadio<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: JellyRadioProps<T>) {
  const selectedIndex = options.findIndex((o) => o.value === value);

  return (
    <div
      role="radiogroup"
      className={`flex flex-wrap items-center gap-2 select-none ${className}`}
    >
      {options.map((option, index) => {
        const isSelected = option.value === value;
        const offsetFromSelected = index - selectedIndex;
        const isNeighbor = Math.abs(offsetFromSelected) === 1;
        const nudgeX = isNeighbor ? (offsetFromSelected > 0 ? 3 : -3) : 0;

        return (
          <motion.button
            key={option.value}
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(option.value)}
            animate={{
              scale: isSelected ? [1, 1.06, 0.98, 1] : 1,
              x: isSelected ? 0 : [0, nudgeX, 0],
            }}
            transition={{
              scale: {
                duration: 0.3,
                times: [0, 0.45, 0.75, 1],
                ease: "easeOut",
              },
              x: {
                type: "spring",
                stiffness: 450,
                damping: 24,
              },
            }}
            whileHover={{ scale: isSelected ? 1 : 1.02 }}
            whileTap={{ scale: 0.97 }}
            className={`group relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-sans transition-colors duration-150 outline-none ${
              isSelected
                ? "bg-[#22211F] text-[#FFFDF9] font-semibold shadow-calm"
                : "bg-[#FFFDF9] border border-[#E4DDD3] text-[#655F59] hover:text-[#22211F] hover:border-[#D8CDBE]"
            }`}
          >
            {isSelected && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#B65E44] shrink-0" />
            )}
            <span className="whitespace-nowrap">{option.label}</span>
            {typeof option.count === "number" && (
              <span
                className={`text-[11px] ${
                  isSelected
                    ? "text-[#D8CDBE]"
                    : "text-[#8C857D] group-hover:text-[#655F59]"
                }`}
              >
                ({option.count})
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
