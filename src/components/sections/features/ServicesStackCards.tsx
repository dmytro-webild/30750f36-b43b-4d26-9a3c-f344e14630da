import PinnedFoldCardStack, { type FoldCardItem } from "@/components/showcase/PinnedFoldCardStack";

const defaultModules: FoldCardItem[] = [
  {
    id: "dashboard",
    title: "The Dashboard",
    badge: "PIPELINE OVERVIEW",
    description: "The dashboard turns project activity into an ownership view—what is moving, what is stuck, and what needs attention.",
    tags: ["Pipeline Overview", "Project Activity", "Ownership View"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175053-lc2b98wj.png?_wi=1",
    href: "#contact-arch-window",
  },
  {
    id: "rfp-intake",
    title: "01 RFP Intake",
    badge: "BID INGESTION & SPECS",
    description: "Scope is extracted, gaps are surfaced, and RFI questions are created before the project gets re-keyed into another file.",
    tags: ["RFP Extraction", "RFI Questions", "Vendor Reachout"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175055-t7gunvlm.png?_wi=1",
    href: "#contact-arch-window",
  },
  {
    id: "concept-canvas",
    title: "02 Concept Canvas",
    badge: "2D & 3D SPACE PLANNER",
    description: "Concept Canvas keeps room-by-room product visual direction together for layout co-design and client proposals.",
    tags: ["Space Planning", "Layout Concepts", "Visual Proposals"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296812-o29ttmxh.png",
    href: "#contact-arch-window",
  },
  {
    id: "moodboard",
    title: "03 Moodboard",
    badge: "FINISH PALETTES & TEXTILES",
    description: "Bring all of your ideas into one place, curate finish palettes, and share with your client for fast sign-off.",
    tags: ["Finish Palettes", "Material Selection", "Client Sharing"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296815-s7kdwhfd.png",
    href: "#contact-arch-window",
  },
  {
    id: "schedule-budget",
    title: "04 Schedule",
    badge: "PROJECT BUDGET & QUANTITIES",
    description: "The budget is built directly from the same project record with automated line-item specs and lead times.",
    tags: ["Automated Budgeting", "Line Items", "Lead Times"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296815-22yrnxud.png",
    href: "#contact-arch-window",
  },
  {
    id: "schedule-alternates",
    title: "05 Schedule - Alternates",
    badge: "OPTIONS & COMPARISONS",
    description: "Show alternates in the budget so your customer can select options and compare cost tiers effortlessly.",
    tags: ["Option Sets", "Tiered Pricing", "Client Selection"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296816-qecy9l1t.png",
    href: "#contact-arch-window",
  },
  {
    id: "schedule-library",
    title: "06 Schedule - Product Library",
    badge: "GLOBAL ASSET CATALOG",
    description: "The product library makes every project faster with reusable vendor specs, pricing, and finish rules.",
    tags: ["Vendor Catalog", "Reusable Specs", "Fast Bidding"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296816-i4os3f2m.png",
    href: "#contact-arch-window",
  },
  {
    id: "schedule-spec-sheets",
    title: "07 schedule- spec sheets",
    badge: "AUTOMATED SPEC SHEETS",
    description: "the spec sheets are created automatically from the schedule/budget. no re-keying.",
    tags: ["Auto-Generated", "No Re-Keying", "Closeout Ready"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798488524261-b97qaj47.webp",
    imageAlt: "Automated schedule spec sheets generated from project record",
    href: "#contact-arch-window",
    hideButton: true,
  },
];

type ServicesStackCardsProps = {
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function ServicesStackCards({
  title = "Dealership Platform Tools",
  description = "One record from first request to closeout. Explore the core modules that accelerate commercial furniture operations.",
  ariaLabel,
  className,
}: ServicesStackCardsProps) {
  return (
    <PinnedFoldCardStack
      title={title}
      description={description}
      badge="[ DEALERSHIP PLATFORM TOOLS ]"
      items={defaultModules}
      ariaLabel={ariaLabel ?? title}
      className={className}
    />
  );
}
