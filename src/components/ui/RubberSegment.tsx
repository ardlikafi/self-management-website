import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface RubberSegmentProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function RubberSegment<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: RubberSegmentProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [thumbStyle, setThumbStyle] = useState({ left: 0, width: 0, scaleX: 1 });
  const prevIndexRef = useRef(options.findIndex((o) => o.value === value));

  const activeIndex = options.findIndex((o) => o.value === value);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const buttons = container.querySelectorAll<HTMLButtonElement>("[data-segment-btn]");
    const targetBtn = buttons[activeIndex];
    if (!targetBtn) return;

    const containerRect = container.getBoundingClientRect();
    const btnRect = targetBtn.getBoundingClientRect();

    const newLeft = btnRect.left - containerRect.left;
    const newWidth = btnRect.width;

    const prevIndex = prevIndexRef.current;
    const distance = Math.abs(activeIndex - prevIndex);
    const stretch = distance > 0 ? 1 + Math.min(distance * 0.16, 0.35) : 1;

    setThumbStyle({
      left: newLeft,
      width: newWidth,
      scaleX: stretch,
    });

    prevIndexRef.current = activeIndex;
  }, [activeIndex, options]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (activeIndex + 1) % options.length;
      onChange(options[nextIdx].value);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIdx = (activeIndex - 1 + options.length) % options.length;
      onChange(options[prevIdx].value);
    }
  };

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="tablist"
      aria-label="Horizon Roadmap"
      className={`relative inline-flex items-center p-1.5 rounded-2xl bg-[#F1ECE3] border border-[#E4DDD3] select-none outline-none focus-visible:ring-2 focus-visible:ring-[#B65E44]/40 overflow-x-auto max-w-full ${className}`}
    >
      {/* Elastic Rubber Thumb */}
      <motion.div
        className="absolute top-1.5 bottom-1.5 rounded-xl bg-[#FFFDF9] shadow-calm border border-[#E4DDD3]"
        initial={false}
        animate={{
          left: thumbStyle.left,
          width: thumbStyle.width,
          scaleX: [thumbStyle.scaleX, 0.95, 1.02, 1],
        }}
        transition={{
          left: { type: "spring", stiffness: 450, damping: 32 },
          width: { type: "spring", stiffness: 450, damping: 32 },
          scaleX: { duration: 0.35, ease: "easeOut" },
        }}
        style={{
          transformOrigin:
            activeIndex >= prevIndexRef.current ? "left center" : "right center",
        }}
      />

      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            data-segment-btn
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={`relative z-10 px-4 py-2 text-xs sm:text-sm font-sans whitespace-nowrap transition-colors duration-150 outline-none ${
              isActive
                ? "text-[#22211F] font-semibold"
                : "text-[#655F59] hover:text-[#22211F]"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
