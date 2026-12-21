import { Fragment, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutBlurStatementVideoProps = {
  title?: string;
  curveLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  playLabel?: string;
  pauseLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const AboutBlurStatementVideo = ({
  title = "WHY BUILD IT, WHEN YOU CAN BUY IT",
  curveLabel = "About the platform",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/0b691fa6-16dd-45c2-a52a-8e22e5e6bd29.webp",
  imageAlt = "Contract Furniture Dealership Workflow Platform Interface",
  videoSrc,
  playLabel = "Play overview",
  pauseLabel = "Pause overview",
  ariaLabel,
  className,
}: AboutBlurStatementVideoProps) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(titleRef, { once: true, margin: "0px 0px -10% 0px" });
  const shown = reduce || inView;
  const words = title.split(/\s+/).filter(Boolean);

  const grow = useScroll({ target: mediaRef, offset: ["start end", "start start"] });
  const clipPath = useTransform(grow.scrollYProgress, (p) => {
    const a = 1 - clamp01(p);
    return `inset(0% calc((100% - var(--container)) / 2 * ${a}) ${a * 22}% calc((100% - var(--container)) / 2 * ${a}) round calc(var(--radius-image) * ${a}))`;
  });

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background pb-[var(--section-space)] text-foreground [:has(>&)]:bg-transparent!", className)}
    >
      <div className="relative pt-16 pb-8 w-full flex flex-col items-center justify-center text-center">
        <div className="flex flex-col items-center gap-3">
          <motion.svg
            viewBox="0 0 40 40"
            aria-hidden="true"
            initial={reduce ? false : { rotate: -90, scale: 0.6 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: kit.ease }}
            className="size-6 lg:size-8 text-foreground/70"
          >
            <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M20 8v24M8 20h24" stroke="currentColor" strokeWidth="1" />
          </motion.svg>
          <div className="h-8 w-px">
            <DrawOnScroll d="M0.5 0 V48" viewBox="0 0 1 48" strokeWidth={1} className="h-full text-current opacity-50" />
          </div>
          {curveLabel && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex items-center gap-2 text-center text-[length:var(--text-small)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground before:h-2.5 before:w-2.5 before:shrink-0 before:rounded-full before:bg-primary before:content-['']"
            >
              {curveLabel.replace(/^\(\s*|\s*\)$/g, "")}
            </motion.p>
          )}
        </div>
      </div>
      <div className="mx-auto w-[var(--container)] pb-[clamp(2rem,4vw,3.5rem)] pt-2 text-center flex justify-center">
        <h2 ref={titleRef} className="max-w-[28em] text-balance text-[length:var(--text-h2)] leading-[1.08] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
          <p className="sr-only">{title}</p>
          <div aria-hidden="true">
            {words.map((word, index) => (
              <Fragment key={index}>
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: kit.distance }}
                  animate={shown ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.04 }}
                  className="inline-block"
                >
                  {word}
                </motion.div>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </div>
        </h2>
      </div>
      <div ref={mediaRef} className="relative min-h-[50vh] lg:min-h-[65vh] w-full flex items-center justify-center py-4 px-2">
        <motion.div data-nav-dark style={reduce ? undefined : { clipPath }} className="relative aspect-[16/10] w-full max-w-[var(--container)] overflow-hidden rounded-[var(--radius-image)] border border-foreground/15 bg-black/80 p-2 md:p-4 shadow-2xl will-change-[clip-path]">
          {videoSrc ? (
            <motion.video
              ref={videoRef}
              src={videoSrc}
              poster={imageSrc}
              muted
              loop
              playsInline
              preload="metadata"
              onClick={toggle}
              aria-label={imageAlt || undefined}
              className="h-full w-full cursor-pointer object-contain object-center rounded-[calc(var(--radius-image)-0.5rem)]"
            />
          ) : (
            <MotionMedia
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain object-center rounded-[calc(var(--radius-image)-0.5rem)]"
            />
          )}
          {videoSrc && (
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? pauseLabel : playLabel}
              className={cn(
                "absolute left-1/2 top-[39%] grid size-[clamp(4.5rem,8vw,7.5rem)] -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-black transition-opacity duration-[var(--dur-fast)]",
                playing ? "opacity-0 focus-visible:opacity-100" : "opacity-100",
              )}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-[8%] size-[32%] fill-current">
                {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4.5v15l12.5-7.5z" />}
              </svg>
            </button>
          )}
        </motion.div>
      </div>

      <div className="mx-auto mt-12 w-[var(--container)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="rounded-[var(--radius-card)] bg-tint-1 p-5 md:p-6 border border-foreground/10 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block mb-2">Platform Module 01</span>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-semibold mb-2">RFP Intake</h3>
            <p className="text-[length:var(--text-body)] opacity-80 leading-relaxed text-sm">
              Automate bid intake, document parsing, furniture spec line items, and client requirements directly into active dealership project workflows.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.05 }}
          className="rounded-[var(--radius-card)] bg-tint-2 p-5 md:p-6 border border-foreground/10 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block mb-2">Platform Module 02</span>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-semibold mb-2">Concept Canvas</h3>
            <p className="text-[length:var(--text-body)] opacity-80 leading-relaxed text-sm">
              Collaborate on early-stage commercial space planning, furniture layout options, and visual client proposals on a shared canvas.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
          className="rounded-[var(--radius-card)] bg-tint-3 p-5 md:p-6 border border-foreground/10 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block mb-2">Platform Module 03</span>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-semibold mb-2">Moodboard</h3>
            <p className="text-[length:var(--text-body)] opacity-80 leading-relaxed text-sm">
              Curate finish palettes, textile options, wood veneers, laminate selections, and manufacturer product finishes into visual boards.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
          className="rounded-[var(--radius-card)] bg-tint-1 p-5 md:p-6 border border-foreground/10 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block mb-2">Platform Module 04</span>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-semibold mb-2">Render Canvas</h3>
            <p className="text-[length:var(--text-body)] opacity-80 leading-relaxed text-sm">
              Generate high-fidelity 3D spatial visual renderings with interactive before and after slider comparison.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
          className="rounded-[var(--radius-card)] bg-tint-2 p-5 md:p-6 border border-foreground/10 flex flex-col justify-between"
        >
          <div>
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block mb-2">Platform Module 05</span>
            <h3 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] font-semibold mb-2">Schedule</h3>
            <p className="text-[length:var(--text-body)] opacity-80 leading-relaxed text-sm">
              Manage line-item specification schedules, vendor lead times, manufacturer orders, ship dates, and project milestones in real time.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutBlurStatementVideo;
