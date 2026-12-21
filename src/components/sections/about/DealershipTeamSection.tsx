import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";
import { MotionMedia } from "@/components/kit/Media";

type TeamMember = {
  name: string;
  role: string;
  description: string;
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

const defaultMembers: TeamMember[] = [
  {
    name: "Sales & Account Executives",
    role: "Dealership Sales",
    description: "Accelerate bid proposals, present interactive layout concepts, and engage clients with real-time project sharing from day one.",
    imageSrc: "https://img.b2bpic.net/free-photo/female-architect-presenting-floor-plan-discussing-blueprint_74855-2763.jpg",
    imageAlt: "Female architect presenting floor plan and discussing blueprint",
  },
  {
    name: "Designers & Space Planners",
    role: "Design & Layout",
    description: "Create high-fidelity 3D renderings, moodboards, and space planning layouts that turn complex requirements into visual solutions.",
    imageSrc: "https://img.b2bpic.net/free-photo/bearded-engineer-using-virtual-reality-headset-create-new-gear-system_482257-25311.jpg",
    imageAlt: "Bearded engineer using virtual reality headset to create new gear system.",
  },
  {
    name: "Specification & RFP Specialists",
    role: "Intake & Specification",
    description: "Automate incoming bid documents, line-item schedule extraction, and proposal records without manual data entry.",
    imageSrc: "https://img.b2bpic.net/free-photo/young-woman-man-working-blueprint-office_23-2148203986.jpg",
    imageAlt: "Young woman and man working on blueprint at office",
  },
  {
    name: "Project Operations Managers",
    role: "Operations & Schedules",
    description: "Oversee line-item schedules, vendor lead times, and project milestones while keeping the entire team aligned on one record.",
    imageSrc: "https://img.b2bpic.net/free-photo/focused-young-businesspeople-watching-stickers-making-notes-successful-concentrated-colleagues-suits-meeting-office-room-teamwork-business-brainstorm-concept_74855-7279.jpg",
    imageAlt: "Focused young businesspeople watching at stickers and making notes. Successful concentrated colleagues in suits meeting ",
  },
];

export default function DealershipTeamSection({
  title = "Built for Dealership Teams",
  subtitle = "Empower sales, design, specification, and operations teams to work together in one unified platform.",
  members = defaultMembers,
  ariaLabel,
  className = "",
}: DealershipTeamSectionProps) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <section
      aria-label={ariaLabel ?? title}
      id="team"
      data-section="team"
      className={`relative bg-background py-[var(--section-space)] text-foreground ${className}`}
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col gap-4 text-center max-w-[34em] mx-auto mb-[clamp(2rem,4vw,3.5rem)]">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center justify-center gap-2">
            <span className="size-2 rounded-full bg-primary inline-block" />
            Dealership Team Collaboration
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--gap)]">
          {members.map((member, index) => (
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.08 }}
              className={`group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] ${tints[index % tints.length]} border border-foreground/10 hover:border-foreground/25 transition-all duration-[var(--dur-fast)]`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/10">
                <MotionMedia
                  src={member.imageSrc}
                  alt={member.imageAlt}
                  className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-[var(--dur-medium)] ease-[var(--ease-out)]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 rounded-full bg-background/90 backdrop-blur-sm px-3 py-1 font-mono text-[length:var(--text-label)] font-medium text-foreground uppercase tracking-[var(--label-tracking)] border border-foreground/10">
                  {member.role}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-[length:var(--text-h3)] font-semibold mb-2 [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                  {member.name}
                </h3>
                <p className="text-[length:var(--text-body)] opacity-80 leading-relaxed text-balance [overflow-wrap:anywhere]">
                  {member.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
