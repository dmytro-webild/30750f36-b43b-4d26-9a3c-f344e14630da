import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";
import { ChevronLeft, ChevronRight, UserCheck } from "lucide-react";

type TeamMember = {
  name: string;
  role?: string;
  description: string;
  headline?: string;
  imageSrc: string;
  imageAlt: string;
};

type DealershipTeamSectionProps = {
  title?: string;
  subtitle?: string;
  members?: TeamMember[];
  ariaLabel?: string;
  className?: string;
};

const tints = ["bg-tint-1", "bg-tint-2", "bg-tint-3", "bg-tint-1"];

const teamMembers: TeamMember[] = [
  {
    name: "Melissa Schmeltzer",
    headline: "designed by commercial furniture dealership veterans who understands every RFP, spec sheet, layout iteration, and vendor quote.",
    description: "36 Years experience from working as a Dealer Designer, Design Manager, and Account Manager as well as a corporate Senior Design Consultant for Haworth. Specializing in bids and product strategy. Works on 250 projects a year to help business developers be first to market and WIN.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1797897752960-oseo9931.jpg",
    imageAlt: "Melissa Schmeltzer",
  },
  {
    name: "Matt Kissinger",
    headline: "built by the person who has been delivering large, workflow-enabled systems with on and offshore engineering teams for twenty years.",
    description: "25 years of experience delivering complex software platforms across public sector and commercial environments, including custom development, SaaS, and mission-critical government systems. He has focused on building AI-driven tools that turn complex project documentation into structured governance outputs, risk logs, and oversight reports that create real operational impact.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1797897752959-ze4a9efs.png",
    imageAlt: "Matt Kissinger",
  },
];

export default function DealershipTeamSection({
  title = "Built by people who do the work",
  subtitle,
  members = teamMembers,
  ariaLabel,
  className = "",
}: DealershipTeamSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const programmaticTargetRef = useRef<number | null>(null);
  const scrollTimeoutRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeHeadline = members[activeIndex]?.headline ?? subtitle;

  const clearProgrammaticScroll = () => {
    programmaticTargetRef.current = null;
    if (scrollTimeoutRef.current !== null) {
      window.clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = null;
    }
  };

  useEffect(() => clearProgrammaticScroll, []);

  const goToIndex = (index: number) => {
    const nextIndex = Math.max(0, Math.min(members.length - 1, index));
    setActiveIndex(nextIndex);
    const container = scrollContainerRef.current;
    const card = container?.children[nextIndex] as HTMLElement | undefined;
    if (container && card) {
      const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
      const targetLeft = Math.max(0, Math.min(maxScroll, card.offsetLeft - container.offsetLeft));
      if (maxScroll > 4 && Math.abs(targetLeft - container.scrollLeft) > 2) {
        clearProgrammaticScroll();
        programmaticTargetRef.current = targetLeft;
        scrollTimeoutRef.current = window.setTimeout(clearProgrammaticScroll, 600);
        container.scrollTo({
          left: targetLeft,
          behavior: "smooth",
        });
      } else {
        clearProgrammaticScroll();
      }
    }
  };

  const handleScroll = (direction: "left" | "right") => {
    const delta = direction === "left" ? -1 : 1;
    goToIndex(activeIndex + delta);
  };

  const onScrollUpdate = () => {
    const container = scrollContainerRef.current;
    if (!container || container.scrollWidth <= container.clientWidth + 4) return;
    const scrollPosition = container.scrollLeft;

    if (programmaticTargetRef.current !== null) {
      if (Math.abs(scrollPosition - programmaticTargetRef.current) <= 2) {
        clearProgrammaticScroll();
      } else {
        if (scrollTimeoutRef.current !== null) {
          window.clearTimeout(scrollTimeoutRef.current);
        }
        scrollTimeoutRef.current = window.setTimeout(clearProgrammaticScroll, 150);
        return;
      }
    }

    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const firstCard = container.firstElementChild as HTMLElement | null;
    const secondCard = container.children[1] as HTMLElement | null;
    const step =
      firstCard && secondCard
        ? secondCard.offsetLeft - firstCard.offsetLeft
        : firstCard?.clientWidth || container.clientWidth * 0.75;
    const newIndex =
      scrollPosition >= maxScroll - 2
        ? members.length - 1
        : Math.round(scrollPosition / step);
    if (newIndex !== activeIndex && newIndex >= 0 && newIndex < members.length) {
      setActiveIndex(newIndex);
    }
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      id="team"
      data-section="team"
      className={`relative bg-background py-[var(--section-space)] text-foreground overflow-hidden ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header section with controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3 max-w-[36em]">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-2">
              <UserCheck className="size-4 text-primary" />
              DEALERSHIP EXPERTISE & TEAM
            </p>
            <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
              {title}
            </h2>
            {activeHeadline && (
              <div className="min-h-[3.5rem]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeIndex}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: kit.ease }}
                    className="text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground [overflow-wrap:anywhere]"
                  >
                    {activeHeadline}
                  </motion.p>
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Scrolling Arrow Controls */}
          {members.length > 1 && (
            <div className="flex items-center gap-3 self-start md:self-auto">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                disabled={activeIndex === 0}
                aria-label="Previous team card"
                className="grid size-12 place-items-center rounded-full border border-foreground/15 bg-card hover:bg-foreground hover:text-background disabled:opacity-30 disabled:pointer-events-none transition-colors shadow-sm cursor-pointer"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                disabled={activeIndex === members.length - 1}
                aria-label="Next team card"
                className="grid size-12 place-items-center rounded-full border border-foreground/15 bg-card hover:bg-foreground hover:text-background disabled:opacity-30 disabled:pointer-events-none transition-colors shadow-sm cursor-pointer"
              >
                <ChevronRight className="size-6" />
              </button>
            </div>
          )}
        </div>

        {/* Scrolling Cards Container */}
        <div
          ref={scrollContainerRef}
          onScroll={onScrollUpdate}
          onPointerDown={clearProgrammaticScroll}
          onTouchStart={clearProgrammaticScroll}
          onWheel={clearProgrammaticScroll}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 pt-2 scrollbar-none focus:outline-none"
          tabIndex={0}
          aria-label="Scrolling team cards"
        >
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.08 }}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              tabIndex={0}
              className={`snap-start shrink-0 w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] flex flex-col overflow-hidden rounded-[var(--radius-card)] ${tints[index % tints.length]} border ${index === activeIndex ? "border-foreground/30" : "border-foreground/10"} hover:border-foreground/30 transition-all duration-[var(--dur-fast)] shadow-xl group cursor-pointer`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/20">
                <MotionMedia
                  src={member.imageSrc}
                  alt={member.imageAlt}
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-[var(--dur-medium)] ease-[var(--ease-out)]"
                />
              </div>

              <div className="flex flex-1 flex-col p-6 md:p-8 justify-between gap-6">
                <div className="space-y-3">
                  <h3 className="text-[length:var(--text-h2)] font-semibold [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                    {member.name}
                  </h3>
                  <p className="text-[length:var(--text-body)] opacity-85 leading-relaxed [overflow-wrap:anywhere]">
                    {member.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Indicator dots */}
        {members.length > 1 && (
          <div className="flex items-center justify-center gap-2 mt-4">
            {members.map((member, i) => (
              <button
                key={member.name}
                type="button"
                onClick={() => goToIndex(i)}
                aria-label={`View ${member.name}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex ? "w-8 bg-primary" : "w-2 bg-foreground/20 hover:bg-foreground/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
