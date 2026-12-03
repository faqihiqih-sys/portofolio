import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  RotateCw,
  Check,
  Terminal,
  Layers,
  Cpu,
  Award,
  Briefcase,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const PROJECTS = [
  {
    id: "01",
    code: "SYS // MBG-01",
    title: "SPPG DAPUR MBG",
    category: "OPERATIONAL SYSTEM & ANALYTICS",
    year: "2026",
    url: "https://dapurbabali-demo.42web.io",
    stack: ["PHP", "MySQL", "Data Charts", "Excel & PDF Export"],
    summary:
      "Sistem informasi manajemen operasional dapur skala besar dengan dasbor monitoring distribusi harian, manajemen data pekerja, serta ekspor laporan terformat otomatis.",
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.28)",
    bg: "linear-gradient(155deg, #0d2624 0%, #091313 55%, #050808 100%)",
    visualType: "bars",
  },
  {
    id: "02",
    code: "STD // NXS-02",
    title: "NEOXS CREATIVE",
    category: "WEB & VISUAL BRAND STUDIO",
    year: "2026",
    url: "https://neoxscreative.netlify.app/",
    stack: ["HTML5/CSS3", "JavaScript", "UI/UX Design", "Brand Identity"],
    summary:
      "Identitas digital dan etalase layanan kreatif untuk pengembangan website UMKM, desain antarmuka modern, poster, dan sistem branding visual.",
    accent: "#f472b6",
    glow: "rgba(244, 114, 182, 0.28)",
    bg: "linear-gradient(155deg, #281020 0%, #130810 55%, #070507 100%)",
    visualType: "orbit",
  },
  {
    id: "03",
    code: "ARC // FQH-03",
    title: "FQH STUDIO 3D",
    category: "3D STREETWEAR E-COMMERCE",
    year: "2026",
    url: "https://fastwork.id/user/fqh.qih",
    stack: ["Three.js", "Vite", "3D Clothing Rack", "Custom Preloader"],
    summary:
      "Template e-commerce streetwear modern dengan rak pakaian 3D interaktif berbasis Three.js, partikel kustom, dan tipografi monokrom kontras tinggi.",
    accent: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.28)",
    bg: "linear-gradient(155deg, #0f213d 0%, #08111f 55%, #05080e 100%)",
    visualType: "wireframe",
  },
  {
    id: "04",
    code: "LUX // NCT-04",
    title: "NOCTIS PERFUME",
    category: "INTERACTIVE LUXURY SHOWCASE",
    year: "2026",
    url: "#contact",
    stack: ["Scroll Choreography", "Vite", "Editorial UI", "Micro-Motion"],
    summary:
      "Eksplorasi katalog parfum mewah berbasis web interaktif dengan koreografi transisi berlapis, tipografi besar, dan atmosfer gelap.",
    accent: "#c084fc",
    glow: "rgba(192, 132, 252, 0.28)",
    bg: "linear-gradient(155deg, #20123b 0%, #10091e 55%, #06050b 100%)",
    visualType: "monolith",
  },
  {
    id: "05",
    code: "LOG // LUM-05",
    title: "LUMEA DEPOT",
    category: "MARITIME CONTAINER LOGISTICS",
    year: "2025",
    url: "#contact",
    stack: ["Vite", "Parallax Layers", "UI Architecture", "Responsive"],
    summary:
      "Platform korporat logistik depo kontainer maritim dengan struktur tata letak presisi dan visualisasi alur operasional.",
    accent: "#fbbf24",
    glow: "rgba(251, 191, 36, 0.26)",
    bg: "linear-gradient(155deg, #271b09 0%, #130e06 55%, #070604 100%)",
    visualType: "grid",
  },
];

const MANIFESTO_WORDS = [
  "MENGGABUNGKAN",
  "REKAYASA",
  "PERANGKAT",
  "LUNAK",
  "DAN",
  "ESTETIKA",
  "TIPOGRAFI",
  "UNTUK",
  "PRODUK",
  "DIGITAL",
  "BERKARAKTER.",
];

