import { Fragment, useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import { MotionMedia } from "@/components/kit/Media";
import { BeforeAfterSlider } from "@/components/kit/BeforeAfterSlider";
import { CheckCircle2, ArrowRight, Film, Play, Pause, Volume2, VolumeX, Maximize, Lock } from "lucide-react";
import DealershipTeamSection from "./DealershipTeamSection";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutBlurStatementVideoProps = {
  title?: string;
  curveLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  playLabel?: string;
  pauseLabel?: string;
  ariaLabel?: string;
  className?: string;
};

type ModuleItem = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  imageSrc?: string;
  imageAlt?: string;
  beforeImageSrc?: string;
  afterImageSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
};

type ProblemItem = {
  number: string;
  badge: string;
  title: string;
  description: string;
  details: string;
  tags: string[];
  costBreakdown?: {
    requests: {
      label: string;
      value: string;
      subtitle: string;
      detail: string;
    };
    teamTime: {
      label: string;
      value: string;
      subtitle: string;
      detail: string;
    };
    lost: {
      label: string;
      value: string;
      subtitle: string;
      detail: string;
    };
    footerNote: string;
  };
};

const tints = ["bg-tint-1", "bg-tint-2", "bg-tint-3"];

const platformModules: ModuleItem[] = [
  {
    number: "01",
    title: "RFP Intake",
    description: "Automate bid intake, document parsing, furniture spec line items, and client requirements directly into active dealership project workflows.",
    tags: ["RFP Automation", "Bid Processing", "Spec Ingestion"],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9964e104-5a8c-4f0e-a52c-3babdb5383ac.webp?_wi=2",
    imageAlt: "RFP Intake Tool Interface",
  },
  {
    number: "02",
    title: "Concept Canvas",
    description: "Collaborate on early-stage commercial space planning, furniture layout options, and visual client proposals on a shared canvas.",
    tags: ["Space Planning", "Layout Concepts", "Visual Proposals"],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp?_wi=2",
    imageAlt: "Concept Canvas Interface",
  },
  {
    number: "03",
    title: "Moodboard",
    description: "Curate finish palettes, textile options, wood veneers, laminate selections, and manufacturer product finishes into visual boards.",
    tags: ["Material Palettes", "Textiles & Veneers", "Visual Styling"],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/9416cac2-638a-44ab-b3d2-566ae24dc88b.webp?_wi=2",
    imageAlt: "Moodboard Interface",
  },
  {
    number: "04",
    title: "Render Canvas",
    description: "Generate high-fidelity 3D spatial visual renderings and real-time furniture model placements with an interactive before-and-after slider comparison.",
    tags: ["3D Rendering", "Spatial Layout", "3D Product Specs"],
    beforeImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/4616eeba-3cdc-4333-82f5-95dcf9830b50.webp",
    afterImageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/93e9917f-e0e8-4311-a875-7e8094786979.webp",
    beforeAlt: "2D Floorplan Concept Layout",
    afterAlt: "High-Fidelity 3D Render Canvas",
    beforeLabel: "2D Floorplan Concept",
    afterLabel: "3D Render Canvas",
  },
  {
    number: "05",
    title: "Schedule",
    description: "Manage line-item specification schedules, manufacturer order lead times, vendor ship dates, and project milestones in real time—maintaining one record from first request to closeout.",
    tags: ["Spec Scheduling", "Order Lead Times", "Project Milestones"],
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/site/743e34b2-441b-436a-a188-006db1a1a83d.webp?_wi=2",
    imageAlt: "Furniture Specification Schedule Tool Interface",
  },
];

