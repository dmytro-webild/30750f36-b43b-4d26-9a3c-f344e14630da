import { useState, useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  FileText,
  Layout,
  Palette,
  Box,
  Calendar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Eye,
  Sliders,
} from "lucide-react";
import { BeforeAfterSlider } from "@/components/kit/BeforeAfterSlider";
import { MotionMedia } from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ToolSegment = {
  id: string;
  title: string;
  shortLabel: string;
  badge: string;
  description: string;
  iconName: "FileText" | "Layout" | "Palette" | "Box" | "Calendar";
  inDepthDetails: {
    heading: string;
    highlights: string[];
    specs: { label: string; value: string }[];
  };
  tags: string[];
  imageSrc?: string;
  imageAlt?: string;
  beforeImageSrc?: string;
  afterImageSrc?: string;
  beforeLabel?: string;
  afterLabel?: string;
  color: string;
  position: [number, number, number];
};

const toolSegments: ToolSegment[] = [
  {
    id: "rfp-intake",
    title: "RFP Intake",
    shortLabel: "RFP Intake",
    badge: "AI Bid Ingestion Engine",
    iconName: "FileText",
    description:
      "Automate bid intake, document parsing, furniture spec line items, and client requirements directly into active dealership project workflows.",
    inDepthDetails: {
      heading: "Automated Document Extraction & Spec Line-Item Ingestion",
      highlights: [
        "Instant parsing of PDF bids, Excel room matrices, and CAD spec schedules",
        "Direct line-item mapping to active dealership project worksheets",
        "Smart manufacturer part-number cross-referencing and verification",
      ],
      specs: [
        { label: "Parsing", value: "Instant PDF & Spec Ingestion" },
        { label: "Extraction Accuracy", value: "Automated Line-Item Match" },
        { label: "Supported Files", value: "PDF, XLSX, CSV, DWG Specs" },
      ],
    },
    tags: ["RFP Automation", "Bid Processing", "Spec Ingestion"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9964e104-5a8c-4f0e-a52c-3babdb5383ac.webp?_wi=2",
    imageAlt: "RFP Intake Tool Interface",
    color: "#d97706",
    position: [-3.2, 1.3, -0.2],
  },
  {
    id: "concept-canvas",
    title: "Concept Canvas",
    shortLabel: "Concept Canvas",
    badge: "2D/3D Space Planner",
    iconName: "Layout",
    description:
      "Collaborate on early-stage commercial space planning, furniture layout options, and visual client proposals on a shared canvas.",
    inDepthDetails: {
      heading: "Real-Time Spatial Layout & Proposal Co-Design",
      highlights: [
        "Interactive floorplan drafting with modular typicals and furniture blocks",
        "Live team & client co-design sessions with instant budget calculation",
        "Seamless conversion from initial space plan to finalized client presentation",
      ],
      specs: [
        { label: "Canvas Mode", value: "Vector 2D + Live 3D View" },
        { label: "Collaboration", value: "Multi-User Real-Time Sync" },
        { label: "Block Library", value: "Contract Furniture Typicals" },
      ],
    },
    tags: ["Space Planning", "Layout Concepts", "Visual Proposals"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp?_wi=2",
    imageAlt: "Concept Canvas Interface",
    color: "#c026d3",
    position: [3.2, 1.3, -0.2],
  },
  {
    id: "moodboard",
    title: "Moodboard",
    shortLabel: "Moodboard",
    badge: "Material & Finish Studio",
    iconName: "Palette",
    description:
      "Curate finish palettes, textile options, wood veneers, laminate selections, and manufacturer product finishes into visual boards.",
    inDepthDetails: {
      heading: "Digital Swatch Curation & Finish Palette Studio",
      highlights: [
        "High-definition digital textile, wood grain, stone, and metal finish swatches",
        "Direct manufacturer grade pairing and sample physical request tracking",
        "One-click client presentation export with interactive texture maps",
      ],
      specs: [
        { label: "Swatch Library", value: "Major Contract Manufacturers" },
        { label: "Resolution", value: "Seamless PBR Textures" },
        { label: "Export Formats", value: "Interactive Web & PDF Board" },
      ],
    },
    tags: ["Material Palettes", "Textiles & Veneers", "Visual Styling"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp?_wi=2",
    imageAlt: "Moodboard Interface",
    color: "#9d174d",
    position: [3.4, -1.7, 0.4],
  },
  {
    id: "render-canvas",
    title: "Render Canvas",
    shortLabel: "Render Canvas",
    badge: "3D Visualization Engine",
    iconName: "Box",
    description:
      "Generate high-fidelity 3D spatial visual renderings and real-time furniture model placements to showcase designs before ordering.",
    inDepthDetails: {
      heading: "Photorealistic 3D Spatial Rendering & Interactive View",
      highlights: [
        "Instant cloud rendering from 2D floorplan concept to full 3D environment",
        "Ray-traced lighting, realistic materials, and customizable scene ambiance",
        "Interactive before/after slider comparing raw 2D layout to 3D Render Canvas",
      ],
      specs: [
        { label: "Render Engine", value: "Real-time Cloud GPU Raytracer" },
        { label: "Lighting Modes", value: "Daylight, Studio & Interior Dusk" },
        { label: "Output Quality", value: "Ultra-HD Stills & Interactive Views" },
      ],
    },
    tags: ["3D Rendering", "Spatial Layout", "3D Product Specs"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp?_wi=2",
    imageAlt: "Render Canvas Interface",
    beforeImageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
    afterImageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
    beforeLabel: "2D Floorplan Concept",
    afterLabel: "3D Render Canvas",
    color: "#ea580c",
    position: [0, 2.3, 0.6],
  },
  {
    id: "schedule",
    title: "Schedule",
    shortLabel: "Schedule",
    badge: "Timeline & Order Tracker",
    iconName: "Calendar",
    description:
      "Manage line-item specification schedules, manufacturer order lead times, vendor ship dates, and project milestones in real time—maintaining one record from first request to closeout.",
    inDepthDetails: {
      heading: "Single-Record Specification Schedule & Milestone Sync",
      highlights: [
        "Live line-item lead time calculations across multi-vendor PO orders",
        "Automated alerts for critical path lead times and ship date changes",
        "Single source of truth shared between sales, PMs, installation, and clients",
      ],
      specs: [
        { label: "ERP Sync", value: "Real-time Vendor Logistics API" },
        { label: "Milestones", value: "PO → Production → Ship → Install" },
        { label: "Updates", value: "Automated Weekly Client Progress" },
      ],
    },
    tags: ["Spec Scheduling", "Order Lead Times", "Project Milestones"],
    imageSrc:
      "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/743e34b2-441b-436a-a188-006db1a1a83d.webp?_wi=2",
    imageAlt: "Furniture Specification Schedule Tool Interface",
    color: "#e02678",
    position: [-3.4, -1.7, 0.4],
  },
];

const renderIcon = (name: string, className?: string) => {
  switch (name) {
    case "FileText":
      return <FileText className={className} />;
    case "Layout":
      return <Layout className={className} />;
    case "Palette":
      return <Palette className={className} />;
    case "Box":
      return <Box className={className} />;
    case "Calendar":
      return <Calendar className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

// Module-scope 3D Camera Controller component
function CameraController({ activeSegment }: { activeSegment: ToolSegment | null }) {
  const { camera } = useThree();
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, delta) => {
    const step = Math.min(1, delta * 3.2);

    let targetCamPos: THREE.Vector3;
    let targetLookAt: THREE.Vector3;

    if (activeSegment) {
      const [x, y, z] = activeSegment.position;
      targetCamPos = new THREE.Vector3(x * 0.72, y * 0.72 + 0.25, z + 3.1);
      targetLookAt = new THREE.Vector3(x, y, z);
    } else {
      targetCamPos = new THREE.Vector3(0, 0, 7.8);
      targetLookAt = new THREE.Vector3(0, 0, 0);
    }

    camera.position.lerp(targetCamPos, step);
    currentLook.current.lerp(targetLookAt, step);
    camera.lookAt(currentLook.current);
  });

  return null;
}

// Module-scope 3D Central Core Hub
function CentralCoreHub({ activeId }: { activeId: string | null }) {
  const innerMeshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.y += delta * 0.5;
      innerMeshRef.current.rotation.x += delta * 0.3;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.4;
      ring1Ref.current.rotation.y += delta * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.35;
      ring2Ref.current.rotation.z -= delta * 0.25;
    }
  });

  const isOverview = !activeId;

  return (
    <group position={[0, 0, 0]}>
      {/* Outer rotating halo rings */}
      <group ref={ring1Ref}>
        <mesh>
          <torusGeometry args={[1.8, 0.02, 16, 100]} />
          <meshStandardMaterial
            color={isOverview ? "#38bdf8" : "#94a3b8"}
            emissive={isOverview ? "#0284c7" : "#334155"}
            emissiveIntensity={isOverview ? 0.8 : 0.2}
            transparent
            opacity={0.6}
          />
        </mesh>
      </group>

      <group ref={ring2Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <mesh>
          <torusGeometry args={[2.2, 0.015, 16, 100]} />
          <meshStandardMaterial
            color={isOverview ? "#c084fc" : "#64748b"}
            emissive={isOverview ? "#7e22ce" : "#1e293b"}
            emissiveIntensity={isOverview ? 0.8 : 0.2}
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>

      {/* Geometric Core */}
      <mesh ref={innerMeshRef}>
        <octahedronGeometry args={[0.7, 0]} />
        <meshPhysicalMaterial
          color="#1e293b"
          emissive="#38bdf8"
          emissiveIntensity={0.6}
          roughness={0.2}
          metalness={0.8}
          clearcoat={0.9}
          wireframe
        />
      </mesh>

      <pointLight color="#38bdf8" intensity={2} distance={6} />
    </group>
  );
}

// Module-scope 3D Segment Node item
function SegmentNode3D({
  segment,
  isActive,
  isHovered,
  onSelect,
  onHoverChange,
}: {
  segment: ToolSegment;
  isActive: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHoverChange: (hovered: boolean) => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      const floatY = Math.sin(time * 1.5 + segment.position[0]) * 0.08;
      meshRef.current.position.y = segment.position[1] + floatY;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (isActive ? 1.5 : 0.6);
    }
  });

  const scale = isActive ? 1.25 : isHovered ? 1.15 : 1.0;

  return (
    <group
      ref={meshRef}
      position={segment.position}
      scale={[scale, scale, scale]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHoverChange(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHoverChange(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Pulsing ring indicator */}
      <mesh ref={ringRef}>
        <ringGeometry args={[0.75, 0.82, 32]} />
        <meshBasicMaterial
          color={segment.color}
          transparent
          opacity={isActive ? 0.9 : isHovered ? 0.7 : 0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 3D Node Mesh */}
      <mesh>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
        <meshPhysicalMaterial
          color={isActive ? segment.color : "#0f172a"}
          emissive={segment.color}
          emissiveIntensity={isActive ? 0.8 : isHovered ? 0.5 : 0.25}
          roughness={0.15}
          metalness={0.85}
          clearcoat={1.0}
        />
      </mesh>

      {/* Connection line to center */}
      <line>
        <bufferGeometry
          attach="geometry"
          onUpdate={(geo) => {
            geo.setFromPoints([
              new THREE.Vector3(0, 0, 0),
              new THREE.Vector3(-segment.position[0], -segment.position[1], -segment.position[2]),
            ]);
          }}
        />
        <lineBasicMaterial attach="material" color={segment.color} transparent opacity={isActive ? 0.7 : 0.25} linewidth={1} />
      </line>

      {/* Floating 3D HTML Label */}
      <Html
        position={[0, 0.85, 0]}
        center
        distanceFactor={8}
        zIndexRange={[100, 0]}
        style={{ pointerEvents: "none" }}
      >
        <div
          className={cn(
            "flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-xs font-medium shadow-lg transition-all duration-300 backdrop-blur-md border cursor-pointer pointer-events-auto",
            isActive
              ? "bg-primary text-primary-foreground border-primary shadow-primary/30 scale-110 font-bold"
              : isHovered
              ? "bg-[#241c2a] text-foreground border-white/50 scale-105"
              : "bg-[#18141d]/90 text-foreground/90 border-white/20"
          )}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
        >
          <span
            className="h-2 w-2 rounded-full animate-pulse shrink-0"
            style={{ backgroundColor: segment.color }}
          />
          <span>{segment.title}</span>
          <ChevronRight
            className={cn("h-3 w-3 transition-transform", isActive ? "rotate-90 text-accent" : "opacity-60")}
          />
        </div>
      </Html>
    </group>
  );
}

// Complete 3D Scene Wrapper
function StageScene3D({
  segments,
  activeSegmentId,
  onSelectSegment,
}: {
  segments: ToolSegment[];
  activeSegmentId: string | null;
  onSelectSegment: (id: string | null) => void;
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeSegment = useMemo(
    () => segments.find((s) => s.id === activeSegmentId) ?? null,
    [activeSegmentId, segments]
  );

  return (
    <Canvas
      camera={{ position: [0, 0, 7.8], fov: 45 }}
      className="h-full w-full select-none"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget && activeSegmentId) {
          onSelectSegment(null);
        }
      }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[10, 10, 10]} intensity={1.8} />
      <directionalLight position={[-10, -10, -5]} intensity={0.8} color="#38bdf8" />
      <pointLight position={[0, 0, 2]} intensity={1.2} color="#ffffff" />

      <CameraController activeSegment={activeSegment} />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <CentralCoreHub activeId={activeSegmentId} />

        {segments.map((segment) => (
          <SegmentNode3D
            key={segment.id}
            segment={segment}
            isActive={activeSegmentId === segment.id}
            isHovered={hoveredId === segment.id}
            onSelect={() => onSelectSegment(segment.id)}
            onHoverChange={(hovered) => setHoveredId(hovered ? segment.id : null)}
          />
        ))}
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.5}
        maxPolarAngle={Math.PI / 1.7}
        minPolarAngle={Math.PI / 3}
      />
    </Canvas>
  );
}

