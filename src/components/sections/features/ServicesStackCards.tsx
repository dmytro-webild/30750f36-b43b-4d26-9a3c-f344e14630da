import CurvedProjectReel, { type CurvedModuleItem } from "@/components/showcase/CurvedProjectReel";

const defaultModules: CurvedModuleItem[] = [
  {
    id: "dashboard",
    title: "THE DASHBOARD",
    badge: "[ PIPELINE OVERVIEW ]",
    subtitle: "See the entire pipeline without asking for an update.",
    description:
      "The dashboard turns project activity into an ownership view— what is moving, what is stuck and what needs attention",
    tags: ["Pipeline Overview", "Project Activity", "Ownership View"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175053-lc2b98wj.png",
    href: "#contact-arch-window",
  },
  {
    id: "rfp-intake",
    title: "01 RFP Intake",
    badge: "[ BID INGESTION & SPECS ]",
    subtitle: "Scope is extracted, gaps are surfaced and RFI questions are created.",
    description:
      "Scope is extracted, gaps are surfaced and RFI questions are created before the project gets re-keyed into another file. Vendor reach out list is also created to keep you on track and quotes organized.",
    tags: ["Scope Extraction", "RFI Questions", "Vendor Reachout"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175055-t7gunvlm.png",
    href: "#contact-arch-window",
  },
  {
    id: "concept-canvas",
    title: "02 Concept Canvas",
    badge: "[ 2D & 3D SPACE PLANNER ]",
    subtitle: "Real-Time Spatial Layout & Proposal Co-Design.",
    description:
      "Collaborate on early-stage commercial space planning, furniture layout options, and visual client proposals on a shared canvas.",
    tags: ["Space Planning", "Layout Concepts", "Visual Proposals"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
    href: "#contact-arch-window",
  },
  {
    id: "moodboard",
    title: "03 Moodboard",
    badge: "[ FINISH & MATERIAL STUDIO ]",
    subtitle: "Digital Swatch Curation & Finish Palette Studio.",
    description:
      "Curate finish palettes, textile options, wood veneers, laminate selections, and manufacturer product finishes into visual boards.",
    tags: ["Material Palettes", "Textiles & Veneers", "Visual Styling"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp",
    href: "#contact-arch-window",
  },
  {
    id: "render-canvas",
    title: "04 Render Canvas",
    badge: "[ 3D VISUALIZATION ENGINE ]",
    subtitle: "Photorealistic 3D Spatial Rendering & Interactive View.",
    description:
      "Generate high-fidelity 3D spatial visual renderings and real-time furniture model placements to showcase designs before ordering.",
    tags: ["3D Rendering", "Spatial Layout", "3D Product Specs"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
    href: "#contact-arch-window",
  },
  {
    id: "schedule",
    title: "05 Schedule",
    badge: "[ TIMELINE & MILESTONE SYNC ]",
    subtitle: "Single-Record Specification Schedule & Milestone Sync.",
    description:
      "Manage line-item specification schedules, manufacturer order lead times, vendor ship dates, and project milestones in real time—maintaining one record from first request to closeout.",
    tags: ["Spec Scheduling", "Order Lead Times", "Project Milestones"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/743e34b2-441b-436a-a188-006db1a1a83d.webp",
    href: "#contact-arch-window",
  },
];

type ServicesStackCardsProps = {
  title?: string;
  cta?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

export default function ServicesStackCards({
  title = "Dealership Platform Tools",
  cta = { text: "Book Platform Demo", href: "#contact-arch-window" },
  ariaLabel,
}: ServicesStackCardsProps) {
  return (
    <CurvedProjectReel
      items={defaultModules}
      label={`[ ${title.toUpperCase()} ]`}
      linkText={cta.text}
      ariaLabel={ariaLabel ?? title}
      sectionId="services"
    />
  );
}
