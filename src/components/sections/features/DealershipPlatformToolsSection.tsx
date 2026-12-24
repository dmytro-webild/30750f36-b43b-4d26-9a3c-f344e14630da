import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { BeforeAfterSlider } from "@/components/kit/BeforeAfterSlider";

export interface DealershipToolPair {
  id: string;
  labelUnderSlider: string;
  subLabelUnderSlider?: string;
  beforeImageSrc: string;
  afterImageSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
}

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

  return (
    <section
      id="dealership-platform-tools"
      data-section="dealership-platform-tools"
      className={`relative bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="flex flex-col gap-4 max-w-3xl mb-8 md:mb-12"
        >
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary inline-block" />
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {badge.replace(/^\[\s*|\s*\]$/g, "")}
            </p>
          </div>
          <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
            {title}
          </h2>
        </motion.div>

        {/* List of Interactive Before & After Cards */}
        <div className="flex flex-col gap-10 md:gap-14">
          {activePairs.map((item, index) => (
            <motion.div
              key={item.id || index}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: kit.base,
                ease: kit.ease,
                delay: reduce ? 0 : index * 0.1,
              }}
              className="rounded-[var(--radius-card)] bg-tint-1 border border-foreground/10 p-4 sm:p-6 shadow-2xl relative"
            >
              {/* Interactive Before & After Slider */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-image)] shadow-md">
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
              <div className="mt-6 pt-4 border-t border-foreground/10 px-1">
                <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold tracking-[var(--heading-tracking)] text-foreground">
                  {item.labelUnderSlider}
                </h3>
                {item.subLabelUnderSlider && (
                  <p className="mt-1 text-[length:var(--text-body)] text-muted-foreground font-sans">
                    {item.subLabelUnderSlider}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
