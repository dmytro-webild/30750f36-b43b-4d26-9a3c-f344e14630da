"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AnimatePresence, motion } from "motion/react";
import { FilmWaves, waveGlsl } from "@/components/kit/filmWaves";
import { frameBudget } from "@/components/kit/frameBudget";
import ScrollRuler from "@/components/kit/ScrollRuler";
import MarkerText from "@/components/kit/MarkerText";
import "./markerReveal.css";

export type CurvedModuleItem = {
  id: string;
  title: string;
  badge?: string;
  subtitle?: string;
  description: string;
  tags?: string[];
  imageSrc: string;
  videoSrc?: string;
  href?: string;
};

type CurvedProjectReelProps = {
  items?: CurvedModuleItem[];
  label?: string;
  linkText?: string;
  ariaLabel?: string;
  runway?: number;
  sectionId?: string;
};

const DEFAULT_MODULES: CurvedModuleItem[] = [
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
    tags: ["RFP Extraction", "RFI Questions", "Vendor Reachout"],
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

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

const PLANE_W = 4.8;
const PLANE_H = 3;

const SCREEN_VERTEX = `
  uniform float uBend;
  uniform float uTime;
  uniform float uSpeedWave;
  uniform float uAspect;
  varying vec2 vUv;
  ${waveGlsl}
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += uBend * (p.x * p.x * 0.085 + p.y * p.y * 0.04);
    p.z += sin(p.x * 1.6 + uTime * 3.0) * uSpeedWave * 0.25;
    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    vec4 flat_ = projectionMatrix * viewPosition;
    vec2 sp = flat_.xy / flat_.w * vec2(uAspect, 1.0);
    float facing = clamp(normalize(normalMatrix * vec3(0.0, 0.0, 1.0)).z, 0.0, 1.0);
    viewPosition.z += waveHeight(sp) * facing;
    vec4 clip = projectionMatrix * viewPosition;
    clip.xy += waveDrag(sp) * vec2(1.0 / uAspect, 1.0) * clip.w * facing;
    gl_Position = clip;
  }
`;

const SCREEN_FRAGMENT = `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec2 uSize;
  uniform float uArrow;
  varying vec2 vUv;
  float roundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  float seg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
  }
  void main() {
    vec2 p = (vUv - 0.5) * uSize;
    float d = roundedBox(p, uSize * 0.5, 0.16);
    float edge = 1.0 - smoothstep(-0.01, 0.01, d);
    vec2 uv = vUv;
    vec4 color = texture2D(uMap, uv);
    if (uArrow > 0.001) {
      float frameAspect = uSize.x / uSize.y;
      vec2 aq = vUv * vec2(frameAspect, 1.0);
      float pop = smoothstep(0.0, 1.0, uArrow);
      float R = 0.07;
      vec2 b = aq - vec2(frameAspect - 1.75 * R, 1.0 - 1.75 * R);
      float r = R * mix(0.55, 1.0, pop);
      float cd = length(b) - r;
      float caa = max(fwidth(cd), 0.0005);
      float inside = (1.0 - smoothstep(-caa, caa, cd)) * pop;
      if (inside > 0.0) {
        float bo = 0.02;
        vec3 blur = (texture2D(uMap, uv + vec2(bo, bo)).rgb + texture2D(uMap, uv + vec2(-bo, bo)).rgb
          + texture2D(uMap, uv + vec2(bo, -bo)).rgb + texture2D(uMap, uv - vec2(bo)).rgb) * 0.25;
        vec3 glass = mix(blur, vec3(0.04), 0.45);
        glass += (1.0 - smoothstep(0.0, caa * 1.5, abs(cd + caa))) * 0.2;
        glass += (1.0 - smoothstep(0.0, caa * 4.0, -cd)) * clamp(dot(normalize(b + 1e-5), vec2(-0.7071, 0.7071)), 0.0, 1.0) * 0.18;
        vec2 a = b / (r / 11.0);
        float stroke = min(seg(a, vec2(-3.0, -3.0), vec2(3.0, 3.0)), min(seg(a, vec2(-3.0, 3.0), vec2(3.0, 3.0)), seg(a, vec2(3.0, 3.0), vec2(3.0, -3.0))));
        float sw = max(fwidth(stroke), 0.05);
        glass = mix(glass, vec3(0.98), 1.0 - smoothstep(0.42 - sw, 0.42 + sw, stroke));
        color.rgb = mix(color.rgb, glass, inside);
      }
    }
    gl_FragColor = vec4(color.rgb, edge * uOpacity);
    #include <colorspace_fragment>
  }
`;

type Key = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number };

