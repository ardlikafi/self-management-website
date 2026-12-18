import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, HTMLMotionProps } from "framer-motion";

/**
 * 1. Top Scroll Progress Indicator Bar (2px #EA580C)
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-[72px] inset-x-0 h-[2.5px] bg-[#EA580C] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
};

/**
 * 2. Masked Editorial Headline Reveal
 * Slid cleanly upward out of an overflow-hidden wrapper
 */
interface TextRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
}

export const TextReveal: React.FC<TextRevealProps> = ({
  children,
  className = "",
  delay = 0,
  as: Component = "div",
}) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "110%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.22, 1, 0.36, 1], // luxury editorial ease
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * 3. Scroll-Linked Parallax & Scale Visual Frame
 * Scales smoothly from 0.94 -> 1 and inner graphic glides -25px -> 25px on scroll
 */
interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  scaleRange?: [number, number];
  yRange?: [number, number];
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  className = "",
  scaleRange = [0.94, 1],
  yRange = [-25, 25],
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleRange[0], 1, scaleRange[0]]);
  const smoothScale = useSpring(scale, { stiffness: 300, damping: 30 });
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const smoothY = useSpring(y, { stiffness: 300, damping: 30 });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ scale: smoothScale }} className="w-full h-full">
        <motion.div style={{ y: smoothY }} className="w-full h-full">
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
};

/**
 * 4. Staggered Cascade Reveal
 */
interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = "",
  staggerDelay = 0.06,
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * 5. Page Transition Wrapper
 * Buttery smooth vertical lift & opacity crossfade
 */
export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col justify-between"
    >
      {children}
    </motion.div>
  );
};
