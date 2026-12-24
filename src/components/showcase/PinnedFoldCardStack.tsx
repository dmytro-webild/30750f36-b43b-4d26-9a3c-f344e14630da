"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Media from "@/components/kit/Media";
import { holdWebildReady } from "@/components/kit/webildReady";

gsap.registerPlugin(ScrollTrigger, CustomEase);

export type FoldCardItem = {
  id?: string;
  title?: string;
  label?: string;
  badge?: string;
  number?: string;
  description: string;
  tags?: string[];
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

const TONES = [
  "bg-card text-card-foreground border-foreground/15 shadow-2xl",
  "bg-tint-1 text-foreground border-foreground/15 shadow-2xl",
  "bg-tint-2 text-foreground border-foreground/15 shadow-2xl",
];

type PinnedFoldCardStackProps = {
  title?: string;
  description?: string;
  badge?: string;
  items: FoldCardItem[];
  ariaLabel?: string;
  className?: string;
};

const settings = {
  scroll: { perCard: 90, scrub: 0.5, overlap: 0.22, stagger: 0.012, ease: "0.455,0.03,0.515,0.955" },
  stack: { perspective: 21, offset: 8, depth: -32 },
  exit: { lift: -100, tilt: 14 },
  title: { shift: -80, tilt: 32 },
  content: { shift: -40, tilt: 32 },
  stackedLayout: { maxWidth: 880 },
  mobile: { maxWidth: 767, pinOffset: 70, perspective: 104 },
};

export default function PinnedFoldCardStack({
  title = "Dealership Platform Tools",
  description = "One record from first request to closeout. Explore the core modules that accelerate commercial furniture operations.",
  badge = "[ DEALERSHIP PLATFORM TOOLS ]",
  items,
  ariaLabel,
  className = "",
}: PinnedFoldCardStackProps) {
  const rootRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const runway = runwayRef.current;
    const stack = stackRef.current;
    if (!root || !runway || !stack || reduce) return;

    const release = holdWebildReady();
    const cards = [...root.querySelectorAll<HTMLElement>("[data-card]")];
    if (cards.length === 0) {
      release();
      return;
    }

    let ease: string | gsap.EaseFunction;
    try {
      ease = CustomEase.create("pinned-fold-card-stack", settings.scroll.ease);
    } catch {
      ease = "power2.out";
    }

    let context: gsap.Context | undefined;
    let resizeFrame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const mobile = () => window.innerWidth <= settings.mobile.maxWidth;
    const stackedLayout = () => window.innerWidth <= settings.stackedLayout.maxWidth;
    const perspective = () =>
      mobile() ? settings.mobile.perspective : (settings.stack.perspective / 100) * window.innerWidth;
    const pinOffset = () =>
      mobile() ? settings.mobile.pinOffset : Math.max(20, (window.innerHeight - stack.offsetHeight) / 2);
    const runwayHeight = () => cards.length * (settings.scroll.perCard / 100) * window.innerHeight;
    const restPose = (slot: number) => ({
      yPercent: settings.stack.offset * slot,
      z: settings.stack.depth * slot,
    });

    const build = () => {
      context?.revert();
      context = gsap.context(() => {
        runway.style.height = `${Math.round(runwayHeight())}px`;
        stack.style.perspective = `${Math.round(perspective())}px`;

        cards.forEach((card, index) => {
          gsap.set(card, {
            zIndex: cards.length - index,
            ...restPose(index),
          });
        });

        const timeline = gsap.timeline({
          defaults: { duration: 1, ease },
          scrollTrigger: {
            trigger: runway,
            start: () => `top top+=${Math.round(pinOffset())}`,
            end: "bottom top",
            pin: stack,
            pinSpacing: false,
            scrub: settings.scroll.scrub > 0 ? settings.scroll.scrub : true,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, index) => {
          timeline.to(
            card,
            {
              y: () => (settings.exit.lift / 100) * window.innerHeight,
              rotationX: settings.exit.tilt,
              opacity: index === cards.length - 1 ? 1 : 0.2,
            },
            index > 0 ? `-=${settings.scroll.overlap}` : 0
          );

          const recent = timeline.recent();
          const start = recent && typeof recent !== "function" ? recent.startTime() : 0;

          if (!stackedLayout()) {
            const titleEls = card.querySelectorAll("[data-card-title]");
            const contentEls = card.querySelectorAll("[data-card-content]");
            if (titleEls.length) {
              timeline.to(titleEls, { y: settings.title.shift, rotationX: settings.title.tilt }, start);
            }
            if (contentEls.length) {
              timeline.to(contentEls, { y: settings.content.shift, rotationX: settings.content.tilt }, start);
            }
          }

          for (let behind = index + 1; behind < cards.length; behind += 1) {
            timeline.to(
              cards[behind],
              restPose(behind - index - 1),
              start + settings.scroll.stagger * (behind - index)
            );
          }
        });
      }, root);

      ScrollTrigger.refresh();
      release();
    };

    const onResize = () => {
      if (width === window.innerWidth && height === window.innerHeight) return;
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        width = window.innerWidth;
        height = window.innerHeight;
        build();
      });
    };

    build();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(resizeFrame);
      context?.revert();
      runway.style.height = "";
      stack.style.perspective = "";
    };
  }, [items, reduce]);

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel ?? title}
      className={`relative w-full bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      {/* Header */}
      {(title || badge) && (
        <header className="mx-auto mb-12 flex w-[var(--container)] flex-col items-center text-center md:mb-16">
          {badge && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/85 px-3.5 py-1.5 font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground backdrop-blur-md shadow-sm">
              <span className="size-2 rounded-full bg-primary inline-block" />
              <span>{badge}</span>
            </div>
          )}
          {title && (
            <h2 className="m-0 text-balance text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-semibold leading-[var(--heading-leading)] tracking-[var(--heading-tracking)]">
              {title}
            </h2>
          )}
          {description && (
            <p className="m-0 mt-3 max-w-[54ch] text-pretty text-[length:var(--text-body-lg)] text-muted-foreground font-medium leading-[1.5]">
              {description}
            </p>
          )}
        </header>
      )}

      {/* Fold Card Stack Runway */}
      <div ref={runwayRef} className="relative">
        <div ref={stackRef} className="relative mx-auto w-[var(--container)]">
          {items.map((item, i) => (
            <article
              key={item.id ?? `${item.imageSrc}-${i}`}
              data-card
              className={`${reduce && i > 0 ? "mt-6" : ""} ${
                reduce || i === 0 ? "relative" : "absolute left-0 top-0"
              } ${
                TONES[i % TONES.length]
              } flex w-full flex-col gap-5 overflow-hidden rounded-[var(--radius-card)] p-6 md:p-8 [backface-visibility:hidden] min-[880px]:grid min-[880px]:h-[min(78svh,40rem)] min-[880px]:min-h-[32rem] min-[880px]:grid-cols-[2fr_3fr] min-[880px]:gap-8 min-[880px]:p-10 border border-foreground/15 shadow-2xl`}
            >
              {/* Card Left Details */}
              <div className="flex min-w-0 flex-col justify-between gap-6">
                <div className="flex items-center justify-between">
                  <p className="m-0 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    {item.number ?? `${String(i + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`}
                  </p>
                  {item.badge && (
                    <span className="rounded-full border border-foreground/20 bg-foreground/5 px-3 py-1 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-primary">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  <h3
                    data-card-title
                    className="m-0 text-balance text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold leading-[1.08] tracking-[var(--heading-tracking)] text-foreground"
                  >
                    {item.title ?? item.label ?? `Module ${i + 1}`}
                  </h3>
                  <p
                    data-card-content
                    className="m-0 max-w-md text-pretty text-[length:var(--text-body)] text-muted-foreground leading-relaxed font-sans font-medium"
                  >
                    {item.description}
                  </p>
                </div>

                {/* Tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-foreground/15 bg-foreground/5 px-3 py-1 font-mono text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Explore button */}
                <div className="pt-2">
                  <a href={item.href ?? "#contact-arch-window"} className="btn-primary inline-flex items-center gap-2">
                    <span className="btn-label">Explore Module</span>
                  </a>
                </div>
              </div>

              {/* Card Right Media */}
              <div
                aria-hidden="true"
                className="relative h-full min-h-0 min-w-0 flex-none overflow-hidden rounded-[calc(var(--radius-image)-0.5rem)] bg-black/60 max-[879px]:h-60 md:max-[879px]:h-80 border border-foreground/15 shadow-lg"
              >
                <Media
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.title ?? ""}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top rounded-[calc(var(--radius-image)-0.5rem)]"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

