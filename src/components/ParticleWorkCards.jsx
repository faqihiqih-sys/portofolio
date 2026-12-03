import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const WORK_ITEMS = [
  {
    id: "01",
    title: "SPPG Dapur MBG Babali",
    role: "Fullstack Web • PHP & MySQL",
    category: "web",
    link: "https://dapurbabali-demo.42web.io/public/index.html?i=1",
    previewUrl: "https://dapurbabali-demo.42web.io/public/index.html?i=1",
    customImage: "",
  },
  {
    id: "02",
    title: "NeoXS Creative Studio",
    role: "Brand Identity & Visual Assets",
    category: "design",
    link: "https://neoxscreative.netlify.app/",
    previewUrl: "https://neoxscreative.netlify.app/",
    customImage: "",
  },
  {
    id: "03",
    title: "LUMEA Container Depot",
    role: "Maritime & Logistics Web Demo",
    category: "web",
    link: "https://lumea-depo.netlify.app/",
    previewUrl: "https://lumea-depo.netlify.app/",
    customImage: "",
  },
  {
    id: "04",
    title: "Fashionable Storefront",
    role: "Modern Apparel & E-Commerce Web",
    category: "design",
    link: "https://fashionable-alpha.vercel.app/",
    previewUrl: "https://fashionable-alpha.vercel.app/",
    customImage: "",
  },
  {
    id: "05",
    title: "Noctis Perfume",
    role: "Interactive Luxury Fragrance Web",
    category: "design",
    link: "https://noctis-perfume-pi.vercel.app/",
    previewUrl: "https://noctis-perfume-pi.vercel.app/",
    customImage: "",
  },
];

const FILTERS = [
  { id: "all", label: "ALL" },
  { id: "web", label: "WEB SYSTEMS" },
  { id: "design", label: "BRANDING & UI" },
];

const TWO_PI = Math.PI * 2;
const ENTER_DURATION = 1.85;
const EXIT_DURATION = 1.75;

const ALPHA_STYLES = [
  "rgba(244, 244, 246, 0.28)",
  "rgba(244, 244, 246, 0.52)",
  "rgba(244, 244, 246, 0.76)",
  "rgba(244, 244, 246, 0.96)",
];

function buildCandidateSources(previewUrl, customImage) {
  const list = [];
  if (customImage) {
    list.push(customImage);
  }
  if (previewUrl) {
    const encoded = encodeURIComponent(previewUrl);
    list.push(
      `https://api.microlink.io/?url=${encoded}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1200&viewport.height=1500`
    );
    list.push(`https://s0.wp.com/mshots/v1/${encoded}?w=800&h=1000`);
  }
  return list;
}

