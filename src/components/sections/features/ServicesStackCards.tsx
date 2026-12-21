import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";
import { BeforeAfterSlider } from "@/components/kit/BeforeAfterSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const tints = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];

type Service = {
  title: string;
  description?: string;
  tags?: string[];
  imageSrc?: string;
  imageAlt?: string;
  beforeImageSrc?: string;
  afterImageSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
};

type ServicesStackCardsProps = {
  title?: string;
  cta?: { text: string; href: string };
  items?: Service[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Service[] = [
  { title: "RFP Intake", description: "Automate bid intake, document parsing, furniture spec line items, and client requirements into structured dealership project workflows.", tags: ["RFP Automation", "Bid Processing", "Spec Ingestion"], imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9964e104-5a8c-4f0e-a52c-3babdb5383ac.webp?_wi=1", imageAlt: "RFP Intake Interface" },
  { title: "Concept Canvas", description: "Collaborate on early-stage commercial space planning, furniture layout options, and visual client proposals on a shared canvas.", tags: ["Space Planning", "Layout Concepts", "Visual Proposals"], imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp?_wi=1", imageAlt: "Concept Canvas Interface" },
  { title: "Moodboard", description: "Curate finish palettes, textile options, wood veneers, laminate selections, and manufacturer product finishes into visual boards.", tags: ["Material Palettes", "Textiles & Veneers", "Visual Styling"], imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp?_wi=1", imageAlt: "Moodboard Interface" },
  {
    title: "Render Canvas",
    description: "Generate high-fidelity 3D spatial visual renderings and real-time furniture model placements to showcase designs before ordering.",
    tags: ["3D Rendering", "Spatial Layout", "3D Product Specs"],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp?_wi=1",
    imageAlt: "Render Canvas Interface",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
    beforeLabel: "2D Floorplan Concept",
    afterLabel: "3D Render Canvas",
  },
  { title: "Schedule", description: "Track furniture specification schedules, vendor lead times, manufacturer orders, ship dates, and project milestones in real time.", tags: ["Spec Scheduling", "Order Lead Times", "Project Milestones"], imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/743e34b2-441b-436a-a188-006db1a1a83d.webp?_wi=1", imageAlt: "Schedule Tool Interface" },
];

type CardProps = { item: Service; index: number; last: boolean; reduce: boolean };

const ServiceCard = ({ item, index, last, reduce }: CardProps) => {
  const kit = useKitMotion();
  const sentinel = useRef<HTMLLIElement>(null);
  const liRef = useRef<HTMLLIElement>(null);
  const inView = useInView(liRef, { once: true, amount: 0.2 });
  const ready = useImageReady(liRef, inView);
  const { scrollYProgress } = useScroll({ target: sentinel, offset: ["start end", "start start"] });
  const active = !reduce && !last;
  const scale = useTransform(scrollYProgress, (v) => (active ? 1 - clamp01(v) * 0.06 : 1));
  const dim = useTransform(scrollYProgress, (v) => (active ? clamp01(v) * 0.14 : 0));
  const tags = item.tags?.filter(Boolean) ?? [];
  const blur = {
    hidden: { opacity: 0, y: "1.5rem" },
    shown: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: kit.base, ease: kit.ease, delay } }),
  };
  const step = Math.min(index, 6);

  return (
    <>
      <motion.li
        ref={liRef}
        initial={reduce ? "shown" : "hidden"}
        animate={reduce || (inView && ready) ? "shown" : "hidden"}
        style={reduce ? undefined : { top: `calc(clamp(4.5rem, 3.4rem + 3vw, 6.5rem) + ${step} * clamp(0.5rem, 0.3rem + 0.6vw, 1rem))` }}
        className={cn("relative", !reduce && "sticky", index > 0 && "mt-[clamp(1rem,2vw,1.5rem)]")}
      >
        <motion.div
          style={{ scale }}
          className={cn("relative origin-top overflow-hidden rounded-[var(--radius-card)] text-deep", tints[index % tints.length])}
        >
          <div className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(1.25rem,2.5vw,2rem)] p-[clamp(1.25rem,2.6vw,2.5rem)] lg:min-h-[clamp(20rem,28vw,26rem)] lg:grid-cols-12 lg:items-center">
            <motion.p
              aria-hidden="true"
              variants={blur}
              custom={0.05}
              className="col-span-1 text-[length:var(--text-small)] font-medium leading-none tabular-nums opacity-70 lg:col-span-12"
            >
              {String(index + 1).padStart(2, "0")}
            </motion.p>
            <div className="col-span-1 flex min-w-0 flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)] lg:col-span-5">
              <motion.h3
                variants={blur}
                custom={0.1}
                className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-[1.05] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
              >
                {item.title}
              </motion.h3>
              {item.description && (
                <motion.p variants={blur} custom={0.18} className="max-w-[36ch] text-[length:var(--text-body)] leading-[1.45] opacity-80 [overflow-wrap:anywhere]">
                  {item.description}
                </motion.p>
              )}
              {tags.length > 0 && (
                <motion.div variants={blur} custom={0.26} className="mt-[clamp(0.25rem,0.8vw,0.75rem)] flex flex-wrap gap-2">
                  {tags.map((tag, tagIndex) => (
                    <p
                      key={tagIndex}
                      className="whitespace-nowrap rounded-full border border-current/20 px-3 py-[0.45rem] font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)]"
                    >
                      {tag}
                    </p>
                  ))}
                </motion.div>
              )}
            </div>
            {(item.beforeImageSrc && item.afterImageSrc) || item.imageSrc ? (
              <div className="col-span-1 w-full lg:col-span-7 lg:col-start-6">
                <motion.div
                  variants={{
                    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                    shown: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.easeInOut, delay: 0.15 } },
                  }}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] border border-foreground/10 bg-black/40 p-2 lg:p-3 shadow-lg flex items-center justify-center"
                >
                  {item.beforeImageSrc && item.afterImageSrc ? (
                    <BeforeAfterSlider
                      beforeImageSrc={item.beforeImageSrc}
                      afterImageSrc={item.afterImageSrc}
                      beforeAlt={item.beforeAlt}
                      afterAlt={item.afterAlt}
                      beforeLabel={item.beforeLabel}
                      afterLabel={item.afterLabel}
                    />
                  ) : item.imageSrc ? (
                    <MotionMedia
                      src={item.imageSrc}
                      alt={item.imageAlt ?? ""}
                      loading="lazy"
                      decoding="async"
                      variants={{ hidden: { scale: 1.02 }, shown: { scale: 1, transition: { duration: kit.slow, ease: kit.ease, delay: 0.15 } } }}
                      className="h-full w-full object-contain object-center rounded-[calc(var(--radius-image)-0.25rem)]"
                    />
                  ) : null}
                </motion.div>
              </div>
            ) : null}
          </div>
          <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        </motion.div>
      </motion.li>
      <li ref={sentinel} aria-hidden="true" className="h-0 list-none" />
    </>
  );
};

