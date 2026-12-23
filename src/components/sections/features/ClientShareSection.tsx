import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

type ClientShareSectionProps = {
  title?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const tints = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];

const defaultHighlights = [
  {
    tag: "01 • Shared Experience",
    title: "Interactive Client View",
    description: "Share live Concept Canvases, Moodboards, Render Canvases, and Project Schedules directly with clients through a single interactive portal.",
  },
  {
    tag: "02 • Direct Feedback",
    title: "Real-Time Client Input",
    description: "Allow clients to review options, comment on space planning layouts, and give direct feedback at every stage of the project lifecycle.",
  },
  {
    tag: "03 • One Unified Record",
    title: "Start-to-Finish Alignment",
    description: "Eliminate miscommunications and endless email threads by keeping dealership teams and client stakeholders aligned on one single record.",
  },
];

export default function ClientShareSection({
  title = "Shareable with your client from start to finish for direct feedback",
  subtitle = "Give your clients full visibility into their project. Share live layout concepts, moodboards, 3D renderings, and schedules for seamless real-time collaboration.",
  imageSrc,
  imageAlt,
  ariaLabel,
  className = "",
}: ClientShareSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? title}
      id="client-collaboration"
      data-section="client-collaboration"
      className={`relative bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        {imageSrc ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--gap)] gap-y-12 items-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="lg:col-span-6 flex flex-col gap-6"
            >
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary inline-block" />
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Client Collaboration
                </p>
              </div>
              <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                {title}
              </h2>
              <p className="text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground max-w-[44ch] [overflow-wrap:anywhere]">
                {subtitle}
              </p>

              <div className="mt-2 flex flex-col gap-4">
                {defaultHighlights.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={reduce ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: kit.base, ease: kit.ease, delay: idx * 0.08 }}
                    className={`rounded-[var(--radius-card)] ${tints[idx % tints.length]} p-6 border border-foreground/10 transition-colors`}
                  >
                    <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">
                      {item.tag}
                    </span>
                    <h3 className="text-[length:var(--text-h3)] font-semibold mb-1 [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                      {item.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] opacity-80 leading-relaxed [overflow-wrap:anywhere]">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: kit.slow, ease: kit.ease }}
              className="lg:col-span-6 relative"
            >
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-image)] border border-foreground/15 bg-black/60 p-3 shadow-2xl">
                <MotionMedia
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-full w-full object-contain object-center rounded-[calc(var(--radius-image)-0.5rem)]"
                />
                <div className="absolute inset-x-6 bottom-6 rounded-xl bg-background/90 backdrop-blur-md p-4 border border-foreground/15 shadow-xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="size-3 rounded-full bg-white animate-pulse" />
                    <div>
                      <p className="text-[length:var(--text-small)] font-semibold leading-none">Live Client Portal Active</p>
                      <p className="text-[length:var(--text-label)] font-mono text-muted-foreground mt-1">Direct Client Feedback Enabled</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary text-primary-foreground px-3.5 py-1.5 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] font-medium shrink-0">
                    Shared Access
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="flex flex-col gap-12 items-center">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex flex-col items-center text-center max-w-3xl gap-6"
            >
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary inline-block" />
                <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Client Collaboration
                </p>
              </div>
              <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                {title}
              </h2>
              <p className="text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground max-w-[54ch] [overflow-wrap:anywhere]">
                {subtitle}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              {defaultHighlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: idx * 0.08 }}
                  className={`rounded-[var(--radius-card)] ${tints[idx % tints.length]} p-6 border border-foreground/10 transition-colors flex flex-col justify-between`}
                >
                  <div>
                    <span className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">
                      {item.tag}
                    </span>
                    <h3 className="text-[length:var(--text-h3)] font-semibold mb-2 [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                      {item.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] opacity-80 leading-relaxed [overflow-wrap:anywhere]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