const SKILL_TABS = [
  {
    id: "web",
    label: "WEB & BACKEND",
    icon: Terminal,
    items: [
      { name: "Frontend Core", detail: "HTML5, CSS3, JavaScript (ES6+), React, TypeScript" },
      { name: "Backend & API", detail: "PHP, Express.js, REST API, .NET (Exploring)" },
      { name: "Database & Cloud", detail: "MySQL, SQL, Supabase, XAMPP" },
      { name: "3D & Motion", detail: "Three.js, Framer Motion, Tailwind CSS" },
    ],
  },
  {
    id: "design",
    label: "UI/UX & BRAND",
    icon: Layers,
    items: [
      { name: "Interface & Web", detail: "Figma, Responsive Design Systems, Editorial Layout" },
      { name: "Graphic & Apparel", detail: "Adobe Photoshop, Canva, Streetwear Graphics" },
      { name: "Brand Identity", detail: "Monogram, Logo Direction, Visual Guidelines" },
      { name: "AI Creative Flow", detail: "Generative Mockups & Visual Concepting" },
    ],
  },
  {
    id: "ops",
    label: "OFFICE & SYSTEM",
    icon: Cpu,
    items: [
      { name: "Microsoft Excel", detail: "MOS Certified (2016) — Pivot, Formula & Reporting" },
      { name: "Productivity Suite", detail: "Word, PowerPoint, Google Sheets & Docs" },
      { name: "Dev Workflow", detail: "Git, GitHub, VS Code, Netlify, Vercel" },
      { name: "Administration", detail: "Operational Data Management & Documentation" },
    ],
  },
];

const TIMELINE_RECORDS = [
  {
    type: "EDUCATION",
    period: "2025",
    title: "Sarjana Teknik (S.T.) — Teknik Informatika",
    org: "Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA)",
    desc: "Fokus pada rekayasa web full-stack, perancangan sistem informasi, basis data, dan antarmuka pengguna.",
    icon: GraduationCap,
  },
  {
    type: "CERTIFICATION",
    period: "2024",
    title: "Microsoft Office Specialist (MOS) — Excel® 2016",
    org: "Microsoft / Certiport",
    desc: "Sertifikasi resmi internasional untuk analisis data kompleks, formula tingkat lanjut, dan pelaporan.",
    icon: Award,
  },
  {
    type: "CERTIFICATION",
    period: "2024",
    title: "ITP TOEFL® Prediction — Skor 630",
    org: "Centre of Language Improvement",
    desc: "Listening: 63 • Structure & Written Expression: 60 • Reading Comprehension: 66.",
    icon: Award,
  },
  {
    type: "EXPERIENCE",
    period: "JUN – JUL 2026",
    title: "Administrasi SPPG Kayu Putih",
    org: "Dapur MBG Kayu Putih • Jakarta Timur",
    desc: "Mengelola administrasi operasional harian, pendataan tenaga kerja, serta koordinasi rekrutmen unit.",
    icon: Briefcase,
  },
  {
    type: "EXPERIENCE",
    period: "2022 – 2025",
    title: "Staf Tata Usaha & Administrasi",
    org: "MTs Imadun Najah",
    desc: "Pengelolaan arsip administrasi sekolah, pelaporan data institusi, dan operasional perkantoran.",
    icon: Briefcase,
  },
  {
    type: "INTERNSHIP",
    period: "OKT 2021 – FEB 2022",
    title: "MBKM IT Support & Layanan Informasi",
    org: "BPTI UHAMKA",
    desc: "Magang Kampus Merdeka di Badan Pengembangan Teknologi Informasi UHAMKA dengan predikat Sangat Memuaskan.",
    icon: Briefcase,
  },
];