type ServicesStackCardsProps = {
  title?: string;
  cta?: { text: string; href: string };
  items?: Partial<ToolSegment>[];
  ariaLabel?: string;
  className?: string;
};

export default function ServicesStackCards({
  title = "Dealership Platform Tools",
  cta = { text: "Book Platform Demo", href: "#contact-arch-window" },
  items,
  ariaLabel,
  className,
}: ServicesStackCardsProps) {
  const reduce = !!useReducedMotion();
  const kit = useKitMotion();

  const activeSegments = useMemo(() => {
    if (!items || items.length === 0) return toolSegments;
    return toolSegments.map((defSegment, idx) => {
      const customItem = items[idx] ?? {};
      return {
        ...defSegment,
        ...customItem,
        inDepthDetails: {
          ...defSegment.inDepthDetails,
          ...(customItem.inDepthDetails ?? {}),
        },
      } as ToolSegment;
    });
  }, [items]);

  const [activeSegmentId, setActiveSegmentId] = useState<string | null>("render-canvas");

  const activeSegment = useMemo(
    () => activeSegments.find((s) => s.id === activeSegmentId) ?? activeSegments[0],
    [activeSegmentId, activeSegments]
  );

  const activeIndex = useMemo(
    () => activeSegments.findIndex((s) => s.id === activeSegmentId),
    [activeSegmentId, activeSegments]
  );

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % activeSegments.length;
    setActiveSegmentId(activeSegments[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + activeSegments.length) % activeSegments.length;
    setActiveSegmentId(activeSegments[prevIdx].id);
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      id="services"
      data-section="services"
      data-scene
      className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header matching site style */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary inline-block" />
              <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold">
                Interactive 3D Ecosystem
              </p>
            </div>
            <h2 className="text-balance text-[length:var(--text-h1)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
              {title}
            </h2>
            <p className="text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground max-w-2xl">
              Click any 3D segment node or select a tool below to zoom into that workflow module, explore in-depth visual details, and view specs.
            </p>
          </div>

          {cta && (
            <a href={cta.href} className="btn-primary shrink-0 whitespace-nowrap self-start lg:self-auto">
              <span className="btn-label">{cta.text}</span>
              <ArrowRight className="size-4" />
            </a>
          )}
        </div>

        {/* 3D Segment Selector Tabs Bar styled to match site tint cards */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-card)] border border-foreground/10 bg-tint-2/60 p-2.5 backdrop-blur-md shadow-md">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSegmentId(null)}
              className={cn(
                "flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border",
                activeSegmentId === null
                  ? "bg-primary text-primary-foreground border-primary shadow-sm font-semibold"
                  : "bg-background/80 text-foreground/80 border-foreground/10 hover:bg-background hover:text-foreground"
              )}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>3D Hub View</span>
            </button>

            {activeSegments.map((segment) => {
              const isActive = activeSegmentId === segment.id;
              return (
                <button
                  key={segment.id}
                  type="button"
                  onClick={() => setActiveSegmentId(segment.id)}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer border",
                    isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-sm font-semibold"
                      : "bg-background/80 text-foreground/80 border-foreground/10 hover:bg-background hover:text-foreground"
                  )}
                >
                  {renderIcon(segment.iconName, "h-3.5 w-3.5")}
                  <span>{segment.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-1 pr-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous tool segment"
              className="rounded-full p-2 hover:bg-foreground/10 text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next tool segment"
              className="rounded-full p-2 hover:bg-foreground/10 text-foreground/70 hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main 3D Model Stage + In-Depth View Container */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Interactive 3D Model Stage Canvas in dark glass frame matching Walkthrough video */}
          <div className="lg:col-span-6 xl:col-span-5 relative min-h-[440px] lg:min-h-[580px] rounded-[var(--radius-card)] border border-foreground/20 bg-[#141019] overflow-hidden shadow-2xl flex flex-col justify-between p-4">
            {/* 3D Scene Background Canvas */}
            <div className="absolute inset-0">
              <StageScene3D
                segments={activeSegments}
                activeSegmentId={activeSegmentId}
                onSelectSegment={(id) => setActiveSegmentId(id)}
              />
            </div>

            {/* Top 3D View Overlay Badge */}
            <div className="relative z-10 flex items-center justify-between gap-2 pointer-events-none">
              <div className="flex items-center gap-2 rounded-full bg-[#1d1724]/90 border border-white/15 px-3 py-1 text-xs text-foreground/90 backdrop-blur-md shadow-md">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
                <span className="font-mono uppercase text-[10px] tracking-wider font-medium">
                  {activeSegmentId ? `Zoomed: ${activeSegment.title}` : "Interactive 3D Orbit"}
                </span>
              </div>

              {activeSegmentId && (
                <button
                  type="button"
                  onClick={() => setActiveSegmentId(null)}
                  className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-[#1d1724]/90 border border-white/20 px-3 py-1 text-xs text-foreground hover:bg-white hover:text-slate-950 transition-all cursor-pointer backdrop-blur-md shadow-md"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset 3D View</span>
                </button>
              )}
            </div>

            {/* Bottom 3D Hint */}
            <div className="relative z-10 flex items-center justify-between text-xs text-foreground/80 pointer-events-none bg-[#1d1724]/90 p-2.5 rounded-xl border border-white/10 backdrop-blur-md shadow-md">
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <Eye className="h-3.5 w-3.5 text-primary" />
                <span>Drag to rotate 3D hub • Click nodes to zoom</span>
              </div>
              <span className="font-mono text-[10px] opacity-75 uppercase hidden sm:inline">
                {activeSegmentId ? `Segment ${activeIndex + 1} of 5` : "5 Tool Segments"}
              </span>
            </div>
          </div>

          {/* Right Column: In-Depth Imagery & Details Panel styled as a site card */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col justify-between rounded-[var(--radius-card)] border border-foreground/10 bg-card p-6 lg:p-8 shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSegmentId ?? "overview"}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: kit.fast, ease: kit.ease }}
                className="flex flex-col h-full justify-between gap-6"
              >
                {/* Header Information */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full shrink-0"
                        style={{ backgroundColor: activeSegment.color }}
                      />
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold">
                        {activeSegment.badge}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activeSegment.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="whitespace-nowrap rounded-full border border-foreground/15 bg-background/80 px-3 py-1 font-mono text-[length:var(--text-small)] uppercase leading-none tracking-[var(--label-tracking)] text-foreground/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] tracking-[var(--heading-tracking)] text-foreground mb-2">
                    {activeSegment.title}
                  </h3>

                  <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                    {activeSegment.description}
                  </p>
                </div>

                {/* In-Depth Imagery Box / Interactive Before After Component */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] border border-foreground/15 bg-black/60 p-2 shadow-md flex items-center justify-center">
                  {activeSegment.beforeImageSrc && activeSegment.afterImageSrc ? (
                    <div className="w-full h-full">
                      <BeforeAfterSlider
                        beforeImageSrc={activeSegment.beforeImageSrc}
                        afterImageSrc={activeSegment.afterImageSrc}
                        beforeAlt={activeSegment.beforeLabel}
                        afterAlt={activeSegment.afterLabel}
                        beforeLabel={activeSegment.beforeLabel}
                        afterLabel={activeSegment.afterLabel}
                      />
                    </div>
                  ) : activeSegment.imageSrc ? (
                    <div className="w-full h-full relative group">
                      <MotionMedia
                        src={activeSegment.imageSrc}
                        alt={activeSegment.imageAlt ?? activeSegment.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain object-center rounded-[calc(var(--radius-image)-0.25rem)] transition-transform duration-500 group-hover:scale-102"
                      />
                      <div className="absolute bottom-3 right-3 rounded-lg bg-black/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white border border-white/10 backdrop-blur-md">
                        In-Depth Tool Preview
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Detailed Highlights & Tech Specifications */}
                <div className="space-y-3 pt-1">
                  <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-2 font-semibold">
                    <Sliders className="h-3.5 w-3.5 text-primary" />
                    <span>In-Depth Capabilities & Technical Specs</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Feature Highlights */}
                    <div className="md:col-span-7 space-y-2">
                      {activeSegment.inDepthDetails.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                          <span className="text-[length:var(--text-body)] opacity-90 leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Spec Badges */}
                    <div className="md:col-span-5 flex flex-col gap-2 justify-center rounded-[var(--radius)] bg-background p-4 border border-foreground/10">
                      {activeSegment.inDepthDetails.specs.map((spec, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs font-mono">
                          <span className="text-muted-foreground">{spec.label}:</span>
                          <span className="font-semibold text-primary">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-foreground/10">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="btn-secondary text-xs py-2 px-3 flex items-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Prev Tool</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="btn-secondary text-xs py-2 px-3 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Next Tool</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {cta && (
                    <a
                      href={cta.href}
                      className="btn-primary text-xs py-2.5 px-4 flex items-center gap-2"
                    >
                      <span className="btn-label">Demo {activeSegment.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