export default function CurvedProjectReel({
  items = DEFAULT_MODULES,
  label = "[ CORE PLATFORM MODULES ]",
  linkText = "Book Platform Demo",
  ariaLabel = "Core Platform Modules",
  runway = 100,
  sectionId = "services",
}: CurvedProjectReelProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const progressRef = useRef(0);
  const activeRef = useRef(-1);

  useEffect(() => {
    const host = hostRef.current;
    const section = sectionRef.current;
    if (!host || !section || items.length === 0) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    const budget = frameBudget();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 10;

    const waves = new FilmWaves();
    waves.setScale({ speed: 1.5, wavelength: 0.42, height: 0.08, reach: 0.22, drag: 0.009, spacing: 0.05, fullSpeed: 4.5 });
    const press = { uAspect: { value: 1 }, ...waves.uniforms };

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const geometry = new THREE.PlaneGeometry(PLANE_W, PLANE_H, 48, 30);
    const screens = items.map((item) => {
      let video: HTMLVideoElement | null = null;
      let map: THREE.Texture;
      if (item.videoSrc && !reduce) {
        video = document.createElement("video");
        video.src = item.videoSrc;
        video.poster = item.imageSrc;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.crossOrigin = "anonymous";
        map = new THREE.VideoTexture(video);
      } else {
        map = loader.load(item.imageSrc);
      }
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const material = new THREE.ShaderMaterial({
        vertexShader: SCREEN_VERTEX,
        fragmentShader: SCREEN_FRAGMENT,
        uniforms: {
          uMap: { value: map },
          uBend: { value: 0.5 },
          uTime: { value: 0 },
          uSpeedWave: { value: 0 },
          uOpacity: { value: 1 },
          uSize: { value: new THREE.Vector2(PLANE_W, PLANE_H) },
          uArrow: { value: 0 },
          ...press,
        },
        transparent: true,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
      return { mesh, material, map, video, hover: 0, hoverTarget: 0 };
    });

    let isMobile = window.innerWidth < 768;
    const keys = (): [Key, Key, Key] =>
      isMobile
        ? [
            { x: -2.4, y: 5.2, z: -3, rx: 0.3, ry: 0.4, rz: 0.3, s: 0.45 },
            { x: 0, y: 1.3, z: 0, rx: 0, ry: 0, rz: 0, s: 0.62 },
            { x: 2.2, y: -4.6, z: -3, rx: -0.3, ry: 0.4, rz: -0.25, s: 0.45 },
          ]
        : [
            { x: -6.6, y: 4.8, z: -3.2, rx: 0.35, ry: 0.75, rz: 0.38, s: 0.62 },
            { x: -1.45, y: 0, z: 0, rx: 0, ry: 0.32, rz: 0, s: 0.9 },
            { x: -6.2, y: -4.7, z: -3.4, rx: -0.35, ry: 0.75, rz: -0.32, s: 0.62 },
          ];
    let K = keys();
    const lerpKey = (a: Key, b: Key, t: number): Key => ({
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
      rx: a.rx + (b.rx - a.rx) * t,
      ry: a.ry + (b.ry - a.ry) * t,
      rz: a.rz + (b.rz - a.rz) * t,
      s: a.s + (b.s - a.s) * t,
    });
    const keyAt = (d: number): Key => {
      if (d <= -1) {
        const k = K[0];
        return { ...k, x: k.x + (d + 1) * 2.5, y: k.y - (d + 1) * 2.5, z: k.z + (d + 1) * 2 };
      }
      if (d >= 1) {
        const k = K[2];
        return { ...k, x: k.x - (d - 1) * 2.5, y: k.y - (d - 1) * 2.5, z: k.z - (d - 1) * 2 };
      }
      return d < 0 ? lerpKey(K[1], K[0], smooth(-d)) : lerpKey(K[1], K[2], smooth(d));
    };

    const resize = () => {
      const w = host.clientWidth;
      const h = host.clientHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75) * budget.scale());
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      press.uAspect.value = w / h;
      camera.updateProjectionMatrix();
      isMobile = w < 768;
      K = keys();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!visible) screens.forEach(({ video }) => video?.pause());
    });
    io.observe(section);

    const onVisibility = () => {
      if (document.hidden) screens.forEach(({ video }) => video?.pause());
    };
    document.addEventListener("visibilitychange", onVisibility);

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2(9, 9);
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    };
    const onLeave = () => ndc.set(9, 9);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    let shownIndex = -1;
    let lost = false;
    let lastDrawn = -1;
    const canvasEl = renderer.domElement;
    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
    };
    const onRestored = () => {
      lost = false;
      lastDrawn = -1;
    };
    canvasEl.addEventListener("webglcontextlost", onLost);
    canvasEl.addEventListener("webglcontextrestored", onRestored);

    let raf = 0;
    let last = performance.now();
    let f = 0;
    let prevF = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dtMs = Math.min(50, now - last);
      const dt = dtMs / 1000;
      last = now;
      if (!visible || document.hidden) {
        lastDrawn = -1;
        return;
      }
      if (lastDrawn > 0 && budget.measure(now - lastDrawn)) resize();
      lastDrawn = now;

      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? clamp01(-rect.top / total) : 0;
      const raw = p * (items.length - 1);
      const i0 = Math.max(0, Math.min(items.length - 2, Math.floor(raw)));
      const frac = raw - i0;
      const target = items.length > 1 ? i0 + smooth(clamp01((frac - 0.25) / 0.5)) : 0;
      f += (target - f) * (1 - Math.exp(-dt * 7));
      const speed = Math.abs(f - prevF) / Math.max(dt, 0.001);
      progressRef.current = items.length > 1 ? f / (items.length - 1) : 0;
      prevF = f;

      const current = Math.min(items.length - 1, Math.round(f));
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObject(screens[current].mesh, false)[0];
      waves.update(now, ndc.x * press.uAspect.value, ndc.y, !!hit);
      const cursor = hit ? "pointer" : "";
      if (host.style.cursor !== cursor) host.style.cursor = cursor;

      screens.forEach((screen, i) => {
        const { mesh, material, video } = screen;
        const d = i - f;
        const k = keyAt(d);
        mesh.position.set(k.x, k.y, k.z);
        mesh.rotation.set(k.rx, k.ry, k.rz);
        mesh.scale.setScalar(k.s);
        mesh.visible = Math.abs(d) < 2.2;
        material.uniforms.uOpacity.value = 1 - clamp01(Math.abs(d) - 1.2);
        material.uniforms.uBend.value = 0.45 + (reduce ? 0 : Math.min(speed, 2) * 0.08);
        material.uniforms.uSpeedWave.value = reduce ? 0 : Math.min(speed, 2) * 0.08;
        material.uniforms.uTime.value = now / 1000;
        mesh.renderOrder = 100 - Math.round(Math.abs(d) * 10);

        if (video) {
          const near = Math.abs(d) < 1.4;
          if (near && video.paused) video.play().catch(() => {});
          else if (!near && !video.paused) video.pause();
        }

        screen.hoverTarget = hit && i === current ? 1 : 0;
        const hoverEase = 1 - Math.pow(1 - (screen.hoverTarget ? 0.09 : 0.07), dtMs * 0.2);
        screen.hover += (screen.hoverTarget - screen.hover) * hoverEase;
        material.uniforms.uArrow.value = screen.hover;
      });

      const destination = Math.min(items.length - 1, Math.max(0, Math.round(target)));
      if (Math.abs(f - destination) < 0.3 && destination !== shownIndex) {
        shownIndex = destination;
        activeRef.current = destination;
        setActive(destination);
      }

      if (!lost) renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      canvasEl.removeEventListener("webglcontextlost", onLost);
      canvasEl.removeEventListener("webglcontextrestored", onRestored);
      ro.disconnect();
      io.disconnect();
      screens.forEach(({ material, map, video }) => {
        material.dispose();
        map.dispose();
        if (video) {
          video.pause();
          video.removeAttribute("src");
          video.load();
        }
      });
      geometry.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [items]);

  const moduleItem = items[Math.min(active, items.length - 1)];
  const rulerLabels = useMemo(
    () =>
      items.map((item) =>
        item.title.length > 24 ? `${item.title.slice(0, 23).trimEnd()}…` : item.title
      ),
    [items]
  );

  if (!moduleItem) return null;

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      data-section={sectionId}
      data-scene
      className="marker-reveal relative bg-background text-foreground overflow-hidden"
      style={{ height: `${Math.max(items.length * runway, 110)}svh` }}
      aria-label={ariaLabel || label}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden flex flex-col justify-between">
        {/* WebGL Curved Strip Canvas Host */}
        <div ref={hostRef} className="absolute inset-0" />

        {/* Section Top Header Tag */}
        {label && (
          <div className="pointer-events-none absolute left-6 top-6 z-20 inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background/80 px-3.5 py-1.5 text-xs font-mono font-medium text-foreground backdrop-blur-md shadow-sm md:left-10 md:top-8">
            <span className="size-2 rounded-full bg-primary animate-pulse" />
            <span>{label}</span>
          </div>
        )}

        {/* Scroll Ruler Sidebar Indicator */}
        <ScrollRuler
          sectionRef={sectionRef}
          labels={rulerLabels}
          progressRef={progressRef}
          activeRef={activeRef}
          className="scroll-ruler--inline [--scroll-ruler-color:var(--foreground)]! [--scroll-ruler-accent:var(--primary)]! [&_.scroll-ruler\_\_label]:[font-family:var(--font-mono)]!"
        />

        {/* Module Content Info Box on the Right */}
        <div className="absolute inset-x-6 bottom-12 z-20 flex min-w-0 flex-col items-start gap-3.5 md:right-12 md:bottom-auto md:left-[52%] md:top-1/2 md:-translate-y-1/2 md:max-w-xl">
          {/* Index Counter */}
          <div className="flex items-center gap-2">
            <p className="text-xs font-mono tracking-widest text-muted-foreground uppercase font-semibold">
              {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            {moduleItem.badge && (
              <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary uppercase">
                {moduleItem.badge}
              </span>
            )}
          </div>

          {/* Module Name (Replaces project title on right side) */}
          <div className="relative w-full min-w-0">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] },
                }}
                exit={{
                  opacity: 0,
                  y: -8,
                  filter: "blur(6px)",
                  transition: { duration: 0.18, ease: [0.4, 0, 0.6, 1] },
                }}
                className="space-y-3"
              >
                {/* Primary Module Name Title */}
                <MarkerText
                  as="h2"
                  color="var(--foreground)"
                  duration={0.45}
                  ease="power2.inOut"
                  className="font-[family-name:var(--font-heading)] [font-weight:var(--heading-weight)] text-[length:var(--text-h1)] leading-[1.05] tracking-tight text-balance"
                >
                  {moduleItem.title}
                </MarkerText>

                {/* Subtitle / Headline text from ref images */}
                {moduleItem.subtitle && (
                  <p className="text-[length:var(--text-h3)] font-medium text-foreground opacity-90 leading-snug">
                    {moduleItem.subtitle}
                  </p>
                )}

                {/* Detailed module description */}
                <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
                  {moduleItem.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tags */}
          {moduleItem.tags && moduleItem.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {moduleItem.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full border border-foreground/15 bg-background/80 px-3 py-1 font-mono text-xs font-medium text-foreground backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* CTA Action Button */}
          {moduleItem.href && (
            <a
              href={moduleItem.href}
              className="btn-primary mt-2 flex items-center gap-2 cursor-pointer"
            >
              <span className="btn-label">{linkText}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