const problemCards: ProblemItem[] = [
  {
    number: "01",
    badge: "Intake & RFP Parsing",
    title: "READING THE REQUEST",
    description: "5+ files per RFP. Some never get read.",
    details: "Valuable sales hours are consumed sifting through multi-page RFP documents, line-item specs, and addendums manually before any real design work even begins.",
    tags: ["5+ RFP Files", "Unread Specs", "Intake Delay"],
  },
  {
    number: "02",
    badge: "Design Capacity",
    title: "DESIGN CAPACITY",
    description: "Days waiting on renders while the bid clock runs.",
    details: "Commercial space planning and high-quality 3D rendering teams face endless backlogs, slowing down proposal turnarounds while client decision deadlines tick away.",
    tags: ["3-5 Day Delay", "Render Backlog", "Clock Ticking"],
  },
  {
    number: "03",
    badge: "WHAT IT COSTS TODAY",
    title: "EVEN 2 BID REQUESTS A MONTH ADDS UP FAST.",
    description: "And this doesn't even include project work.",
    details: "Example: 5 people, 40 hours each, and a 1-in-3 win rate.",
    tags: [],
    costBreakdown: {
      requests: {
        label: "REQUESTS",
        value: "24",
        subtitle: "Requests a year",
        detail: "Two a month, a real small dealer's pace.",
      },
      teamTime: {
        label: "TEAM TIME",
        value: "$480K",
        subtitle: "Spent building them",
        detail: "24 requests × 5 people × 40 hours.",
      },
      lost: {
        label: "LOST",
        value: "$320K",
        subtitle: "On requests you lose",
        detail: "At 1 win in 3, 16 of those 24 requests do not convert.",
      },
      footerNote: "Example: 5 people, 40 hours each, and a 1-in-3 win rate.",
    },
  },
];

