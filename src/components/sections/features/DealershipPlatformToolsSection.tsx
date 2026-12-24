import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { BeforeAfterSlider } from "@/components/kit/BeforeAfterSlider";
import { Sparkles, ArrowLeft, ArrowRight } from "lucide-react";

export interface DealershipToolPair {
  id: string;
  tabLabel: string;
  labelUnderSlider: string;
  description: string;
  beforeImageSrc: string;
  afterImageSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  badge?: string;
  tags?: string[];
}

const defaultPairs: DealershipToolPair[] = [
  {
    id: "moodboard-to-rendering",
    tabLabel: "Moodboard to Rendering",
    labelUnderSlider: "moodboard to rendering",
    description: "Transform raw finish specifications, material palettes, and 2D furniture moodboards directly into photorealistic 3D room renderings for immediate client sign-off.",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798136155957-qvsmmeti.jpg",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798136155959-nckp3anj.jpg",
    beforeAlt: "2D Furniture Selection & Finish Palette Moodboard",
    afterAlt: "3D Photorealistic Interior Space Rendering",
    beforeLabel: "2D Moodboard",
    afterLabel: "3D Render Canvas",
    badge: "01 • VISUALIZATION",
    tags: ["Finish Swatches", "3D Rendering", "Client Approval"],
  },
  {
    id: "floorplan-to-layout",
    tabLabel: "2D Floorplan to 3D Layout",
    labelUnderSlider: "2D floorplan to 3D layout",
    description: "Convert 2D CAD architectural plans and room allocations into interactive 3D spatial models that turn complex bidding proposals into visual experiences.",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296812-o29ttmxh.png",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175053-lc2b98wj.png?_wi=1",
    beforeAlt: "2D Floorplan CAD Drawing",
    afterAlt: "3D Interactive Space Layout",
    beforeLabel: "2D Floorplan",
    afterLabel: "3D Layout View",
    badge: "02 • SPACE PLANNING",
    tags: ["CAD Floorplans", "3D Layouts", "Bid Proposals"],
  },
  {
    id: "palette-to-suite",
    tabLabel: "Finish Palette to Executive Suite",
    labelUnderSlider: "finish palette to executive suite",
    description: "Evaluate textiles, wood veneers, and powder coat options in realistic lighting environments before finalizing line-item purchase orders.",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296815-s7kdwhfd.png",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296816-qecy9l1t.png",
    beforeAlt: "Material Finish Palette",
    afterAlt: "Executive Suite 3D Visualization",
    beforeLabel: "Finish Palette",
    afterLabel: "Executive Suite",
    badge: "03 • MATERIAL FINISHES",
    tags: ["Upholstery & Veneer", "Lighting Simulation", "Spec Accuracy"],
  },
  {
    id: "specs-to-proposal",
    tabLabel: "Spec Sheet to 3D Proposal",
    labelUnderSlider: "spec sheet to 3D proposal",
    description: "Bridge vendor line items and budgeting schedules with interactive 3D model walk-throughs for high-converting customer presentations.",
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296815-22yrnxud.png",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296816-i4os3f2m.png",
    beforeAlt: "Contract Line Item Schedule",
    afterAlt: "3D Interactive Furniture Proposal",
    beforeLabel: "Line Item Specs",
    afterLabel: "3D Proposal View",
    badge: "04 • SCHEDULE & BUDGET",
    tags: ["Line Item Sync", "Vendor Specs", "High Conversion"],
  },
];

export interface DealershipPlatformToolsSectionProps {
  title?: string;
  description?: string;
  badge?: string;
  pairs?: DealershipToolPair[];
  className?: string;
}

export default function DealershipPlatformToolsSection({
  title = "Dealership Platform Tools",
  description = "Compare 2D specifications directly against high-definition 3D spatial renderings. Slide to experience how D3 Studio AI streamlines commercial furniture workflows.",
  badge = "[ DEALERSHIP PLATFORM TOOLS ]",
  pairs = defaultPairs,
  className = "",
}: DealershipPlatformToolsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const currentPair = pairs[activeIndex] ?? pairs[0];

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
          className="flex flex-col gap-4 max-w-3xl mb-10 md:mb-14"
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
          <p className="text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground max-w-[54ch]">
            {description}
          </p>
        </motion.div>

        {/* Pair Navigation Tabs */}
        {pairs.length > 1 && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
            className="mb-6 flex flex-wrap items-center gap-2"
          >
            {pairs.map((pair, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer border ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-md"
                      : "bg-tint-1 hover:bg-tint-2 text-muted-foreground hover:text-foreground border-foreground/10"
                  }`}
                >
                  <span className="opacity-60 mr-1.5">0{idx + 1}.</span>
                  {pair.tabLabel}
                </button>
              );
            })}
          </motion.div>
        )}

        {/* Interactive Before & After Card */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
          className="rounded-[var(--radius-card)] bg-tint-1 border border-foreground/10 p-4 sm:p-8 shadow-2xl relative"
        >
          {/* Card Top Meta */}
          <div className="flex items-center justify-between pb-4 border-b border-foreground/10 mb-6 px-1">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary" />
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-medium">
                {currentPair.badge || "INTERACTIVE COMPARISON"}
              </span>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {activeIndex + 1} / {pairs.length}
            </span>
          </div>

          {/* Interactive Before & After Slider */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-image)] border border-foreground/15 bg-black/80 p-2 shadow-2xl">
            <BeforeAfterSlider
              key={currentPair.id}
              beforeImageSrc={currentPair.beforeImageSrc}
              afterImageSrc={currentPair.afterImageSrc}
              beforeAlt={currentPair.beforeAlt}
              afterAlt={currentPair.afterAlt}
              beforeLabel={currentPair.beforeLabel}
              afterLabel={currentPair.afterLabel}
              initial={50}
              className="h-full w-full rounded-[calc(var(--radius-image)-0.5rem)]"
            />
          </div>

          {/* Words & Descriptions under the Slider */}
          <div className="mt-8 pt-6 border-t border-foreground/10 px-1 sm:px-2">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                {/* Words under slider */}
                <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold tracking-[var(--heading-tracking)] text-foreground capitalize">
                  {currentPair.labelUnderSlider}
                </h3>
                <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
                  {currentPair.description}
                </p>
              </div>

              {/* Tag pills */}
              {currentPair.tags && currentPair.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 self-start md:self-auto shrink-0 pt-1">
                  {currentPair.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-background text-muted-foreground border border-foreground/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Carousel Prev/Next Controls */}
        {pairs.length > 1 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {pairs.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to comparison slide ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? "w-8 bg-primary" : "w-2 bg-foreground/20 hover:bg-foreground/40"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous comparison"
                onClick={() => setActiveIndex((prev) => (prev > 0 ? prev - 1 : pairs.length - 1))}
                className="btn-secondary !p-2.5 !min-h-0 rounded-full cursor-pointer hover:scale-105 transition-transform"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Next comparison"
                onClick={() => setActiveIndex((prev) => (prev < pairs.length - 1 ? prev + 1 : 0))}
                className="btn-secondary !p-2.5 !min-h-0 rounded-full cursor-pointer hover:scale-105 transition-transform"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
