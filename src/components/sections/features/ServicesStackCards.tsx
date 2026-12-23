import CurvedProjectReel, { type CurvedModuleItem } from "@/components/showcase/CurvedProjectReel";

const defaultModules: CurvedModuleItem[] = [
  {
    id: "dashboard",
    title: "The Dashboard",
    description: "The dashboard turns project activity into an ownership view.",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175053-lc2b98wj.png?_wi=1",
  },
  {
    id: "rfp-intake",
    title: "01 RFP Intake",
    description: "Scope is extracted, gaps are surfaced and RFI questions are created.",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798064175055-t7gunvlm.png?_wi=1",
  },
  {
    id: "concept-canvas",
    title: "02 Concept Canvas",
    description: "Concept Canvas keeps room by room product visual direction together.",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296812-o29ttmxh.png",
  },
  {
    id: "moodboard",
    title: "03 Moodboard",
    description: "Bring all of your ideas into one place and share with your client.",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296815-s7kdwhfd.png",
  },
  {
    id: "schedule-budget",
    title: "04 Schedule",
    description: "The budget is built directly from the same project record.",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296815-22yrnxud.png",
  },
  {
    id: "schedule-alternates",
    title: "05 Schedule - Alternates",
    description: "Show alternates in the budget so your customer can select options.",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296816-qecy9l1t.png",
  },
  {
    id: "schedule-library",
    title: "06 Schedule - Product Library",
    description: "The product library makes every project faster.",
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1798065296816-i4os3f2m.png",
  },
];

type ServicesStackCardsProps = {
  title?: string;
  ariaLabel?: string;
  className?: string;
};

export default function ServicesStackCards({
  title = "Dealership Platform Tools",
  ariaLabel,
}: ServicesStackCardsProps) {
  return (
    <CurvedProjectReel
      items={defaultModules}
      label={`[ ${title.toUpperCase()} ]`}
      ariaLabel={ariaLabel ?? title}
      sectionId="services"
      runway={160}
    />
  );
}