const solutionSteps = [
  {
    step: "1",
    title: "INTAKE — READ EVERY REQUEST.",
    description: "Upload the RFP's 5+ files. Scope, gaps and RFI questions drafted.",
  },
  {
    step: "2",
    title: "CONCEPT — SHOW OPTIONS FAST.",
    description: "Room-by-room product direction. Clients add feedback.",
  },
  {
    step: "3",
    title: "RENDER — SELL THE ROOM.",
    description: "Product board to image in minutes. Swap products, change finishes.",
  },
  {
    step: "4",
    title: "MOODBOARD — CURATE FINISH PALETTES.",
    description: "Curate finish palettes, textile options, wood veneers, and visual styling.",
  },
  {
    step: "5",
    title: "BUDGET & SIGN-OFF — PRICE & CLOSE CLEAN.",
    description: "Quantities, pricing, lead times, and timestamped client approvals with closeout spec sheets.",
  },
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

type ProblemCardProps = {
  item: ProblemItem;
  index: number;
  last: boolean;
  reduce: boolean;
};

const ProblemStackCard = ({ item, index, last, reduce }: ProblemCardProps) => {
  const kit = useKitMotion();
  const sentinelRef = useRef<HTMLLIElement>(null);
  const cardRef = useRef<HTMLLIElement>(null);
  const inView = useInView(cardRef, { once: true, amount: 0.15 });
  const { scrollYProgress } = useScroll({
    target: sentinelRef,
    offset: ["start end", "start start"],
  });

  const active = !reduce && !last;
  const scale = useTransform(scrollYProgress, (v) => (active ? 1 - clamp01(v) * 0.05 : 1));
  const dim = useTransform(scrollYProgress, (v) => (active ? clamp01(v) * 0.16 : 0));
  const step = Math.min(index, 5);

  const isWhiteCard = item.number === "01" || item.number === "02" || item.number === "03" || index <= 2;

  const cardTints = [
    "bg-white text-black border-black/15",
    "bg-white text-black border-black/15",
    "bg-white text-black border-black/15",
    "bg-tint-3 text-foreground border-foreground/15",
  ];

  return (
    <>
      <motion.li
        ref={cardRef}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: kit.base, ease: kit.ease }}
        style={
          reduce
            ? undefined
            : {
                top: `calc(clamp(4rem, 3rem + 2.5vw, 6rem) + ${step} * clamp(0.75rem, 0.5rem + 0.8vw, 1.25rem))`,
              }
        }
        className={cn("relative", !reduce && "sticky", index > 0 && "mt-[clamp(1rem,2vw,1.5rem)]")}
      >
        <motion.div
          style={{ scale }}
          className={cn(
            "relative origin-top overflow-hidden rounded-[var(--radius-card)] p-6 md:p-10 border shadow-2xl transition-shadow",
            isWhiteCard ? "bg-white text-black border-black/15" : cardTints[index % cardTints.length]
          )}
        >
          {/* Subtle background glow effect */}
          <div className="absolute -top-24 -right-24 size-80 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start relative z-10">
            {/* Left Column: Number & Badge & Title */}
            <div className={cn("flex flex-col gap-4", item.costBreakdown ? "lg:col-span-4" : "lg:col-span-5")}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl md:text-3xl font-bold shrink-0 text-current opacity-90">
                  {item.number}
                </span>
                <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] px-3 py-1 rounded-full border border-current/20 bg-current/10 backdrop-blur-sm text-current font-medium">
                  {item.badge}
                </span>
              </div>
              <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold tracking-[var(--heading-tracking)] leading-[1.08] text-balance text-current">
                {item.title}
              </h3>
              <p className="font-mono text-base md:text-lg font-medium text-current/80 leading-snug">
                {item.description}
              </p>
            </div>

            {/* Right Column: Detailed body & tags OR cost breakdown */}
            {item.costBreakdown ? (
              <div className="lg:col-span-8 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-current/15 pt-6 lg:pt-0 lg:pl-8">
                <div className="relative">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 items-stretch relative">
                    {/* Sub-box 1: Requests */}
                    <div className="rounded-[var(--radius-card)] bg-[#f4f1ea] border border-black/10 p-5 flex flex-col justify-between gap-3 shadow-sm text-black">
                      <div className="space-y-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#786028]">
                          {item.costBreakdown.requests.label}
                        </span>
                        <div className="text-3xl md:text-4xl font-bold font-serif tracking-tight text-black">
                          {item.costBreakdown.requests.value}
                        </div>
                        <div className="font-serif text-base font-semibold text-black leading-snug">
                          {item.costBreakdown.requests.subtitle}
                        </div>
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                        {item.costBreakdown.requests.detail}
                      </p>
                    </div>

                    {/* Circle Arrow 1 (Desktop) */}
                    <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-[33.33%] -translate-x-1/2 z-20 size-7 rounded-full bg-black text-white items-center justify-center shadow-md pointer-events-none">
                      <ArrowRight className="size-3.5" />
                    </div>

                    {/* Sub-box 2: Team Time */}
                    <div className="rounded-[var(--radius-card)] bg-[#f4f1ea] border border-black/10 p-5 flex flex-col justify-between gap-3 shadow-sm text-black">
                      <div className="space-y-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#786028]">
                          {item.costBreakdown.teamTime.label}
                        </span>
                        <div className="text-3xl md:text-4xl font-bold font-serif tracking-tight text-[#786028]">
                          {item.costBreakdown.teamTime.value}
                        </div>
                        <div className="font-serif text-base font-semibold text-black leading-snug">
                          {item.costBreakdown.teamTime.subtitle}
                        </div>
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                        {item.costBreakdown.teamTime.detail}
                      </p>
                    </div>

                    {/* Circle Arrow 2 (Desktop) */}
                    <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-[66.66%] -translate-x-1/2 z-20 size-7 rounded-full bg-black text-white items-center justify-center shadow-md pointer-events-none">
                      <ArrowRight className="size-3.5" />
                    </div>

                    {/* Sub-box 3: Lost */}
                    <div className="rounded-[var(--radius-card)] bg-[#856a29] border border-[#6e561e] p-5 flex flex-col justify-between gap-3 shadow-md text-white">
                      <div className="space-y-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-amber-200/90">
                          {item.costBreakdown.lost.label}
                        </span>
                        <div className="text-3xl md:text-4xl font-bold font-serif tracking-tight text-white">
                          {item.costBreakdown.lost.value}
                        </div>
                        <div className="font-serif text-base font-semibold text-white leading-snug">
                          {item.costBreakdown.lost.subtitle}
                        </div>
                      </div>
                      <p className="text-xs text-amber-100/85 leading-relaxed font-sans">
                        {item.costBreakdown.lost.detail}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs font-mono text-neutral-500 tracking-wide mt-1">
                  {item.costBreakdown.footerNote}
                </p>
              </div>
            ) : (
              <div className="lg:col-span-7 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-current/15 pt-6 lg:pt-0 lg:pl-8">
                <div className="space-y-4">
                  <p className="text-[length:var(--text-body)] text-current/90 leading-relaxed font-normal">
                    {item.details}
                  </p>
                </div>

                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {item.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="whitespace-nowrap rounded-full border border-current/25 bg-current/5 px-3.5 py-1 font-mono text-[length:var(--text-small)] uppercase leading-none tracking-[var(--label-tracking)] text-current/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <motion.div aria-hidden="true" style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-black" />
        </motion.div>
      </motion.li>
      <li ref={sentinelRef} aria-hidden="true" className="h-0 list-none" />
    </>
  );
};

type WalkthroughVideoRevealProps = {
  videoSrc: string;
  title?: string;
  subtitle?: string;
};

const WalkthroughVideoReveal = ({
  videoSrc,
  title = "SEE THE PLATFORM IN ACTION",
  subtitle = "Experience how D3 Studio connects bid intake, space planning, 3D renders, finish palettes, and client sign-off in a single interactive record.",
}: WalkthroughVideoRevealProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);

  // Synchronize DOM video.muted with isMuted state
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Mouse 3D Tilt values
  const [tilt, setTilt] = useState({ rx: 4, ry: -3 });

  // Scroll Entrance 3D Transform
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const scrollRotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const scrollY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const scrollOpacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const ry = ((x - centerX) / centerX) * 8;
    const rx = -((y - centerY) / centerY) * 8;
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    if (isPlaying) setShowControls(false);
    setTilt({ rx: 4, ry: -3 });
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = isMuted;
      void video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      void video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    setCurrentTime(video.currentTime);
    setDuration(video.duration || 0);
    if (video.duration) {
      setProgress((video.currentTime / video.duration) * 100);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * video.duration;
    video.currentTime = newTime;
    setCurrentTime(newTime);
    setProgress((newTime / video.duration) * 100);
  };

  const toggleFullscreen = () => {
    const container = containerRef.current;
    if (!container) return;
    if (!document.fullscreenElement) {
      void container.requestFullscreen();
    } else {
      void document.exitFullscreen();
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds === 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <div ref={sectionRef} className="mx-auto mt-20 w-[var(--container)] flex flex-col gap-6">
      <div className="relative rounded-[var(--radius-card)] bg-tint-2 p-6 md:p-12 border border-foreground/10 shadow-2xl space-y-8 overflow-hidden">
        {/* Soft Ambient Background Glow */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-4/5 h-64 bg-gradient-to-r from-white/10 via-zinc-400/10 to-white/10 blur-3xl rounded-full pointer-events-none animate-pulse" />

        {/* Section Header */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-foreground/10 pb-6">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-semibold flex items-center gap-2">
              <Film className="size-4 text-primary" />
              INTERACTIVE WALKTHROUGH DEMO
            </span>
            <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold tracking-[var(--heading-tracking)] text-foreground">
              {title}
            </h3>
            <p className="text-[length:var(--text-body)] text-muted-foreground font-medium">
              {subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider bg-background/90 hover:bg-background transition-all px-4 py-2.5 rounded-full border border-foreground/20 self-start md:self-auto cursor-pointer shadow-md hover:shadow-lg group"
          >
            {isMuted ? (
              <>
                <VolumeX className="size-4 text-zinc-400 group-hover:scale-110 transition-transform" />
                <span className="text-foreground font-medium">Sound Muted — Click for Audio</span>
              </>
            ) : (
              <>
                <Volume2 className="size-4 text-white animate-pulse group-hover:scale-110 transition-transform" />
                <span className="text-white font-semibold">Sound On 🔊</span>
              </>
            )}
          </button>
        </div>

        {/* 3D-Perspective Floating Glass Container Wrap */}
        <div className="relative z-10 py-4 [perspective:1400px]">
          {/* Multi-layer Ambient Backlight Glow behind 3D Frame */}
          <div className="absolute -inset-4 md:-inset-8 rounded-[calc(var(--radius-image)+1rem)] bg-gradient-to-r from-white/20 via-zinc-400/20 to-white/20 blur-3xl opacity-80 animate-pulse pointer-events-none" />
          <div className="absolute -inset-2 rounded-[calc(var(--radius-image)+0.5rem)] bg-white/10 blur-xl opacity-60 pointer-events-none" />

          {/* Motion 3D Glass Container with Scroll Entrance + Mouse Interactive Tilt */}
          <motion.div
            ref={containerRef}
            style={
              reduce
                ? undefined
                : {
                    rotateX: scrollRotateX,
                    scale: scrollScale,
                    y: scrollY,
                    opacity: scrollOpacity,
                    transformStyle: "preserve-3d",
                  }
            }
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={handleMouseLeave}
            className="relative rounded-[var(--radius-image)] border border-white/20 border-t-white/40 border-l-white/30 bg-[#121212]/90 backdrop-blur-2xl p-2.5 md:p-5 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.9)] group"
          >
            {/* Additional Mouse Tilt Inner Container */}
            <motion.div
              animate={reduce ? undefined : { rotateX: tilt.rx, rotateY: tilt.ry }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full"
            >
              {/* Glass Specular Reflection Highlight Overlay */}
              <div className="absolute inset-0 rounded-[calc(var(--radius-image)-0.25rem)] bg-gradient-to-br from-white/15 via-white/5 to-transparent pointer-events-none z-20" />

              {/* Studio Device Frame Header Bar */}
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/15 bg-[#18181b]/90 backdrop-blur-md rounded-t-[calc(var(--radius-image)-0.5rem)] mb-2.5 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-zinc-600/90 shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
                  <div className="size-3 rounded-full bg-zinc-500/90 shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
                  <div className="size-3 rounded-full bg-zinc-400/90 shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
                </div>

                <div className="flex items-center gap-2 bg-black/90 border border-white/15 px-4 py-1 rounded-full text-foreground/80 font-mono text-xs max-w-[220px] md:max-w-md truncate shadow-inner">
                  <Lock className="size-3.5 text-zinc-400 shrink-0" />
                  <span className="truncate tracking-wide">d3studio.app/walkthrough-demo</span>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white bg-white/10 border border-white/20 px-2.5 py-1 rounded-md shadow-sm">
                  <span className="size-2 rounded-full bg-white animate-ping" />
                  <span>HD 3D DEMO</span>
                </div>
              </div>

              {/* Video Player Container */}
              <div
                className="relative aspect-[16/9] w-full bg-black rounded-[calc(var(--radius-image)-0.75rem)] overflow-hidden cursor-pointer shadow-inner z-10"
                onClick={togglePlay}
              >
                <video
                  ref={videoRef}
                  src={videoSrc}
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onTimeUpdate={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="h-full w-full object-contain"
                />

                {/* Central Big Play/Pause Button Overlay with Concentric Pulse Rings */}
                <div
                  className={cn(
                    "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto transition-all duration-300 z-30",
                    isPlaying && !showControls ? "opacity-0 pointer-events-none scale-90" : "opacity-100 scale-100"
                  )}
                >
                  {/* Concentric Pulse Rings */}
                  <div className="absolute -inset-4 rounded-full bg-white/35 animate-ping opacity-75 pointer-events-none" />
                  <div className="absolute -inset-8 rounded-full bg-white/20 animate-pulse pointer-events-none" />
                  <div className="absolute -inset-12 rounded-full bg-white/10 animate-pulse pointer-events-none duration-1000" />

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePlay();
                    }}
                    aria-label={isPlaying ? "Pause walkthrough video" : "Play walkthrough video"}
                    className="relative grid size-16 md:size-22 place-items-center rounded-full bg-white text-black shadow-[0_0_40px_rgba(255,255,255,0.8)] backdrop-blur-md transition-transform duration-300 hover:scale-110 active:scale-95 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="size-7 md:size-10 fill-current text-black" />
                    ) : (
                      <Play className="size-7 md:size-10 fill-current text-black ml-1" />
                    )}
                  </button>
                </div>

                {/* Bottom Floating Glass Control Bar */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={cn(
                    "absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/95 via-black/85 to-transparent flex flex-col gap-2.5 transition-opacity duration-300 z-30",
                    showControls || !isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
                  )}
                >
                  {/* Scrubber / Timeline Progress Bar */}
                  <div
                    onClick={handleSeek}
                    className="relative h-2 w-full bg-[#27272a]/90 rounded-full cursor-pointer overflow-hidden group/track"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-zinc-300 to-white rounded-full transition-all duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Controls Row */}
                  <div className="flex items-center justify-between text-foreground/90">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-foreground/90 hover:text-white transition-colors cursor-pointer"
                      >
                        {isPlaying ? <Pause className="size-5" /> : <Play className="size-5" />}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        className="flex items-center gap-1.5 p-1.5 rounded-lg hover:bg-white/10 text-foreground/90 hover:text-white transition-colors font-mono text-xs cursor-pointer"
                      >
                        {isMuted ? (
                          <>
                            <VolumeX className="size-5 text-zinc-400" />
                            <span className="hidden sm:inline text-zinc-400 font-medium">Unmute</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="size-5 text-white" />
                            <span className="hidden sm:inline text-white font-medium">Sound On</span>
                          </>
                        )}
                      </button>

                      <span className="font-mono text-xs text-muted-foreground">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-foreground/90 hover:text-white transition-colors cursor-pointer"
                      >
                        <Maximize className="size-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* "Click for Audio" Pulse Indicator Below the Frame */}
          <div className="mt-6 flex items-center justify-center">
            <button
              type="button"
              onClick={toggleMute}
              className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-background/95 hover:bg-background border border-foreground/20 shadow-lg hover:shadow-xl transition-all duration-300 text-xs font-mono uppercase tracking-wider text-foreground cursor-pointer"
            >
              <span className="relative flex size-3 items-center justify-center">
                <span className={cn("absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping", isMuted ? "bg-zinc-400" : "bg-white")} />
                <span className={cn("relative inline-flex size-2.5 rounded-full", isMuted ? "bg-zinc-400" : "bg-white")} />
              </span>
              {isMuted ? (
                <>
                  <VolumeX className="size-4 text-zinc-400 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold text-foreground">Click for Audio</span>
                  <span className="text-muted-foreground text-[10px] lowercase font-sans">(sound is muted)</span>
                </>
              ) : (
                <>
                  <Volume2 className="size-4 text-white group-hover:scale-110 transition-transform" />
                  <span className="font-semibold text-white">Audio Playing</span>
                  <span className="text-muted-foreground text-[10px] lowercase font-sans">(click to mute)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutBlurStatementVideo = ({
  title = "THE PROBLEM",
  curveLabel,
  imageSrc,
  imageAlt = "Contract Furniture Dealership Workflow Platform Interface",
  videoSrc,
  playLabel = "Play overview",
  pauseLabel = "Pause overview",
  ariaLabel,
  className,
}: AboutBlurStatementVideoProps) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const words = title.split(/\s+/).filter(Boolean);

  const grow = useScroll({ target: mediaRef, offset: ["start end", "start start"] });
  const clipPath = useTransform(grow.scrollYProgress, (p) => {
    const a = 1 - clamp01(p);
    return `inset(0% calc((100% - var(--container)) / 2 * ${a}) ${a * 22}% calc((100% - var(--container)) / 2 * ${a}) round calc(var(--radius-image) * ${a}))`;
  });

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      void video.play().catch(() => {});
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background pb-[var(--section-space)] text-foreground [:has(>&)]:bg-transparent!", className)}
    >
      {/* Top Section Header with optional badge and Tagline title */}
      <div className="relative pt-16 pb-4 w-full flex flex-col items-center justify-center text-center">
        <div className="flex flex-col items-center gap-3">
          <motion.svg
            viewBox="0 0 40 40"
            aria-hidden="true"
            initial={reduce ? false : { rotate: -90, scale: 0.6 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: kit.ease }}
            className="size-6 lg:size-8 text-foreground/70"
          >
            <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M20 8v24M8 20h24" stroke="currentColor" strokeWidth="1" />
          </motion.svg>
          <div className="h-8 w-px">
            <DrawOnScroll d="M0.5 0 V48" viewBox="0 0 1 48" strokeWidth={1} className="h-full text-current opacity-50" />
          </div>
          {curveLabel && curveLabel.trim().toUpperCase() !== title.trim().toUpperCase() && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: kit.base, ease: kit.ease }}
              className="flex items-center gap-2 text-center text-[length:var(--text-small)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground before:h-2.5 before:w-2.5 before:shrink-0 before:rounded-full before:bg-primary before:content-['']"
            >
              {curveLabel.replace(/^\(\s*|\s*\)$/g, "")}
            </motion.p>
          )}
        </div>
      </div>
      <div className="mx-auto w-[var(--container)] pb-[clamp(1.5rem,3vw,2.5rem)] pt-2 text-center flex justify-center">
        <h2 ref={titleRef} className="max-w-[28em] text-balance text-[length:var(--text-h2)] leading-[1.08] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
          <p className="sr-only">{title}</p>
          <div aria-hidden="true">
            {words.map((word, index) => (
              <Fragment key={index}>
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: kit.distance }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.04 }}
                  className="inline-block"
                >
                  {word}
                </motion.div>
                {index < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </div>
        </h2>
      </div>

      {(imageSrc || videoSrc) && (
        <div ref={mediaRef} className="relative min-h-[45vh] lg:min-h-[55vh] w-full flex items-center justify-center py-4 px-2">
          <motion.div data-nav-dark style={reduce ? undefined : { clipPath }} className="relative aspect-[16/10] w-full max-w-[var(--container)] overflow-hidden rounded-[var(--radius-image)] border border-foreground/15 bg-black/80 p-2 md:p-4 shadow-2xl will-change-[clip-path]">
            {videoSrc ? (
              <motion.video
                ref={videoRef}
                src={videoSrc}
                poster={imageSrc}
                muted
                loop
                playsInline
                preload="metadata"
                onClick={toggle}
                aria-label={imageAlt || undefined}
                className="h-full w-full cursor-pointer object-contain object-center rounded-[calc(var(--radius-image)-0.5rem)]"
              />
            ) : (
              <MotionMedia
                src={imageSrc!}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain object-center rounded-[calc(var(--radius-image)-0.5rem)]"
              />
            )}
            {videoSrc && (
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? pauseLabel : playLabel}
                className={cn(
                  "absolute left-1/2 top-[39%] grid size-[clamp(4.5rem,8vw,7.5rem)] -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-black transition-opacity duration-[var(--dur-fast)]",
                  playing ? "opacity-0 focus-visible:opacity-100" : "opacity-100",
                )}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-[8%] size-[32%] fill-current">
                  {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4.5v15l12.5-7.5z" />}
                </svg>
              </button>
            )}
          </motion.div>
        </div>
      )}

      {/* =========================================
          THE PROBLEM - STACKING CARDS SECTION
         ========================================= */}
      <div className={cn("mx-auto w-[var(--container)] flex flex-col gap-8", (imageSrc || videoSrc) ? "mt-20" : "mt-8 md:mt-12")}>
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary font-semibold flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-primary inline-block" />
            THE PROBLEM
          </span>
          <h2 className="text-[length:var(--text-h1)] leading-[1.05] font-[family-name:var(--font-heading)] font-semibold tracking-[var(--heading-tracking)] text-balance text-foreground">
            THE WORK YOU WIN IS LIMITED BY{" "}
            <span className="text-primary underline underline-offset-4 decoration-primary/40">THE TIME YOU HAVE.</span>
          </h2>
          <p className="text-[length:var(--text-body-lg)] text-muted-foreground font-medium max-w-2xl">
            When commercial furniture operations rely on fragmented tools, manual parsing, and email back-and-forth, dealership capacity is strictly bottlenecked.
          </p>
        </div>

        <ol className="relative mt-4">
          {problemCards.map((item, index) => (
            <ProblemStackCard
              key={item.number}
              item={item}
              index={index}
              last={index === problemCards.length - 1}
              reduce={!!reduce}
            />
          ))}
        </ol>
      </div>

      {/* =========================================
          IMAGE 2 CONTENT: THE SOLUTION & 5 STEPS
         ========================================= */}
      <div className="mx-auto mt-16 w-[var(--container)] flex flex-col gap-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: kit.base, ease: kit.ease }}
          className="rounded-[var(--radius-card)] bg-tint-1 p-8 md:p-12 border border-foreground/10 shadow-xl space-y-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-foreground/10 pb-8">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                THE SOLUTION
              </span>
              <h3 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] font-semibold tracking-[var(--heading-tracking)]">
                ONE RECORD. FIVE STEPS.
              </h3>
              <p className="text-[length:var(--text-body-lg)] text-muted-foreground font-medium">
                Nothing is re-entered.
              </p>
            </div>
            <div className="font-mono text-xs md:text-sm uppercase tracking-wider bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full border border-foreground/10 self-start md:self-auto">
              Start with Intake + Budget, Render, or the full platform.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {solutionSteps.map((stepItem, idx) => (
              <motion.div
                key={stepItem.step}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: kit.base, ease: kit.ease, delay: idx * 0.06 }}
                className="rounded-[var(--radius)] bg-background p-5 border border-foreground/10 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="space-y-3">
                  <div className="size-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-mono font-bold text-lg">
                    {stepItem.step}
                  </div>
                  <h4 className="font-mono text-sm md:text-base font-semibold uppercase leading-snug">
                    {stepItem.title}
                  </h4>
                  <p className="text-xs md:text-sm opacity-80 leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>
                {idx < solutionSteps.length - 1 && (
                  <div className="hidden md:flex justify-end text-muted-foreground/40">
                    <ArrowRight className="size-4" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* =========================================
          WALKTHROUGH VIDEO (RIGHT AFTER SOLUTION)
         ========================================= */}
      <WalkthroughVideoReveal
        videoSrc="https://storage.googleapis.com/webild/users/user_3NnFVOCYzgYWe9bsiUWpzFBy2iU/uploaded-1797950605751-hritumry.mp4"
        title="SEE THE PLATFORM IN ACTION"
        subtitle="Watch how D3 Studio unifies bid intake, space planning, 3D renderings, finish palettes, and client sign-off in a single interactive record."
      />

      {/* 5 Distinct Platform Modules Visual Cards */}
      <div className="mx-auto mt-20 w-[var(--container)] flex flex-col gap-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block">
            5 Core Platform Modules
          </span>
          <h3 className="text-balance text-[length:var(--text-h2)] leading-[1.1] font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)]">
            One Record From First Request To Closeout
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {platformModules.map((item, index) => {
            const isFullWidth = item.title === "Render Canvas" || item.title === "RFP Intake";
            const tintClass = tints[index % tints.length];
            return (
              <motion.div
                key={item.title}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: kit.base, ease: kit.ease, delay: index * 0.05 }}
                className={cn(
                  "rounded-[var(--radius-card)] p-6 md:p-8 border border-foreground/10 flex flex-col justify-between gap-6 shadow-xl",
                  tintClass,
                  isFullWidth ? "lg:col-span-12" : "lg:col-span-6"
                )}
              >
                <div className={cn("grid grid-cols-1 gap-6 items-center", isFullWidth ? "lg:grid-cols-12" : "")}>
                  <div className={cn("flex flex-col gap-4", isFullWidth ? "lg:col-span-5" : "")}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground font-semibold">
                        Platform Module {item.number}
                      </span>
                    </div>
                    <h3 className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] font-semibold tracking-[var(--heading-tracking)]">
                      {item.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] opacity-85 leading-relaxed text-sm md:text-base">
                      {item.description}
                    </p>
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {item.tags.map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className="whitespace-nowrap rounded-full border border-current/20 px-3 py-1 font-mono text-[length:var(--text-small)] uppercase leading-none tracking-[var(--label-tracking)] opacity-80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className={cn("w-full", isFullWidth ? "lg:col-span-7" : "")}>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-image)] border border-foreground/15 bg-black/50 p-2 md:p-3 shadow-md flex items-center justify-center">
                      {item.beforeImageSrc && item.afterImageSrc ? (
                        <BeforeAfterSlider
                          beforeImageSrc={item.beforeImageSrc}
                          afterImageSrc={item.afterImageSrc}
                          beforeAlt={item.beforeAlt}
                          afterAlt={item.afterAlt}
                          beforeLabel={item.beforeLabel}
                          afterLabel={item.afterLabel}
                        />
                      ) : item.imageSrc ? (
                        <MotionMedia
                          src={item.imageSrc}
                          alt={item.imageAlt ?? item.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain object-center rounded-[calc(var(--radius-image)-0.25rem)]"
                        />
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* =========================================
          BUILT BY PEOPLE WHO DO THE WORK (TEAM)
         ========================================= */}
      <DealershipTeamSection className="mt-16" />
    </section>
  );
};

export default AboutBlurStatementVideo;
