"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ScrollRuler from "@/components/kit/ScrollRuler";
import { MotionMedia } from "@/components/kit/Media";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import "./markerReveal.css";

export type CurvedModuleItem = {
  id: string;
  title: string;
  badge?: string;
  subtitle?: string;
  description: string;
  tags?: string[];
  imageSrc: string;
  videoSrc?: string;
  href?: string;
};

type CurvedProjectReelProps = {
  items?: CurvedModuleItem[];
  label?: string;
  ariaLabel?: string;
  runway?: number;
  sectionId?: string;
};

const DEFAULT_MODULES: CurvedModuleItem[] = [
  {
    id: "dashboard",
    title: "The Dashboard",
    badge: "[ PIPELINE OVERVIEW ]",
    subtitle: "See the entire pipeline without asking for an update.",
    description:
      "The dashboard turns project activity into an ownership view—what is moving, what is stuck and what needs attention.",
    tags: ["Pipeline Overview", "Project Activity", "Ownership View"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175053-lc2b98wj.png?_wi=2",
    href: "#contact-arch-window",
  },
  {
    id: "rfp-intake",
    title: "01 RFP Intake",
    badge: "[ BID INGESTION & SPECS ]",
    subtitle: "Scope is extracted, gaps are surfaced and RFI questions are created.",
    description:
      "Scope is extracted, gaps are surfaced and RFI questions are created before the project gets re-keyed into another file.",
    tags: ["RFP Extraction", "RFI Questions", "Vendor Reachout"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175055-t7gunvlm.png?_wi=2",
    href: "#contact-arch-window",
  },
  {
    id: "concept-canvas",
    title: "02 Concept Canvas",
    badge: "[ 2D & 3D SPACE PLANNER ]",
    subtitle: "Real-Time Spatial Layout & Proposal Co-Design.",
    description:
      "Collaborate on early-stage commercial space planning, furniture layout options, and visual client proposals on a shared canvas.",
    tags: ["Space Planning", "Layout Concepts", "Visual Proposals"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
    href: "#contact-arch-window",
  },
];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export default function CurvedProjectReel({
  items = DEFAULT_MODULES,
  label = "[ DEALERSHIP PLATFORM TOOLS ]",
  ariaLabel = "Dealership Platform Tools",
  runway = 70,
  sectionId = "services",
}: CurvedProjectReelProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [fractionalActive, setFractionalActive] = useState(0);
  const progressRef = useRef(0);
  const activeRef = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || items.length === 0) return;

    let animationFrameId: number;
    let targetF = 0;
    let currentF = 0;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? clamp01(-rect.top / total) : 0;
      targetF = p * (items.length - 1);
      progressRef.current = items.length > 1 ? p : 0;
    };

    const tick = () => {
      currentF += (targetF - currentF) * 0.15;
      if (Math.abs(targetF - currentF) < 0.001) {
        currentF = targetF;
      }

      setFractionalActive(currentF);
      const rounded = Math.min(items.length - 1, Math.max(0, Math.round(currentF)));
      activeRef.current = rounded;
      setActive((prev) => (prev !== rounded ? rounded : prev));

      animationFrameId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();
    animationFrameId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [items.length]);

  const rulerLabels = useMemo(
    () =>
      items.map((item) =>
        item.title.length > 24 ? `${item.title.slice(0, 23).trimEnd()}…` : item.title
      ),
    [items]
  );

  const activeModule = items[Math.min(active, items.length - 1)];
  if (!activeModule) return null;

  const scrollToModule = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const total = Math.max(section.offsetHeight - window.innerHeight, 1);
    const fraction = items.length > 1 ? index / (items.length - 1) : 0;
    window.scrollTo({
      top: sectionTop + fraction * total,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      data-section={sectionId}
      data-scene
      className="marker-reveal relative bg-background text-foreground overflow-hidden"
      style={{ height: `${Math.max(items.length * runway, 110)}svh` }}
      aria-label={ariaLabel || label}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden flex flex-col justify-between">
        {/* Subtle Ambient Radial Glow Backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_35%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

        {/* Top Bar Header Navigation / Labels */}
        <div className="relative z-20 flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8 pointer-events-none">
          {label && (
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/85 px-3.5 py-1.5 text-xs font-mono font-medium text-foreground backdrop-blur-md shadow-sm">
              <span className="size-2 rounded-full bg-primary animate-pulse" />
              <span>{label}</span>
            </div>
          )}

          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/85 px-3.5 py-1.5 text-xs font-mono font-medium text-foreground backdrop-blur-md shadow-sm">
            <span>
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Main Content Layout: 3D Curved Reel on Left, Content Details on Right */}
        <div className="relative z-10 grid h-full w-full grid-cols-1 items-center px-4 md:grid-cols-12 md:gap-8 md:px-10 lg:px-14">
          
          {/* Scroll Ruler Sidebar (Left Edge Desktop) */}
          <ScrollRuler
            sectionRef={sectionRef}
            labels={rulerLabels}
            progressRef={progressRef}
            activeRef={activeRef}
            className="hidden lg:flex scroll-ruler--inline [--scroll-ruler-color:var(--foreground)]! [--scroll-ruler-accent:var(--primary)]! [&_.scroll-ruler\_\_label]:[font-family:var(--font-mono)]!"
          />

          {/* 3D Curved Reel Card Stage */}
          <div className="relative flex h-[40vh] sm:h-[48vh] md:h-[62vh] w-full items-center justify-center md:col-span-7 lg:col-span-7">
            <div
              className="relative h-full w-full max-w-2xl flex items-center justify-center"
              style={{ perspective: "1200px" }}
            >
              {items.map((item, index) => {
                const diff = index - fractionalActive;
                const absDiff = Math.abs(diff);
                const isVisible = absDiff < 3.2;

                if (!isVisible) return null;

                // 3D Arc math positioning
                const rotateY = diff * -16; // Curves cards along Y axis
                const rotateX = diff * 2.5; // Subtle pitch
                const translateX = diff * 52; // Offset horizontally
                const translateY = diff * 18; // Offset vertically
                const translateZ = -absDiff * 110; // Depth setback
                const scale = Math.max(0.45, 1 - absDiff * 0.12);
                const opacity = Math.max(0, 1 - absDiff * 0.38);
                const isCurrent = index === active;

                return (
                  <motion.div
                    key={item.id}
                    onClick={() => scrollToModule(index)}
                    style={{
                      transform: `translate3d(${translateX}px, ${translateY}px, ${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
                      opacity,
                      zIndex: 100 - Math.round(absDiff * 10),
                      transformStyle: "preserve-3d",
                    }}
                    className={`absolute aspect-[16/10] w-[90%] sm:w-[82%] md:w-[86%] max-w-xl cursor-pointer overflow-hidden rounded-[var(--radius-card)] border transition-shadow duration-300 ${
                      isCurrent
                        ? "border-primary/60 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,255,255,0.1)] ring-1 ring-primary/40 bg-card"
                        : "border-foreground/15 bg-card/90 opacity-70 hover:opacity-100 shadow-xl"
                    }`}
                  >
                    <div className="relative h-full w-full overflow-hidden bg-black/90">
                      <MotionMedia
                        src={item.imageSrc}
                        alt={item.title}
                        className="h-full w-full object-cover object-top"
                      />
                      {/* Subtle Top & Bottom Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

                      {/* Card Header Badge on Image */}
                      <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between">
                        {item.badge && (
                          <span className="rounded-full bg-background/80 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono font-medium text-foreground/90 border border-foreground/10">
                            {item.badge}
                          </span>
                        )}
                        <span className="rounded-full bg-primary/90 text-primary-foreground px-2 py-0.5 text-[10px] font-mono font-bold">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Title Bar inside card footer */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
                        <p className="font-heading font-semibold text-xs sm:text-sm text-foreground truncate max-w-[80%]">
                          {item.title}
                        </p>
                        <span className="size-6 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-foreground shrink-0">
                          <ExternalLink className="size-3" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Active Module Text Details Panel (Right Side Desktop) */}
          <div className="relative z-20 flex flex-col justify-center gap-4 py-4 md:col-span-5 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-foreground/15 bg-card/80 p-6 md:p-8 backdrop-blur-md shadow-2xl"
              >
                {activeModule.badge && (
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-primary uppercase tracking-[var(--label-tracking)]">
                    <span className="size-1.5 rounded-full bg-primary" />
                    {activeModule.badge}
                  </span>
                )}

                <h3 className="text-[length:var(--text-h2)] font-heading font-semibold text-foreground leading-tight tracking-tight">
                  {activeModule.title}
                </h3>

                {activeModule.subtitle && (
                  <p className="font-mono text-xs md:text-sm text-foreground/80 font-medium">
                    {activeModule.subtitle}
                  </p>
                )}

                {activeModule.description && (
                  <p className="text-sm md:text-base text-muted-foreground font-sans leading-relaxed">
                    {activeModule.description}
                  </p>
                )}

                {activeModule.tags && activeModule.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeModule.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-border bg-tint-1 px-3 py-1 text-xs font-mono font-medium text-foreground/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {activeModule.href && (
                  <div className="pt-3 flex items-center gap-4">
                    <a
                      href={activeModule.href}
                      className="btn-primary"
                    >
                      <span>Explore Feature</span>
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Mobile / Tablet Next & Prev Controls */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToModule(Math.max(0, active - 1))}
                disabled={active === 0}
                aria-label="Previous module"
                className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/15 bg-background/80 text-foreground transition-all hover:bg-foreground/10 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToModule(Math.min(items.length - 1, active + 1))}
                disabled={active === items.length - 1}
                aria-label="Next module"
                className="inline-flex size-9 items-center justify-center rounded-full border border-foreground/15 bg-background/80 text-foreground transition-all hover:bg-foreground/10 disabled:opacity-30 disabled:pointer-events-none"
              >
                <ChevronRight className="size-4" />
              </button>
              <span className="font-mono text-xs text-muted-foreground pl-2">
                Scroll or tap arrows to navigate
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar Spacer */}
        <div className="px-6 pb-6 md:px-10 md:pb-8" />
      </div>
    </section>
  );
}
