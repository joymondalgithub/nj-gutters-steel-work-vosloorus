"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "down" | "left" | "up";
}

export function SectionReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: SectionRevealProps) {
  const prefersReduced = useReducedMotion();

  const initialOffset = prefersReduced
    ? { opacity: 1, x: 0, y: 0 }
    : direction === "left"
      ? { opacity: 0, x: -20, y: 0 }
      : direction === "down"
        ? { opacity: 0, x: 0, y: -20 }
        : { opacity: 0, x: 0, y: 22 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: prefersReduced ? 0.01 : 0.52,
        delay: prefersReduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CountUpMetricProps {
  target: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}

export function CountUpMetric({
  target,
  prefix = "",
  suffix = "",
  duration = 1.0,
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (!inView || prefersReduced) return;
    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, target, duration, prefersReduced]);

  return (
    <span ref={ref}>
      {prefix}
      {prefersReduced ? target : displayValue}
      {suffix}
    </span>
  );
}