const ServicesStackCards = ({
  title = "Services.",
  cta = { text: "Get in touch", href: "#contact" },
  items = defaultItems,
  ariaLabel,
  className,
}: ServicesStackCardsProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const words = title.split(/\s+/).filter(Boolean);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} data-scene className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.h2
            aria-label={title}
            initial={reduce ? "shown" : "hidden"}
            whileInView="shown"
            viewport={{ once: true, amount: 0.5 }}
            className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            {words.map((word, index) => (
              <Fragment key={index}>
                <motion.div
                  aria-hidden="true"
                  variants={{
                    hidden: { opacity: 0, y: "1.5rem" },
                    shown: { opacity: 1, y: 0, transition: { duration: kit.base, ease: kit.ease, delay: index * 0.04 } },
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.div>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </motion.h2>
          {cta && (
            <a href={cta.href} className="btn-link shrink-0 self-start whitespace-nowrap lg:self-auto">
              {cta.text}
              <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.25">
                <path d="M8 1v14M1 8h14" />
              </svg>
            </a>
          )}
        </div>
        <ol className="mt-[clamp(1.5rem,3vw,3rem)]">
          {items.map((item, index) => (
            <ServiceCard key={index} item={item} index={index} last={index === items.length - 1} reduce={reduce} />
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ServicesStackCards;
