import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";
import { ChevronLeft, ChevronRight, UserCheck } from "lucide-react";

type TeamMember = {
  name: string;
  role: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  tags?: string[];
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
    name: "Matt",
    role: "Co-Founder & Dealership Operations",
    description: "Over 15 years in commercial furniture dealership leadership and project operations. Created D3 Studio after leading bid strategy, RFP intake, vendor pricing schedules, and client deliverables for commercial dealerships.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1797897752959-ze4a9efs.png",
    imageAlt: "Matt - Co-Founder & Dealership Operations",
    tags: ["Dealership Leadership", "RFP Strategy", "Operations"],
  },
  {
    name: "Melissa",
    role: "Co-Founder & Design & Specification Lead",
    description: "Commercial space planner and specification specialist. Focused on transforming complex RFP requirements into room-by-room layout concepts, photorealistic 3D spatial renders, and zero-error spec schedules.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1797897752960-oseo9931.jpg",
    imageAlt: "Melissa - Co-Founder & Design & Specification Lead",
    tags: ["Space Planning", "3D Render Specialist", "Spec Accuracy"],
  },
  {
    name: "Dealership Sales & Proposal Team",
    role: "Client Engagement & Live Proposals",
    description: "Empowering sales reps and account executives to present interactive layout proposals, moodboards, and real-time client feedback portals from day one.",
    imageSrc: "https://img.b2bpic.net/free-photo/female-architect-presenting-floor-plan-discussing-blueprint_74855-2763.jpg",
    imageAlt: "Dealership Sales & Proposal Team",
    tags: ["Client Collaboration", "Bid Proposals"],
  },
  {
    name: "Specification & Operations Team",
    role: "Schedule & Order Execution",
    description: "Aligning line-item schedules, manufacturer lead times, vendor ship dates, and closeout records across active dealership projects on one single record.",
    imageSrc: "https://img.b2bpic.net/free-photo/focused-young-businesspeople-watching-stickers-making-notes-successful-concentrated-colleagues-suits-meeting-office-room-teamwork-business-brainstorm-concept_74855-7279.jpg",
    imageAlt: "Specification & Operations Team",
    tags: ["One Record", "Milestone Schedules"],
  },
];

export default function DealershipTeamSection({
  title = "Built by people who do the work",
  subtitle = "Designed and built by commercial furniture dealership veterans who understand every RFP, spec sheet, layout iteration, and vendor quote.",
  members = teamMembers,
  ariaLabel,
  className = "",
}: DealershipTeamSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollAmount = container.clientWidth * 0.75;
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const onScrollUpdate = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const scrollPosition = container.scrollLeft;
    const cardWidth = container.clientWidth * 0.75;
    const newIndex = Math.round(scrollPosition / cardWidth);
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
              DEALERSHIP EXPERTISE & FOUNDERS
            </p>
            <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground [overflow-wrap:anywhere]">
                {subtitle}
              </p>
            )}
          </div>

          {/* Scrolling Arrow Controls */}
          <div className="flex items-center gap-3 self-start md:self-auto">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              aria-label="Previous team card"
              className="grid size-12 place-items-center rounded-full border border-foreground/15 bg-card hover:bg-foreground hover:text-background transition-colors shadow-sm cursor-pointer"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll("right")}
              aria-label="Next team card"
              className="grid size-12 place-items-center rounded-full border border-foreground/15 bg-card hover:bg-foreground hover:text-background transition-colors shadow-sm cursor-pointer"
            >
              <ChevronRight className="size-6" />
            </button>
          </div>
        </div>

        {/* Scrolling Cards Container */}
        <div
          ref={scrollContainerRef}
          onScroll={onScrollUpdate}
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
              className={`snap-start shrink-0 w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] flex flex-col overflow-hidden rounded-[var(--radius-card)] ${tints[index % tints.length]} border border-foreground/10 hover:border-foreground/30 transition-all duration-[var(--dur-fast)] shadow-xl group`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/20">
                <MotionMedia
                  src={member.imageSrc}
                  alt={member.imageAlt}
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-[var(--dur-medium)] ease-[var(--ease-out)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-4 left-4 rounded-full bg-background/90 backdrop-blur-sm px-3.5 py-1 font-mono text-[length:var(--text-label)] font-semibold text-foreground uppercase tracking-[var(--label-tracking)] border border-foreground/15">
                  {member.role}
                </span>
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

                {member.tags && member.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-foreground/10">
                    {member.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="whitespace-nowrap rounded-full border border-foreground/20 bg-background/50 px-3 py-1 font-mono text-xs uppercase tracking-[var(--label-tracking)] opacity-80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Indicator dots */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {members.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex ? "w-8 bg-primary" : "w-2 bg-foreground/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
