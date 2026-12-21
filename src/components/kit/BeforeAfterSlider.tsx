import { useState, useRef, useCallback, useEffect } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface BeforeAfterSliderProps {
  beforeImageSrc: string;
  afterImageSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  initial?: number;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImageSrc,
  afterImageSrc,
  beforeAlt = "2D Layout & Floorplan Concept",
  afterAlt = "High-Fidelity 3D Render Canvas",
  beforeLabel = "2D Concept",
  afterLabel = "3D Render Canvas",
  initial = 50,
  className,
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(initial);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      if (e.touches[0]) {
        handleMove(e.touches[0].clientX);
      }
    },
    [isDragging, handleMove]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      setSliderPos((prev) => Math.max(0, prev - 5));
    } else if (e.key === "ArrowRight") {
      setSliderPos((prev) => Math.min(100, prev + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="slider"
      aria-label="Compare 2D Concept and 3D Render Canvas"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPos)}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative aspect-[16/10] w-full overflow-hidden rounded-[calc(var(--radius-image)-0.25rem)] select-none cursor-ew-resize group bg-black/60 border border-foreground/15",
        className
      )}
      onMouseDown={(e) => {
        setIsDragging(true);
        handleMove(e.clientX);
      }}
      onTouchStart={(e) => {
        setIsDragging(true);
        if (e.touches[0]) handleMove(e.touches[0].clientX);
      }}
    >
      {/* Before Image (underneath, full container) */}
      <img
        src={beforeImageSrc}
        alt={beforeAlt}
        draggable={false}
        className="absolute inset-0 h-full w-full object-contain object-center bg-black/40"
      />

      {/* After Image (clipped on top, covering 0 to sliderPos%) */}
      <div
        className="absolute inset-0 h-full w-full overflow-hidden"
        style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
      >
        <img
          src={afterImageSrc}
          alt={afterAlt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain object-center bg-black/40"
        />
      </div>

      {/* After Label (Left side: 3D Render Canvas) */}
      {afterLabel && (
        <span className="absolute bottom-3 left-3 z-10 rounded-full bg-primary text-white backdrop-blur-md px-3 py-1 font-mono text-[length:var(--text-small)] uppercase tracking-wider shadow-md pointer-events-none">
          {afterLabel}
        </span>
      )}

      {/* Before Label (Right side: 2D Concept) */}
      {beforeLabel && (
        <span className="absolute bottom-3 right-3 z-10 rounded-full bg-black/80 backdrop-blur-md px-3 py-1 font-mono text-[length:var(--text-small)] uppercase text-white tracking-wider border border-white/20 pointer-events-none">
          {beforeLabel}
        </span>
      )}

      {/* Hint Badge */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10 rounded-full bg-black/70 backdrop-blur-md px-3 py-1 font-mono text-[10px] sm:text-[length:var(--text-small)] uppercase text-white/90 tracking-wider border border-white/10 pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-300">
        Drag slider to compare 2D vs 3D
      </div>

      {/* Vertical Divider Line */}
      <div
        className="absolute top-0 bottom-0 z-20 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.8)] -translate-x-1/2 pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-9 rounded-full bg-white text-black shadow-2xl flex items-center justify-center border-2 border-primary transition-transform duration-150 group-hover:scale-110">
          <svg className="size-5 fill-current text-primary" viewBox="0 0 24 24">
            <path d="M8.5 17l-5-5 5-5v10zm7-10l5 5-5 5V7z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
