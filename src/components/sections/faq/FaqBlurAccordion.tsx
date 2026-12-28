import { Fragment, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Faq = { title: string; description: string; category?: string };

type FaqGroup = {
  category?: string;
  items: { item: Faq; index: number }[];
};

type FaqBlurAccordionProps = {
  title?: string;
  description?: string;
  items?: Faq[];
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Faq[] = [
  { title: "What is D3 Studio AI for contract furniture dealerships?", description: "D3 Studio AI is a specialized workflow platform designed specifically for contract furniture dealers to manage client projects from RFP intake through concept, rendering, moodboards, and project schedules." },
  { title: "How does the RFP Intake tool simplify bidding?", description: "RFP Intake automatically ingests client bid requirements, furniture line items, and room specifications into organized project templates ready for design and budgeting." },
  { title: "What tools are included in the dealership platform?", description: "The platform includes RFP Intake, Concept Canvas, Moodboard, Render Canvas, and Schedule tools built specifically for commercial furniture workflows." },
];

const FaqBlurAccordion = ({
  title = "Questions, answered.",
  description = "Everything clients usually ask before we start. Still curious? Write to us.",
  items = defaultItems,
  ariaLabel,
  className,
}: FaqBlurAccordionProps) => {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();
  const [open, setOpen] = useState<number[]>([]);
  const words = title.split(/\s+/).filter(Boolean);
  const toggle = (index: number) => setOpen((list) => (list.includes(index) ? list.filter((i) => i !== index) : [...list, index]));
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: "1.5rem" },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  const groups = items.reduce<FaqGroup[]>((acc, item, index) => {
    const last = acc[acc.length - 1];
    if (last && last.category === item.category) {
      last.items.push({ item, index });
    } else {
      acc.push({ category: item.category, items: [{ item, index }] });
    }
    return acc;
  }, []);

  const hasCategories = groups.some((group) => Boolean(group.category));

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[var(--gap)] gap-y-[clamp(2rem,5vw,3rem)] lg:grid-cols-12">
        <div className="flex flex-col gap-[clamp(1rem,1.6vw,1.5rem)] lg:sticky lg:top-[clamp(5rem,8vw,7rem)] lg:col-span-5 lg:self-start">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary inline-block animate-pulse" />
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold">
              [ FREQUENTLY ASKED QUESTIONS ]
            </p>
          </div>
          <h2
            aria-label={title}
            className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            {words.map((word, index) => (
              <Fragment key={index}>
                <motion.div aria-hidden="true" {...rise(index * 0.04)} className="inline-block">
                  {word}
                </motion.div>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </h2>
          {description && (
            <motion.p {...rise(0.15)} className="max-w-[32ch] text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
              {description}
            </motion.p>
          )}
        </div>
        <div className={cn("lg:col-span-6 lg:col-start-7 xl:col-span-5 xl:col-start-8", hasCategories ? "flex flex-col gap-[clamp(2rem,3.5vw,2.75rem)]" : "")}>
          {groups.map((group, groupIndex) => (
            <div key={group.category ?? `group-${groupIndex}`}>
              {group.category && (
                <motion.div {...rise(0)} className="flex items-center gap-2 pb-3">
                  <span className="size-1.5 rounded-full bg-primary inline-block shrink-0" aria-hidden="true" />
                  <h3 className="m-0 font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] leading-none text-muted-foreground">
                    {group.category}
                  </h3>
                </motion.div>
              )}
              <ul className="border-t border-border">
                {group.items.map(({ item, index }, localIndex) => {
                  const isOpen = open.includes(index);
                  const itemNum = (index + 1).toString().padStart(2, "0");
                  const HeadingTag = hasCategories ? "h4" : "h3";
                  return (
                    <motion.li key={item.title} {...rise(Math.min(localIndex, 6) * 0.04)} className="border-b border-border">
                      <HeadingTag className="m-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${index}`}
                          onClick={() => toggle(index)}
                          className="flex w-full cursor-pointer items-center justify-between gap-[var(--gap)] py-[clamp(1rem,1.6vw,1.25rem)] text-left group"
                        >
                          <div className="flex items-start gap-4 min-w-0">
                            <span className="w-6 shrink-0 font-mono text-xs font-semibold text-primary opacity-80 pt-0.5">
                              {itemNum}
                            </span>
                            <p className="min-w-0 text-[length:var(--text-body)] font-medium leading-[1.35] tracking-normal [font-family:var(--font-body)] [overflow-wrap:anywhere] group-hover:text-primary transition-colors">
                              {item.title}
                            </p>
                          </div>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            className={cn("h-4 w-4 shrink-0 transition-transform duration-[var(--dur-fast)] ease-[var(--ease-out)] text-muted-foreground group-hover:text-primary", isOpen && "rotate-180")}
                          >
                            <path d="M3 6l5 5 5-5" />
                          </svg>
                        </button>
                      </HeadingTag>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-answer-${index}`}
                            initial={reduce ? false : { height: 0 }}
                            animate={{ height: "auto" }}
                            exit={reduce ? undefined : { height: 0 }}
                            transition={{ duration: kit.base * 0.6, ease: kit.easeInOut }}
                            className="overflow-hidden"
                          >
                            <motion.p
                              initial={reduce ? false : { opacity: 0, y: "1rem" }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={reduce ? undefined : { opacity: 0 }}
                              transition={{ duration: kit.base, ease: kit.ease, delay: 0.08 }}
                              className="max-w-[46ch] pb-[clamp(1.25rem,2vw,1.5rem)] pl-10 pr-8 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground [overflow-wrap:anywhere]"
                            >
                              {item.description}
                            </motion.p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqBlurAccordion;
