import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { BeforeAfterSlider } from "@/components/kit/BeforeAfterSlider";

export interface DealershipToolPair {
  id: string;
  labelUnderSlider: string;
  beforeImageSrc: string;
  afterImageSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
}

const defaultPair: DealershipToolPair = {
  id: "moodboard-to-rendering",
  labelUnderSlider: "moodboard to rendering",
  beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798136155957-qvsmmeti.jpg",
  afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798136155959-nckp3anj.jpg",
  beforeAlt: "Moodboard",
  afterAlt: "Rendering",
};

export interface DealershipPlatformToolsSectionProps {
  title?: string;
  badge?: string;
  pair?: DealershipToolPair;
  className?: string;
}

export default function DealershipPlatformToolsSection({
  title = "Dealership Platform Tools",
  badge = "[ DEALERSHIP PLATFORM TOOLS ]",
  pair = defaultPair,
  className = "",
}: DealershipPlatformToolsSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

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

        {/* Interactive Before & After Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
          className="rounded-[var(--radius-card)] bg-tint-1 border border-foreground/10 p-4 sm:p-6 shadow-2xl relative"
        >
          {/* Interactive Before & After Slider */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-image)] shadow-md">
            <BeforeAfterSlider
              beforeImageSrc={pair.beforeImageSrc}
              afterImageSrc={pair.afterImageSrc}
              beforeAlt={pair.beforeAlt}
              afterAlt={pair.afterAlt}
              initial={50}
              className="h-full w-full"
            />
          </div>

          {/* Label under the Slider */}
          <div className="mt-6 pt-4 border-t border-foreground/10 px-1">
            <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold tracking-[var(--heading-tracking)] text-foreground">
              {pair.labelUnderSlider}
            </h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
