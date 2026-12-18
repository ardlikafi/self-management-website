import React from "react";

interface EditorialImagePlaceholderProps {
  aspectRatio?: "16:9" | "4:3" | "16:7" | "3:2";
  label?: string;
  className?: string;
  src?: string;
  alt?: string;
}

export const EditorialImagePlaceholder: React.FC<EditorialImagePlaceholderProps> = ({
  aspectRatio = "16:9",
  label,
  className = "",
  src,
  alt = "Editorial visual asset",
}) => {
  const getAspectClass = () => {
    switch (aspectRatio) {
      case "16:9":
        return "aspect-[16/9]";
      case "4:3":
        return "aspect-[4/3]";
      case "16:7":
        return "aspect-[16/7]";
      case "3:2":
        return "aspect-[3/2]";
      default:
        return "aspect-[16/9]";
    }
  };

  const displayLabel = label || `[ VISUAL PLACEHOLDER — ${aspectRatio} ]`;

  if (src) {
    return (
      <div className={`relative overflow-hidden rounded-[2px] border border-hairline-light ${getAspectClass()} ${className}`}>
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${getAspectClass()} rounded-[2px] border border-[#DDD8CE] bg-[#EAE5DB] bg-cream-grid overflow-hidden flex flex-col items-center justify-center p-4 select-none ${className}`}
    >
      {/* Corner crosshairs */}
      <span className="absolute top-2 left-2 text-[10px] text-neutral-400 font-sans font-light">+</span>
      <span className="absolute top-2 right-2 text-[10px] text-neutral-400 font-sans font-light">+</span>
      <span className="absolute bottom-2 left-2 text-[10px] text-neutral-400 font-sans font-light">+</span>
      <span className="absolute bottom-2 right-2 text-[10px] text-neutral-400 font-sans font-light">+</span>

      {/* Tiny architectural center frame */}
      <div className="flex flex-col items-center gap-1.5 text-center">
        <div className="w-6 h-6 border border-neutral-400/40 rounded-[1px] flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-[#EA580C] rotate-45" />
        </div>
        <span className="font-sans text-[11px] tracking-wider uppercase text-neutral-600 font-medium">
          {displayLabel}
        </span>
      </div>
    </div>
  );
};