const SOCIALS = [
  { label: "WHATSAPP", value: "+62 859-3041-1943", href: "https://wa.me/6285930411943" },
  { label: "TELEPON", value: "0896-0912-9926", href: "tel:+6289609129926" },
  { label: "EMAIL", value: "faqihiqih@gmail.com", href: "mailto:faqihiqih@gmail.com" },
  { label: "GITHUB", value: "@faqihiqih-sys", href: "https://github.com/faqihiqih-sys" },
  { label: "LINKEDIN", value: "achmad-faqihuddin", href: "https://www.linkedin.com/in/achmad-faqihuddin-117336386/" },
  { label: "FASTWORK", value: "FQH Studio", href: "https://fastwork.id/user/fqh.qih" },
  { label: "INSTAGRAM", value: "@neoxs_creative", href: "https://www.instagram.com/neoxs_creative/" },
];

// INTERACTIVE 3D WIREFRAME ORB CANVAS IN HERO
function HeroWireframeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Generate 3D Fibonacci sphere points
    const count = 88;
    const points = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < count; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      points.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      });
    }

    let angleY = 0;
    let angleX = 0.25;
    let targetPointerX = 0;
    let targetPointerY = 0;

    const onPointerMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      targetPointerX = (clientX / width - 0.5) * 0.9;
      targetPointerY = (clientY / height - 0.5) * 0.9;
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onPointerMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      angleY += 0.0045 + targetPointerX * 0.015;
      angleX += (0.25 + targetPointerY * 0.5 - angleX) * 0.04;

      const radius = Math.min(width, height) * 0.34;
      const cx = width / 2;
      const cy = height / 2;

      const sinY = Math.sin(angleY);
      const cosY = Math.cos(angleY);
      const sinX = Math.sin(angleX);
      const cosX = Math.cos(angleX);

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const scale = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * radius * scale,
          sy: cy + y2 * radius * scale,
          z: z2,
          scale,
        };
      });

      // Draw connecting edges
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.hypot(dx, dy);
          if (dist < radius * 0.44) {
            const alpha = (1 - dist / (radius * 0.44)) * 0.22;
            ctx.strokeStyle = `rgba(45, 212, 191, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      projected.forEach((pt) => {
        const alpha = pt.z > 0 ? 0.65 : 0.18;
        ctx.fillStyle = `rgba(45, 212, 191, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, Math.max(1.2, pt.scale * 1.45), 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("touchmove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
    />
  );
}

function CardVisualArtwork({ type, accent }) {
  if (type === "bars") {
    return (
      <div className="w-full h-24 rounded-xl bg-black/35 border border-white/10 p-3 flex items-end gap-2 overflow-hidden">
        {[38, 65, 52, 88, 74, 96, 68, 84].map((h, i) => (
          <div
            key={i}
            style={{
              height: `${h}%`,
              backgroundColor: i % 2 === 0 ? accent : "rgba(255,255,255,0.22)",
            }}
            className="flex-1 rounded-t-sm"
          />
        ))}
      </div>
    );
  }
  if (type === "orbit") {
    return (
      <div className="w-full h-24 rounded-xl bg-black/35 border border-white/10 relative flex items-center justify-center overflow-hidden">
        <div
          style={{ borderColor: accent }}
          className="w-28 h-28 rounded-full border border-dashed opacity-45 animate-spin"
        />
        <div
          style={{ backgroundColor: accent }}
          className="absolute w-3 h-3 rounded-full shadow-lg"
        />
        <span className="absolute font-mono-tech text-[9px] tracking-[0.26em] text-white/70 uppercase">
          STUDIO // IDENTITY
        </span>
      </div>
    );
  }
  if (type === "wireframe") {
    return (
      <div className="w-full h-24 rounded-xl bg-black/35 border border-white/10 p-3 flex items-center justify-between overflow-hidden">
        <div className="space-y-1.5">
          <div className="w-20 h-2 rounded bg-white/25" />
          <div style={{ backgroundColor: accent }} className="w-12 h-2 rounded opacity-80" />
          <div className="w-16 h-2 rounded bg-white/15" />
        </div>
        <div
          style={{ borderColor: accent }}
          className="w-16 h-16 rounded-xl border rotate-12 flex items-center justify-center font-mono-tech text-[10px] text-white/80"
        >
          3D // OBJ
        </div>
      </div>
    );
  }
  if (type === "monolith") {
    return (
      <div className="w-full h-24 rounded-xl bg-black/35 border border-white/10 flex items-center justify-center gap-3 overflow-hidden">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            style={{
              borderColor: n === 2 ? accent : "rgba(255,255,255,0.16)",
              height: n === 2 ? "68px" : "48px",
            }}
            className="w-8 rounded-md border bg-white/[0.03]"
          />
        ))}
      </div>
    );
  }
  return (
    <div className="w-full h-24 rounded-xl bg-black/35 border border-white/10 p-3 grid grid-cols-4 gap-1.5 overflow-hidden">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          style={{
            backgroundColor: i === 2 || i === 5 ? accent : "rgba(255,255,255,0.08)",
          }}
          className="rounded-sm opacity-75"
        />
      ))}
    </div>
  );
}

