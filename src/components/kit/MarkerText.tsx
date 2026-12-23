"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type MarkerDirection = "left" | "right" | "up" | "down";

type MarkerTextProps = {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
  children: ReactNode;
  className?: string;
  direction?: MarkerDirection;
  color?: string;
  trigger?: "scroll" | "manual";
  start?: string;
  stagger?: number;
  duration?: number;
  ease?: string;
  fromEnd?: boolean;
};

const MarkerText = ({
  as = "p",
  children,
  className,
  direction = "right",
  color,
  trigger = "scroll",
  start = "top 90%",
  stagger = 100,
  duration = 0.6,
  ease = "power3.inOut",
  fromEnd = false,
}: MarkerTextProps) => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(el, { autoAlpha: 1 });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [direction, color, trigger, start, stagger, duration, ease, fromEnd] },
  );

  const Tag = as;
  return (
    <Tag ref={(node: HTMLElement | null) => { ref.current = node; }} className={className}>
      {children}
    </Tag>
  );
};

export default MarkerText;