function FramerParticleCanvas({
  previewUrl,
  customImage,
  title,
  isHovered,
  pointerRef,
  targetOriginRef,
  currentOriginRef,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const idleCanvasRef = useRef(null);
  const particlesRef = useRef([]);
  const sizeRef = useRef({ width: 0, height: 0 });
  const hoveredRef = useRef(isHovered);
  const progressRef = useRef(0);
  const animIdRef = useRef(null);
  const lastTimeRef = useRef(0);
  const startLoopRef = useRef(() => {});

  const candidates = useMemo(
    () => buildCandidateSources(previewUrl, customImage),
    [previewUrl, customImage]
  );

  const [sourceIndex, setSourceIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setSourceIndex(0);
    setIsLoaded(false);
  }, [previewUrl, customImage]);

  const activeSrc = candidates[sourceIndex] || "";

  useEffect(() => {
    hoveredRef.current = isHovered;
    startLoopRef.current();
  }, [isHovered]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    let isMounted = true;

    const renderIdleSnapshot = (width, height) => {
      const idleCanvas = document.createElement("canvas");
      idleCanvas.width = width;
      idleCanvas.height = height;
      const idleCtx = idleCanvas.getContext("2d");

      idleCtx.fillStyle = "#080808";
      idleCtx.fillRect(0, 0, width, height);

      const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const path = paths[p.alphaBucket];
        path.moveTo(p.ox + p.baseRadius, p.oy);
        path.arc(p.ox, p.oy, p.baseRadius, 0, TWO_PI);
      }

      for (let b = 0; b < 4; b++) {
        idleCtx.fillStyle = ALPHA_STYLES[b];
        idleCtx.fill(paths[b]);
      }

      idleCanvasRef.current = idleCanvas;

      if (!hoveredRef.current && progressRef.current <= 0.001) {
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(idleCanvas, 0, 0);
      }
    };

    const buildUniformParticleGrid = (offCtx, width, height) => {
      const gap = 5;
      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const nextParticles = [];

      for (let y = 2; y < height - 1; y += gap) {
        for (let x = 2; x < width - 1; x += gap) {
          const idx = (y * width + x) * 4;
          const lum =
            (0.299 * imageData[idx] +
              0.587 * imageData[idx + 1] +
              0.114 * imageData[idx + 2]) /
            255;

          const normalized = Math.min(1, Math.max(0, (lum - 0.04) * 1.15));
          const baseRadius = 0.35 + Math.pow(normalized, 0.85) * 1.85;
          const alphaBucket = Math.min(3, Math.floor(normalized * 4));

          nextParticles.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            baseRadius,
            alphaBucket,
          });
        }
      }

      particlesRef.current = nextParticles;
      renderIdleSnapshot(width, height);
      if (hoveredRef.current) {
        startLoopRef.current();
      }
    };

    const drawCleanFallback = (offCtx, width, height) => {
      offCtx.fillStyle = "#080808";
      offCtx.fillRect(0, 0, width, height);

      offCtx.fillStyle = "#d4d4d8";
      offCtx.fillRect(width * 0.1, height * 0.12, width * 0.8, height * 0.04);

      const grad = offCtx.createLinearGradient(0, height * 0.2, width, height * 0.58);
      grad.addColorStop(0, "#fafafa");
      grad.addColorStop(1, "#3f3f46");
      offCtx.fillStyle = grad;
      offCtx.fillRect(width * 0.1, height * 0.22, width * 0.8, height * 0.34);

      offCtx.fillStyle = "#a1a1aa";
      offCtx.fillRect(width * 0.1, height * 0.62, width * 0.37, height * 0.2);
      offCtx.fillStyle = "#52525b";
      offCtx.fillRect(width * 0.53, height * 0.62, width * 0.37, height * 0.2);
    };

    const initGrid = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(140, Math.floor(rect.width));
      const height = Math.max(180, Math.floor(rect.height));

      canvas.width = width;
      canvas.height = height;
      sizeRef.current = { width, height };

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

      if (!activeSrc) {
        drawCleanFallback(offCtx, width, height);
        buildUniformParticleGrid(offCtx, width, height);
        return;
      }

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = activeSrc;

      img.onload = () => {
        if (!isMounted) return;
        const scale = Math.max(width / img.width, height / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const offsetX = (width - drawW) / 2;

        offCtx.clearRect(0, 0, width, height);
        offCtx.drawImage(img, offsetX, 0, drawW, drawH);

        try {
          buildUniformParticleGrid(offCtx, width, height);
        } catch {
          drawCleanFallback(offCtx, width, height);
          buildUniformParticleGrid(offCtx, width, height);
        }
      };

      img.onerror = () => {
        if (!isMounted) return;
        drawCleanFallback(offCtx, width, height);
        buildUniformParticleGrid(offCtx, width, height);
      };
    };

    const renderFrame = (now) => {
      const dt = lastTimeRef.current
        ? Math.min(0.05, (now - lastTimeRef.current) / 1000)
        : 0.016;
      lastTimeRef.current = now;

      if (hoveredRef.current) {
        progressRef.current = Math.min(1, progressRef.current + dt / ENTER_DURATION);
      } else {
        progressRef.current = Math.max(0, progressRef.current - dt / EXIT_DURATION);
      }

      const p = progressRef.current;
      const { width, height } = sizeRef.current;

      if (!hoveredRef.current && p <= 0.0005) {
        progressRef.current = 0;
        const particles = particlesRef.current;
        for (let i = 0; i < particles.length; i++) {
          particles[i].x = particles[i].ox;
          particles[i].y = particles[i].oy;
          particles[i].vx = 0;
          particles[i].vy = 0;
        }
        ctx.clearRect(0, 0, width, height);
        if (idleCanvasRef.current) {
          ctx.drawImage(idleCanvasRef.current, 0, 0);
        }
        animIdRef.current = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (hoveredRef.current && p >= 0.9995) {
        progressRef.current = 1;
        animIdRef.current = null;
        return;
      }

      const curOrigin = currentOriginRef.current;
      const tgtOrigin = targetOriginRef.current;
      curOrigin.x += (tgtOrigin.x - curOrigin.x) * 0.14;
      curOrigin.y += (tgtOrigin.y - curOrigin.y) * 0.14;

      const originX = curOrigin.x * width;
      const originY = curOrigin.y * height;

      const farX = Math.max(originX, width - originX);
      const farY = Math.max(originY, height - originY);
      const maxDist = Math.hypot(farX, farY) || 1;

      const eased =
        p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

      const waveBand = maxDist * 0.52;
      const invWaveBand = 1 / (waveBand || 1);
      const halfBand = waveBand * 0.5;
      const waveRadius = -halfBand + eased * (maxDist + waveBand);

      const innerR = Math.max(0, waveRadius - halfBand * 0.65);
      const outerR = Math.max(innerR + 1, waveRadius + halfBand * 0.85);
      const rawCenter = (waveRadius + halfBand * 0.85) / (1.5 * halfBand || 1);
      const clampedCenter =
        rawCenter <= 0 ? 0 : rawCenter >= 1 ? 1 : rawCenter;
      const centerAlpha =
        1 - clampedCenter * clampedCenter * (3 - 2 * clampedCenter);

      const bgGrad = ctx.createRadialGradient(
        originX,
        originY,
        innerR,
        originX,
        originY,
        outerR
      );
      bgGrad.addColorStop(0, `rgba(8, 8, 8, ${centerAlpha.toFixed(3)})`);
      bgGrad.addColorStop(1, "rgba(8, 8, 8, 1)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const particles = particlesRef.current;
      const ptr = pointerRef.current;

      const cursorRepelRadius = 64;
      const cursorRepelSq = cursorRepelRadius * cursorRepelRadius;

      const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const dxOrigin = pt.ox - originX;
        const dyOrigin = pt.oy - originY;
        const distOrigin = Math.sqrt(dxOrigin * dxOrigin + dyOrigin * dyOrigin) || 1;

        const rawProgress = (waveRadius - distOrigin + halfBand) * invWaveBand;
        const linear =
          rawProgress <= 0 ? 0 : rawProgress >= 1 ? 1 : rawProgress;

        if (linear >= 0.99) continue;

        const localReveal = linear * linear * (3 - 2 * linear);
        const edgePulse = 4 * localReveal * (1 - localReveal);
        const wavePush = edgePulse * 6.5;

        if (ptr.active) {
          const dx = pt.x - ptr.x;
          const dy = pt.y - ptr.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < cursorRepelSq && dSq > 0.01) {
            const d = Math.sqrt(dSq);
            const force = ((cursorRepelRadius - d) / cursorRepelRadius) * 3.0;
            pt.vx += (dx / d) * force;
            pt.vy += (dy / d) * force;
          }
        }

        const dirX = dxOrigin / distOrigin;
        const dirY = dyOrigin / distOrigin;
        const targetX = pt.ox + dirX * wavePush;
        const targetY = pt.oy + dirY * wavePush;

        pt.vx = (pt.vx + (targetX - pt.x) * 0.13) * 0.80;
        pt.vy = (pt.vy + (targetY - pt.y) * 0.13) * 0.80;

        pt.x += pt.vx;
        pt.y += pt.vy;

        const radius =
          (pt.baseRadius + edgePulse * 0.32) * (1 - localReveal * 0.78);

        if (radius > 0.14) {
          const fadedBucket = Math.max(
            0,
            Math.min(3, Math.floor(pt.alphaBucket * (1 - localReveal * 0.92)))
          );
          const path = paths[fadedBucket];
          path.moveTo(pt.x + radius, pt.y);
          path.arc(pt.x, pt.y, radius, 0, TWO_PI);
        }
      }

      for (let b = 0; b < 4; b++) {
        ctx.fillStyle = ALPHA_STYLES[b];
        ctx.fill(paths[b]);
      }

      animIdRef.current = requestAnimationFrame(renderFrame);
    };

    startLoopRef.current = () => {
      if (!animIdRef.current && isMounted) {
        lastTimeRef.current = performance.now();
        animIdRef.current = requestAnimationFrame(renderFrame);
      }
    };

    initGrid();

    const resizeObserver = new ResizeObserver(() => {
      initGrid();
    });
    resizeObserver.observe(container);

    return () => {
      isMounted = false;
      if (animIdRef.current) {
        cancelAnimationFrame(animIdRef.current);
        animIdRef.current = null;
      }
      resizeObserver.disconnect();
    };
  }, [activeSrc]);

  const handleImgError = () => {
    if (sourceIndex < candidates.length - 1) {
      setSourceIndex((prev) => prev + 1);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-[#080808]"
    >
      {activeSrc && (
        <img
          src={activeSrc}
          alt={title}
          onLoad={() => setIsLoaded(true)}
          onError={handleImgError}
          className={`w-full h-full object-cover object-top transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
            isLoaded ? "opacity-100" : "opacity-0"
          } ${isHovered ? "scale-[1.03]" : "scale-100"}`}
        />
      )}

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />
    </div>
  );
}

function ParticleProjectCard({ item, isStaggered }) {
  const [isHovered, setIsHovered] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const targetOriginRef = useRef({ x: 0.5, y: 0.5 });
  const currentOriginRef = useRef({ x: 0.5, y: 0.5 });

  const updateCursorOrigin = (clientX, clientY, target, lockImmediate) => {
    const rect = target.getBoundingClientRect();
    const px = Math.min(rect.width, Math.max(0, clientX - rect.left));
    const py = Math.min(rect.height, Math.max(0, clientY - rect.top));
    const relX = rect.width > 0 ? px / rect.width : 0.5;
    const relY = rect.height > 0 ? py / rect.height : 0.5;

    pointerRef.current = { x: px, y: py, active: true };
    targetOriginRef.current = { x: relX, y: relY };

    if (lockImmediate) {
      currentOriginRef.current = { x: relX, y: relY };
    }
  };

  const handleMouseEnter = (e) => {
    updateCursorOrigin(e.clientX, e.clientY, e.currentTarget, true);
    setIsHovered(true);
  };

  const handleMouseMove = (e) => {
    if (!isHovered) {
      updateCursorOrigin(e.clientX, e.clientY, e.currentTarget, true);
      setIsHovered(true);
    } else {
      updateCursorOrigin(e.clientX, e.clientY, e.currentTarget, false);
    }
  };

  const handleMouseLeave = (e) => {
    updateCursorOrigin(e.clientX, e.clientY, e.currentTarget, false);
    pointerRef.current.active = false;
    setIsHovered(false);
  };

  return (
    <motion.a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={(e) => {
        if (e.touches[0]) {
          updateCursorOrigin(
            e.touches[0].clientX,
            e.touches[0].clientY,
            e.currentTarget,
            true
          );
        }
        setIsHovered(true);
      }}
      onTouchEnd={() => {
        setTimeout(() => {
          setIsHovered(false);
          pointerRef.current.active = false;
        }, 1850);
      }}
      className={`group relative block w-full aspect-[3/3.85] rounded-xl overflow-hidden bg-[#080808] border transition-colors duration-700 ${
        isHovered ? "border-white/30" : "border-white/10"
      } ${isStaggered ? "lg:mt-10" : ""}`}
    >
      <FramerParticleCanvas
        previewUrl={item.previewUrl}
        customImage={item.customImage}
        title={item.title}
        isHovered={isHovered}
        pointerRef={pointerRef}
        targetOriginRef={targetOriginRef}
        currentOriginRef={currentOriginRef}
      />

      <div className="absolute top-4 inset-x-4 z-20 flex items-center justify-between pointer-events-none">
        <span className="font-mono-editorial text-[11px] tracking-widest text-white/60 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
          {item.id}
        </span>
        <span
          className={`w-7 h-7 rounded-full border border-white/15 bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/80 transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
          }`}
        >
          <ArrowUpRight size={14} />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/95 via-black/55 to-transparent pointer-events-none z-20" />

      <div className="absolute inset-x-0 bottom-0 p-5 z-30 pointer-events-none">
        <h3 className="font-display text-lg md:text-xl font-medium text-white leading-snug">
          {item.title}
        </h3>
        <p className="text-xs text-white/55 mt-1">{item.role}</p>
      </div>
    </motion.a>
  );
}

export default function ParticleWorkCards() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems =
    activeFilter === "all"
      ? WORK_ITEMS
      : WORK_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section className="w-full max-w-6xl mx-auto px-5 md:px-10 py-24 border-t border-white/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="font-mono-editorial text-[11px] tracking-[0.2em] text-white/45 uppercase block mb-3">
            (01) SELECTED WORK
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium text-white">
            Featured Projects
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`font-mono-editorial text-[11px] tracking-[0.14em] px-4 py-2 rounded-full border transition-all duration-300 ${
                  isSelected
                    ? "bg-white text-[#080808] border-white font-medium"
                    : "bg-transparent border-white/15 text-white/60 hover:border-white/35 hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {filteredItems.map((item, index) => (
          <ParticleProjectCard
            key={item.id}
            item={item}
            isStaggered={index % 3 === 1}
          />
        ))}
      </div>
    </section>
  );
}