function DeckCard({ project, index, total, progress }) {
  const [flipped, setFlipped] = useState(false);

  const step = 1 / total;
  const start = index * step;
  const end = start + step;

  const y = useTransform(
    progress,
    [Math.max(0, start - step), start, end, Math.min(1, end + step)],
    [280, index * 8, -360, -540]
  );
  const scale = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [0.88, 1 - index * 0.012, 0.88]
  );
  const rotateZ = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [index % 2 === 0 ? 4.5 : -4.5, 0, index % 2 === 0 ? -10 : 10]
  );
  const rotateX = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [15, 0, -16]
  );
  const opacity = useTransform(
    progress,
    [Math.max(0, start - step * 1.15), start, end - step * 0.12, end],
    [index === 0 ? 1 : 0, 1, 1, index === total - 1 ? 1 : 0]
  );

  return (
    <motion.div
      style={{
        y,
        scale,
        rotateZ,
        rotateX,
        opacity,
        zIndex: total - index,
      }}
      onClick={() => setFlipped((prev) => !prev)}
      className="absolute inset-0 flex items-center justify-center px-4 sm:px-8 cursor-pointer will-change-transform"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ boxShadow: `0 28px 80px -18px ${project.glow}` }}
        className="relative w-full max-w-xl h-[455px] sm:h-[485px] rounded-3xl preserve-3d"
      >
        {/* FRONT FACE */}
        <div
          style={{ background: project.bg }}
          className="absolute inset-0 backface-hidden rounded-3xl card-glass-border p-6 sm:p-9 flex flex-col justify-between overflow-hidden"
        >
          <div
            style={{ background: project.accent }}
            className="pointer-events-none absolute -top-24 -right-24 w-60 h-60 rounded-full blur-3xl opacity-20"
          />

          <div className="flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
            <span style={{ color: project.accent }}>{project.code}</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-white/80">
              {project.year}
            </span>
          </div>

          <div className="my-3">
            <CardVisualArtwork type={project.visualType} accent={project.accent} />
          </div>

          <div>
            <span
              className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase block mb-1.5"
              style={{ color: project.accent }}
            >
              {project.category}
            </span>
            <h3 className="font-brutal font-extrabold text-2xl sm:text-4xl uppercase text-white leading-[0.98] mb-3">
              {project.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-black/45 border border-white/10 font-mono-tech text-[10px] text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3.5 border-t border-white/15 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-white/65 uppercase">
            <span>ARCHIVE {project.id} / 05</span>
            <span className="inline-flex items-center gap-1.5 text-white font-semibold">
              <RotateCw size={12} style={{ color: project.accent }} /> TAP TO FLIP
            </span>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          style={{
            background: project.bg,
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 backface-hidden rounded-3xl card-glass-border p-6 sm:p-9 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
            <span style={{ color: project.accent }}>SYSTEM OVERVIEW</span>
            <span className="text-white/60">#{project.id}</span>
          </div>

          <div className="my-auto">
            <h4 className="font-brutal font-bold text-2xl sm:text-3xl text-white uppercase mb-3">
              {project.title}
            </h4>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-6">
              {project.summary}
            </p>
            <a
              href={project.url}
              target={project.url.startsWith("http") ? "_blank" : undefined}
              rel={project.url.startsWith("http") ? "noopener noreferrer" : undefined}
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: project.accent }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[#050507] font-mono-tech text-xs font-bold tracking-[0.14em] uppercase"
            >
              {project.url.startsWith("http") ? "LAUNCH LIVE DEMO" : "REQUEST ACCESS"}{" "}
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="pt-3.5 border-t border-white/15 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-white/60 uppercase">
            <span>NEOXS // FQH STUDIO</span>
            <span className="inline-flex items-center gap-1.5 text-white">
              <RotateCw size={12} /> TAP TO RETURN
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ScrubWord({ word, index, total, progress }) {
  const start = index / total;
  const end = Math.min(1, start + 1 / total + 0.08);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const y = useTransform(progress, [start, end], [8, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block mr-[0.26em] will-change-transform"
    >
      {word}
    </motion.span>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState("web");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const heroRef = useRef(null);
  const deckRef = useRef(null);
  const manifestoRef = useRef(null);
  const timelineRef = useRef(null);
  const footerRef = useRef(null);

  // 1. PRELOADER COUNTER (000% -> 100%)
  useEffect(() => {
    document.body.style.overflow = "hidden";
    let current = 0;
    const timer = setInterval(() => {
      current += Math.floor(Math.random() * 18) + 10;
      if (current >= 100) {
        setCount(100);
        clearInterval(timer);
        setTimeout(() => {
          setLoaded(true);
          document.body.style.overflow = "";
        }, 260);
      } else {
        setCount(current);
      }
    }, 38);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "";
    };
  }, []);

  // 2. HERO SCROLL CHOREOGRAPHY
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 160, damping: 26 });
  const topWordX = useTransform(smoothHero, [0, 1], ["0%", "-22%"]);
  const bottomWordX = useTransform(smoothHero, [0, 1], ["0%", "22%"]);
  const heroFade = useTransform(smoothHero, [0, 0.85], [1, 0]);
  const heroScale = useTransform(smoothHero, [0, 1], [1, 1.12]);

  // 3. 3D CARD DECK SCROLL
  const { scrollYProgress: deckScroll } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const smoothDeck = useSpring(deckScroll, {
    stiffness: 155,
    damping: 26,
    mass: 0.25,
  });

  // 4. MANIFESTO WORD SCRUB
  const { scrollYProgress: manifestoScroll } = useScroll({
    target: manifestoRef,
    offset: ["start 80%", "end 40%"],
  });

  // 5. TIMELINE LASER SPINE PROGRESS
  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const spineScaleY = useSpring(timelineScroll, { stiffness: 140, damping: 26 });

  // 6. FOOTER WORDMARK SHIFT
  const { scrollYProgress: footerScroll } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const footerX = useTransform(footerScroll, [0, 1], ["-12%", "0%"]);

  const activeSkillGroup =
    SKILL_TABS.find((t) => t.id === activeSkillTab) || SKILL_TABS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry — ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.open(`mailto:faqihiqih@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-white selection:bg-teal-300 selection:text-[#050507]">
      {/* SPLIT-SHUTTER PRELOADER */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="loader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between"
          >
            <motion.div
              exit={{ y: "-100%" }}
              transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
              className="w-full h-1/2 bg-[#030305] border-b border-white/15 px-5 pt-6 flex justify-between items-start"
            >
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-white/50 uppercase">
                ACHMAD FAQIHUDDIN // 2026
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-teal-300">
                INITIALIZING 3D STAGE
              </span>
            </motion.div>
            <motion.div
              exit={{ y: "100%" }}
              transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
              className="w-full h-1/2 bg-[#030305] px-5 pb-8 flex justify-between items-end"
            >
              <div className="w-32 sm:w-56 h-[2px] bg-white/15 overflow-hidden">
                <div
                  style={{ width: `${count}%` }}
                  className="h-full bg-teal-300 transition-all duration-75"
                />
              </div>
              <span className="font-brutal font-extrabold text-5xl sm:text-8xl leading-none text-white">
                {String(count).padStart(3, "0")}%
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING DOCK NAVBAR */}
      <header className="fixed top-4 inset-x-0 z-50 px-3 flex justify-center pointer-events-none">
        <nav className="pointer-events-auto flex items-center gap-4 sm:gap-7 px-4 sm:px-6 py-2.5 rounded-full bg-[#0c0c10]/85 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase shadow-xl">
          <a href="#home" className="font-bold text-teal-300">
            FAQIH.
          </a>
          <a href="#work" className="text-white/75 hover:text-white transition-colors">
            WORK
          </a>
          <a href="#about" className="text-white/75 hover:text-white transition-colors">
            PROFILE
          </a>
          <a href="#contact" className="text-white/75 hover:text-white transition-colors">
            CONTACT
          </a>
        </nav>
      </header>

      {/* 1. HERO STAGE WITH INTERACTIVE 3D WIREFRAME ORB & DUAL CONTINUOUS MARQUEE */}
      <section
        ref={heroRef}
        id="home"
        className="relative w-full h-[100svh] overflow-hidden studio-grid flex flex-col justify-between pt-20 pb-5"
      >
        <HeroWireframeCanvas />

        <div className="relative z-10 px-4 sm:px-10 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-white/50 uppercase">
          <span>S.T. INFORMATICS // FULLSTACK</span>
          <span>JAKARTA, ID</span>
        </div>

        <motion.div
          style={{ opacity: heroFade, scale: heroScale }}
          className="relative z-10 my-auto px-4 text-center will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-300/30 bg-[#050507]/80 backdrop-blur-sm font-mono-tech text-[10px] tracking-[0.2em] text-teal-300 uppercase mb-4"
          >
            <Sparkles size={11} /> INTERACTIVE PORTFOLIO 2026
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={loaded ? { y: "0%" } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              style={{ x: topWordX }}
              className="font-brutal font-extrabold text-[clamp(2.45rem,11.5vw,10rem)] leading-[0.9] uppercase text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            >
              ACHMAD
            </motion.h1>
          </div>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={loaded ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="my-2.5 flex items-center justify-center gap-3 max-w-3xl mx-auto"
          >
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-teal-300/70 to-white/30" />
            <span className="font-mono-tech text-[9px] sm:text-[11px] tracking-[0.22em] text-white/75 uppercase">
              NEOXS CREATIVE &amp; FQH STUDIO
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-teal-300/70 to-white/30" />
          </motion.div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%" }}
              animate={loaded ? { y: "0%" } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.22 }}
              style={{ x: bottomWordX }}
              className="font-brutal font-extrabold text-[clamp(1.7rem,8.1vw,7.4rem)] leading-[0.94] uppercase text-outline-hero"
            >
              FAQIHUDDIN
            </motion.p>
          </div>
        </motion.div>

        {/* CONTINUOUS AUTO-SCROLLING DUAL RIBBONS */}
        <div className="relative z-10 space-y-1.5 overflow-hidden border-y border-white/10 py-2.5 bg-[#050507]/75 backdrop-blur-sm select-none">
          <div className="animate-marquee-fast font-mono-tech text-[10px] sm:text-xs tracking-[0.22em] text-white/75 uppercase">
            <span className="mx-4">
              FULLSTACK WEB ENGINEERING • REACT &amp; PHP • UI/UX ARCHITECTURE •
              THREE.JS INTERACTIVE • BRAND SYSTEMS •
            </span>
            <span className="mx-4">
              FULLSTACK WEB ENGINEERING • REACT &amp; PHP • UI/UX ARCHITECTURE •
              THREE.JS INTERACTIVE • BRAND SYSTEMS •
            </span>
          </div>
          <div className="animate-marquee-reverse font-mono-tech text-[10px] sm:text-xs tracking-[0.22em] text-teal-300 uppercase">
            <span className="mx-4">
              SCROLL DOWN TO DEAL 3D PROJECT DECK ↓ • TOUCH OR MOVE TO ROTATE
              SPHERE • TAP ANY CARD TO FLIP •
            </span>
            <span className="mx-4">
              SCROLL DOWN TO DEAL 3D PROJECT DECK ↓ • TOUCH OR MOVE TO ROTATE
              SPHERE • TAP ANY CARD TO FLIP •
            </span>
          </div>
        </div>
      </section>

      {/* 2. PINNED 3D INTERACTIVE CARD DECK */}
      <section ref={deckRef} id="work" className="relative w-full h-[430svh] bg-[#050507]">
        <div className="sticky top-0 w-full h-[100svh] overflow-hidden studio-grid flex flex-col justify-between py-20">
          <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex items-end justify-between">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-teal-300 uppercase block mb-1">
                (01) 3D COLLECTOR ARCHIVE
              </span>
              <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase text-white">
                SELECTED WORK
              </h2>
            </div>
            <span className="font-mono-tech text-[10px] sm:text-xs text-white/55 uppercase">
              SCROLL / TAP CARD
            </span>
          </div>

          <div className="relative flex-1 w-full max-w-5xl mx-auto perspective-stage my-2">
            {PROJECTS.map((project, idx) => (
              <DeckCard
                key={project.id}
                project={project}
                index={idx}
                total={PROJECTS.length}
                progress={smoothDeck}
              />
            ))}
          </div>

          <div className="text-center font-mono-tech text-[10px] tracking-[0.2em] text-white/45 uppercase">
            SCROLL CONTINUOUSLY TO DEAL ALL 05 CARDS
          </div>
        </div>
      </section>

      {/* 3. MANIFESTO + 3D STAGGERED SKILL CARDS + SCROLL-LINKED TIMELINE */}
      <section
        ref={manifestoRef}
        id="about"
        className="relative z-20 bg-[#07070a] border-y border-white/10 py-24 sm:py-32 px-4 sm:px-10"
      >
        <div className="max-w-5xl mx-auto">
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-teal-300 uppercase block mb-6">
            (02) DESIGN &amp; ENGINEERING DISCIPLINE
          </span>

          <p className="font-brutal font-extrabold text-[clamp(1.6rem,4.9vw,3.6rem)] uppercase leading-[1.14] text-white break-words">
            {MANIFESTO_WORDS.map((word, idx) => (
              <ScrubWord
                key={idx}
                word={word}
                index={idx}
                total={MANIFESTO_WORDS.length}
                progress={manifestoScroll}
              />
            ))}
          </p>

          {/* INTERACTIVE 3D SKILL MATRIX */}
          <div className="mt-16 p-5 sm:p-8 rounded-3xl bg-[#0c0c11] border border-white/10 shadow-2xl">
            <div className="flex flex-wrap gap-2 mb-7">
              {SKILL_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = tab.id === activeSkillTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSkillTab(tab.id)}
                    className={`relative px-4 py-2.5 rounded-xl font-mono-tech text-[10px] sm:text-xs tracking-[0.14em] uppercase flex items-center gap-2 transition-colors ${
                      active ? "text-[#050507] font-bold" : "text-white/65 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skillPill"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-teal-300"
                      />
                    )}
                    <Icon size={14} className="relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkillGroup.id}
                initial={{ opacity: 0, rotateX: -12, y: 12 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 12, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 perspective-stage"
              >
                {activeSkillGroup.items.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.35 }}
                    whileHover={{ scale: 1.02, borderColor: "rgba(45, 212, 191, 0.5)" }}
                    className="p-5 rounded-2xl bg-gradient-to-br from-[#121218] to-[#08080c] border border-white/10 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-teal-300 uppercase">
                        0{i + 1} // {skill.name}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-300/70" />
                    </div>
                    <p className="text-sm text-white/90 font-medium">{skill.detail}</p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* SCROLL-LINKED LASER SPINE TIMELINE */}
          <div ref={timelineRef} className="mt-16 relative pl-6 sm:pl-10">
            {/* Background Track */}
            <div className="absolute left-1.5 sm:left-3 top-2 bottom-2 w-[2px] bg-white/10 rounded-full" />
            {/* Animated Glowing Progress Spine */}
            <motion.div
              style={{ scaleY: spineScaleY, transformOrigin: "top" }}
              className="absolute left-1.5 sm:left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-teal-300 via-cyan-300 to-purple-400 rounded-full"
            />

            <div className="space-y-5">
              {TIMELINE_RECORDS.map((rec, idx) => {
                const Icon = rec.icon;
                return (
                  <motion.div
                    key={rec.title}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.5,
                      delay: (idx % 2) * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative p-5 sm:p-6 rounded-2xl bg-[#0c0c11] border border-white/10 hover:border-teal-300/40 transition-colors"
                  >
                    {/* Timeline Node Dot */}
                    <span className="absolute -left-[23px] sm:-left-[33px] top-7 w-3 h-3 rounded-full bg-[#050507] border-2 border-teal-300 shadow-[0_0_12px_rgba(45,212,191,0.8)]" />

                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-teal-300 mb-2.5">
                      <span className="inline-flex items-center gap-1.5">
                        <Icon size={13} /> {rec.type}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-white/65">
                        {rec.period}
                      </span>
                    </div>
                    <h3 className="font-brutal font-bold text-lg sm:text-xl text-white mb-1">
                      {rec.title}
                    </h3>
                    <p className="font-mono-tech text-xs text-white/50 mb-2.5">{rec.org}</p>
                    <p className="text-sm text-white/75 leading-relaxed">{rec.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONTACT & GIANT SCROLL-LINKED WORDMARK FOOTER */}
      <footer
        id="contact"
        ref={footerRef}
        className="relative z-20 bg-[#050507] pt-20 pb-10 px-4 sm:px-10 overflow-hidden"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-teal-300 uppercase block mb-2">
              (03) DIRECT CONNECTION
            </span>
            <h2 className="font-brutal font-extrabold text-3xl sm:text-5xl uppercase text-white leading-[0.98] mb-7">
              LET&apos;S BUILD YOUR NEXT SYSTEM.
            </h2>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="py-3.5 flex items-center justify-between hover:px-2.5 hover:bg-white/[0.02] transition-all"
                >
                  <span className="font-mono-tech text-[11px] text-white/45">{s.label}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-white">
                    {s.value} <ArrowUpRight size={14} className="text-teal-300" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end">
            <form
              onSubmit={handleSubmit}
              className="p-6 rounded-2xl bg-[#0c0c11] border border-white/15 space-y-3.5 shadow-2xl"
            >
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-white/55 uppercase block">
                SEND BRIEF
              </span>
              <input
                type="text"
                required
                placeholder="Nama / Perusahaan"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050507] border border-white/15 text-sm text-white focus:outline-none focus:border-teal-300"
              />
              <input
                type="email"
                required
                placeholder="Email Anda"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050507] border border-white/15 text-sm text-white focus:outline-none focus:border-teal-300"
              />
              <textarea
                rows="3"
                required
                placeholder="Detail proyek, website, desain, atau kolaborasi..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050507] border border-white/15 text-sm text-white focus:outline-none focus:border-teal-300"
              />
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 rounded-xl bg-teal-300 text-[#050507] font-mono-tech text-xs font-bold tracking-[0.16em] uppercase hover:bg-teal-200 transition-colors"
              >
                DISPATCH MESSAGE
              </motion.button>
              {sent && (
                <p className="flex items-center gap-2 font-mono-tech text-xs text-teal-300">
                  <Check size={14} /> Membuka aplikasi email...
                </p>
              )}
            </form>
          </div>
        </div>

        {/* GIANT SCROLL-LINKED WORDMARK */}
        <div className="max-w-5xl mx-auto pt-8 border-t border-white/10 overflow-hidden select-none">
          <motion.div
            style={{ x: footerX }}
            className="font-brutal font-extrabold text-[14.5vw] leading-[0.84] uppercase whitespace-nowrap text-white/90 will-change-transform"
          >
            FAQIHUDDIN —
          </motion.div>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-white/45 uppercase">
            <span>ACHMAD FAQIHUDDIN</span>
            <span>JAKARTA, ID — ©2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
