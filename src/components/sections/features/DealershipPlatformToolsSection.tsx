import { useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { BeforeAfterSlider } from "@/components/kit/BeforeAfterSlider";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface DealershipToolPair {
  id: string;
  labelUnderSlider: string;
  subLabelUnderSlider?: string;
  beforeImageSrc: string;
  afterImageSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
}

const tints = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];

const defaultPairs: DealershipToolPair[] = [
  {
    id: "moodboard-to-rendering",
    labelUnderSlider: "moodboard to rendering",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798136155957-qvsmmeti.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798136155959-nckp3anj.jpg",
    beforeAlt: "Moodboard",
    afterAlt: "Rendering",
  },
  {
    id: "swap-products",
    labelUnderSlider: "swap products",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798151790380-kgubxakb.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798151790381-yg926w1b.jpg",
    beforeAlt: "Swap products before",
    afterAlt: "Swap products after",
  },
  {
    id: "swap-finishes",
    labelUnderSlider: "swap finishes",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798151790382-2rtclfx2.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798151790382-vne738pk.jpg",
    beforeAlt: "Swap finishes before",
    afterAlt: "Swap finishes after",
  },
  {
    id: "change-lighting-and-add-people",
    labelUnderSlider: "change lighting and add people",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798152125783-keqzjqug.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798152125784-z5gevmqd.jpg",
    beforeAlt: "Change lighting and add people before",
    afterAlt: "Change lighting and add people after",
  },
  {
    id: "rendering-to-material-board",
    labelUnderSlider: "rendering to material board",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798152125785-4bn3ebz8.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798152125787-9f71c8ni.jpg",
    beforeAlt: "Rendering to material board before",
    afterAlt: "Rendering to material board after",
  },
  {
    id: "change-view",
    labelUnderSlider: "change view",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798152579061-9afyzjpr.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798152579064-s4obcdih.jpg",
    beforeAlt: "Change view before",
    afterAlt: "Change view after",
  },
  {
    id: "rendering-to-white-sweep",
    labelUnderSlider: "rendering to white sweep",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798152579065-40zn956n.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798152579066-q9r9iyl7.jpg",
    beforeAlt: "Rendering to white sweep before",
    afterAlt: "Rendering to white sweep after",
  },
  {
    id: "render-to-sketch",
    labelUnderSlider: "render to sketch",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798153032806-yg8tth8c.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798153032807-pnsyksbp.jpg",
    beforeAlt: "Render to sketch before",
    afterAlt: "Render to sketch after",
  },
  {
    id: "hero-shot",
    labelUnderSlider: "hero shot",
    subLabelUnderSlider: "no need to build online",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798153032808-2mwl6s3x.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798153032809-lldiyk9k.jpg",
    beforeAlt: "Hero shot before",
    afterAlt: "Hero shot after",
  },
];

export interface DealershipPlatformToolsSectionProps {
  title?: string;
  badge?: string;
  pair?: DealershipToolPair;
  pairs?: DealershipToolPair[];
  className?: string;
}

export default function DealershipPlatformToolsSection({
  title = "The Rendering Canvas",
  badge = "[ DEALERSHIP PLATFORM TOOLS ]",
  pair,
  pairs,
  className = "",
}: DealershipPlatformToolsSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const activePairs = pairs ?? (pair ? [pair] : defaultPairs);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const scrollPosition = container.scrollLeft;
    const cardElement = container.firstElementChild as HTMLElement | null;
    const cardWidth = cardElement?.clientWidth || 500;
    const gap = 24;
    const newIndex = Math.round(scrollPosition / (cardWidth + gap));
    setActiveIndex(Math.min(Math.max(0, newIndex), activePairs.length - 1));
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardElement = container.firstElementChild as HTMLElement | null;
    const cardWidth = cardElement?.clientWidth || 500;
    const scrollAmount = cardWidth + 24;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardElement = container.firstElementChild as HTMLElement | null;
    const cardWidth = cardElement?.clientWidth || 500;
    const scrollAmount = (cardWidth + 24) * index;
    container.scrollTo({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="dealership-platform-tools"
      data-section="dealership-platform-tools"
      className={`relative bg-background py-[var(--section-space)] text-foreground overflow-hidden ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header with Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-12">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: kit.base, ease: kit.ease }}
            className="flex flex-col gap-4 max-w-2xl"
          >
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary inline-block" />
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold">
                {badge.replace(/^\[\s*|\s*\]$/g, "")}
              </p>
            </div>
            <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
              {title}
            </h2>
          </motion.div>

          {/* Controls: Left/Right buttons & position counter */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="flex items-center gap-4 shrink-0"
          >
            <div className="text-[length:var(--text-label)] font-mono text-muted-foreground font-medium">
              <span className="text-foreground font-bold">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              {" / "}
              {String(activePairs.length).padStart(2, "0")}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={activeIndex === 0}
                aria-label="Previous rendering slider"
                className="size-11 rounded-full border border-foreground/15 bg-tint-1 hover:bg-foreground/10 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition flex items-center justify-center text-foreground shadow-sm cursor-pointer"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={activeIndex === activePairs.length - 1}
                aria-label="Next rendering slider"
                className="size-11 rounded-full border border-foreground/15 bg-tint-1 hover:bg-foreground/10 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition flex items-center justify-center text-foreground shadow-sm cursor-pointer"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Horizontal Scrolling Slider Container */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 sm:gap-8 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {activePairs.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: kit.base,
                ease: kit.ease,
                delay: reduce ? 0 : Math.min(index * 0.05, 0.3),
              }}
              className={`flex-none snap-center w-[85vw] max-w-[650px] sm:w-[560px] md:w-[660px] rounded-[var(--radius-card)] ${tints[index % tints.length]} border border-foreground/10 p-4 sm:p-6 shadow-xl relative flex flex-col justify-between`}
            >
              {/* Interactive Before & After Slider */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-image)] border border-foreground/15 shadow-md">
                <BeforeAfterSlider
                  beforeImageSrc={item.beforeImageSrc}
                  afterImageSrc={item.afterImageSrc}
                  beforeAlt={item.beforeAlt || item.labelUnderSlider}
                  afterAlt={item.afterAlt || item.labelUnderSlider}
                  initial={50}
                  className="h-full w-full"
                />
              </div>

              {/* Label under the Slider */}
              <div className="mt-6 pt-4 border-t border-foreground/10 px-1 flex flex-col gap-1">
                <h3 className="text-[length:var(--text-h3)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] tracking-[var(--heading-tracking)] text-foreground capitalize">
                  {item.labelUnderSlider}
                </h3>
                {item.subLabelUnderSlider && (
                  <p className="text-[length:var(--text-body)] text-muted-foreground font-sans">
                    {item.subLabelUnderSlider}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dots Indicator */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {activePairs.map((item, index) => (
            <button
              key={item.id || index}
              type="button"
              onClick={() => scrollToIndex(index)}
              aria-label={`Go to rendering ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index
                  ? "w-8 bg-primary"
                  : "w-2 bg-foreground/20 hover:bg-foreground/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}