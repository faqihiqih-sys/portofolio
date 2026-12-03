import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowUpRight,
  RotateCw,
  Check,
  Globe,
  Eye,
  Copy,
  Maximize2,
  X,
  ArrowUp,
  Layers,
  Award,
  Briefcase,
  Cpu,
  Radio,
} from "lucide-react";

const BASE_PATH = import.meta.env.BASE_URL || "/";
const PRIMARY_LOGO_SRC = `${BASE_PATH}assets/img/Logo.png`;

const PROJECTS = [
  {
    id: "01",
    code: "SYS // 01",
    title: "SPPG DAPUR MBG BABALI",
    category: "OPERATIONAL SYSTEM & ANALYTICS",
    year: "2026",
    domain: "dapurbabali-demo.42web.io",
    url: "https://dapurbabali-demo.42web.io",
    stack: ["PHP", "MySQL", "Chart Analytics", "Excel & PDF Export"],
    summary:
      "Sistem informasi manajemen operasional dapur SPPG Babali dengan antarmuka publik, dashboard admin, visualisasi data distribusi, serta ekspor laporan Excel & PDF terformat.",
    accent: "#38bdf8",
  },
  {
    id: "02",
    code: "STD // 02",
    title: "NEOXS CREATIVE",
    category: "WEB DEVELOPMENT & DESIGN STUDIO",
    year: "2026",
    domain: "neoxscreative.netlify.app",
    url: "https://neoxscreative.netlify.app/",
    stack: ["HTML5 / CSS3", "JavaScript", "UI/UX Design", "Netlify"],
    summary:
      "Website resmi studio kreatif independen untuk layanan pengembangan website UMKM, desain antarmuka modern, poster digital, dan identitas visual brand.",
    accent: "#e2e8f0",
  },
  {
    id: "03",
    code: "LOG // 03",
    title: "LUMEA DEPO",
    category: "MARITIME CONTAINER LOGISTICS",
    year: "2026",
    domain: "lumea-depo.netlify.app",
    url: "https://lumea-depo.netlify.app/",
    stack: ["Vite", "Parallax Motion", "UI Architecture", "Netlify"],
    summary:
      "Platform korporat logistik depo kontainer maritim dengan struktur tata letak presisi, transisi scroll halus, dan visualisasi alur penyimpanan.",
    accent: "#fbbf24",
  },
  {
    id: "04",
    code: "STR // 04",
    title: "FASHIONABLE",
    category: "MODERN APPAREL STOREFRONT",
    year: "2026",
    domain: "fashionable-alpha.vercel.app",
    url: "https://fashionable-alpha.vercel.app/",
    stack: ["React", "Vite", "Tailwind CSS", "Vercel"],
    summary:
      "Katalog dan etalase fashion digital modern dengan tampilan editorial responsif, eksplorasi koleksi interaktif, dan performa cepat.",
    accent: "#f472b6",
  },
  {
    id: "05",
    code: "LUX // 05",
    title: "NOCTIS PERFUME",
    category: "INTERACTIVE LUXURY SHOWCASE",
    year: "2026",
    domain: "noctis-perfume-pi.vercel.app",
    url: "https://noctis-perfume-pi.vercel.app/",
    stack: ["Scroll Choreography", "Vite", "Editorial UI", "Vercel"],
    summary:
      "Eksplorasi katalog parfum mewah berbasis web interaktif dengan koreografi transisi berlapis, tipografi besar, dan atmosfer gelap.",
    accent: "#c084fc",
  },
];

const ABOUT_CLI_CARDS = [
  {
    counter: "01 / 04",
    artwork: "whoami",
    title: "Who Am I",
    subtitle: "Achmad Faqihuddin, S.T.",
    accent: "#e2e8f0",
    summary:
      "Sarjana Teknik Informatika (UHAMKA, 2025) berbasis di Jakarta. Fokus membangun aplikasi web full-stack, desain antarmuka UI/UX, dan sistem administrasi operasional.",
    lines: [
      "NAME     : Achmad Faqihuddin, S.T. (Faqih)",
      "DEGREE   : Sarjana Teknik Informatika — UHAMKA (2025)",
      "BASED IN : Jakarta, Indonesia",
      "ROLE     : Full-Stack Web Developer, UI/UX Designer & Operational Admin",
    ],
  },
  {
    counter: "02 / 04",
    artwork: "skills",
    title: "Skills",
    subtitle: "Web, Design & Office Stack",
    accent: "#38bdf8",
    summary:
      "Pengembangan web end-to-end, pengelolaan database relasional, perancangan antarmuka modern, serta otomatisasi pengolahan data.",
    lines: [
      "[WEB & BACKEND]  PHP, MySQL, JavaScript (ES6+), React, TypeScript, Express.js, SQL, Supabase",
      "[UI/UX & DESIGN] Figma, Tailwind CSS, Adobe Photoshop, Canva, Brand Identity",
      "[OFFICE & TOOLS] Microsoft Excel (MOS Certified), Word, PowerPoint, Git, GitHub, Vercel, Netlify",
    ],
  },
  {
    counter: "03 / 04",
    artwork: "certifications",
    title: "Certifications",
    subtitle: "MOS Excel 2016 & TOEFL 630",
    accent: "#fbbf24",
    summary:
      "Sertifikasi resmi kompetensi analisis data spreadsheet dan kemampuan bahasa Inggris tingkat lanjut untuk dokumentasi serta komunikasi profesional.",
    lines: [
      "1. Microsoft Office Specialist (MOS) — Excel® 2016 (Certiport)",
      "2. ITP TOEFL® Prediction — Score 630 (Listening 63 | Structure 60 | Reading 66)",
    ],
  },
  {
    counter: "04 / 04",
    artwork: "experience",
    title: "Experience",
    subtitle: "Operational, Admin & IT Track",
    accent: "#c084fc",
    summary:
      "Rekam jejak dalam pengelolaan administrasi operasional unit, logistik, tata usaha institusi pendidikan, dan layanan dukungan teknis IT.",
    lines: [
      "• [2026] Administrasi SPPG Kayu Putih — Dapur MBG Kayu Putih, Jakarta Timur",
      "• [2026] Picker Logistics — PT Maersk",
      "• [2022–2025] Staf Tata Usaha & Administrasi — MTs Imadun Najah",
      "• [2021–2022] MBKM IT Support & Layanan Informasi — BPTI UHAMKA",
    ],
  },
];

const DOSSIER_ITEMS = [
  {
    index: "01",
    code: "DEG // 2025",
    category: "ACADEMIC DEGREE",
    title: "Sarjana Teknik (S.T.) — Teknik Informatika",
    org: "Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA)",
    badge: "FULL-STACK & UI/UX",
    accent: "#e2e8f0",
    metrics: ["GRADUATED 2025", "INFORMATICS ENGINEERING", "SYSTEM ARCHITECTURE"],
    desc: "Fokus pada pengembangan aplikasi web full-stack, perancangan sistem informasi, manajemen basis data SQL/MySQL, dan rekayasa antarmuka pengguna.",
  },
  {
    index: "02",
    code: "MOS // 2024",
    category: "MICROSOFT CERTIFICATION",
    title: "Microsoft Office Specialist (MOS) — Excel® 2016",
    org: "Microsoft / Certiport Official",
    badge: "CERTIFIED SPECIALIST",
    accent: "#38bdf8",
    metrics: ["CERTIPORT VERIFIED", "DATA MODELING", "ADVANCED FORMULAS"],
    desc: "Sertifikasi internasional untuk pengolahan data skala besar, formula analitik tingkat lanjut, otomatisasi tabel, dan pelaporan operasional.",
  },
  {
    index: "03",
    code: "TOEFL // 630",
    category: "LANGUAGE PROFICIENCY",
    title: "ITP TOEFL® Prediction — Skor 630",
    org: "Centre of Language Improvement",
    badge: "SCORE 630 / 677",
    accent: "#fbbf24",
    metrics: ["LISTENING 63", "STRUCTURE 60", "READING 66"],
    desc: "Capaian skor tinggi pada Listening Comprehension (63), Structure & Written Expression (60), dan Reading Comprehension (66).",
  },
  {
    index: "04",
    code: "OPS // 2026",
    category: "OPERATIONAL ROLE",
    title: "Administrasi SPPG Kayu Putih",
    org: "Dapur MBG Kayu Putih • Jakarta Timur",
    badge: "OPERATIONAL ADMIN",
    accent: "#34d399",
    metrics: ["JAKARTA TIMUR", "WORKFORCE DATA", "DAILY REPORTING"],
    desc: "Mengelola administrasi operasional unit, pendataan tenaga kerja, koordinasi rekrutmen, serta digitalisasi pelaporan harian.",
  },
  {
    index: "05",
    code: "ADM // 22–25",
    category: "INSTITUTIONAL ADMIN",
    title: "Staf Tata Usaha & Administrasi",
    org: "MTs Imadun Najah",
    badge: "3 YEARS TENURE",
    accent: "#c084fc",
    metrics: ["2022 — 2025", "DIGITAL ARCHIVES", "ACADEMIC OPS"],
    desc: "Bertanggung jawab atas pengelolaan arsip digital institusi, administrasi akademik, serta penyusunan laporan berkala.",
  },
  {
    index: "06",
    code: "IT // 21–22",
    category: "IT INFRASTRUCTURE",
    title: "MBKM IT Support & Layanan Informasi",
    org: "BPTI UHAMKA",
    badge: "SANGAT MEMUASKAN",
    accent: "#f472b6",
    metrics: ["KAMPUS MERDEKA", "TECHNICAL SUPPORT", "CAMPUS SYSTEMS"],
    desc: "Magang Kampus Merdeka di Badan Pengembangan Teknologi Informasi UHAMKA dalam dukungan teknis infrastruktur dan layanan digital kampus.",
  },
];

const SOCIALS = [
  { label: "WHATSAPP", tag: "FAST RESPONSE", value: "+62 859-3041-1943", href: "https://wa.me/6285930411943", copyable: true },
  { label: "TELEPON", tag: "DIRECT CALL", value: "0896-0912-9926", href: "tel:+6289609129926", copyable: true },
  { label: "EMAIL", tag: "OFFICIAL MAIL", value: "faqihiqih@gmail.com", href: "mailto:faqihiqih@gmail.com", copyable: true },
  { label: "GITHUB", tag: "CODE ARCHIVE", value: "@faqihiqih-sys", href: "https://github.com/faqihiqih-sys", copyable: false },
  { label: "LINKEDIN", tag: "NETWORK", value: "achmad-faqihuddin", href: "https://www.linkedin.com/in/achmad-faqihuddin-117336386/", copyable: false },
  { label: "FASTWORK", tag: "FREELANCE", value: "FQH Studio", href: "https://fastwork.id/user/fqh.qih", copyable: false },
  { label: "INSTAGRAM", tag: "VISUAL LOG", value: "@neoxs_creative", href: "https://www.instagram.com/neoxs_creative/", copyable: false },
];

const BRIEF_TOPICS = [
  "Full-Stack Web App",
  "Dashboard & Sistem Data",
  "UI/UX Redesign",
  "Landing Page Brand",
  "Kolaborasi / Rekrutmen",
];

// CLEAN LOGO PROCESSOR + FAVICON GENERATOR
function InstantLogoAsset({ className = "w-20 h-20" }) {
  const [logoSrc, setLogoSrc] = useState(PRIMARY_LOGO_SRC);
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      try {
        const size = 256;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, size, size);

        const imgData = ctx.getImageData(0, 0, size, size);
        const d = imgData.data;
        let minX = size, minY = size, maxX = 0, maxY = 0;

        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const i = (y * size + x) * 4;
            const r = d[i], g = d[i + 1], b = d[i + 2];
            if ((r + g + b) / 3 > 238) {
              d[i + 3] = 0;
            } else {
              d[i] = Math.min(255, r + 35);
              d[i + 1] = Math.min(255, g + 38);
              d[i + 2] = Math.min(255, b + 44);
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
        ctx.putImageData(imgData, 0, 0);

        if (maxX > minX && maxY > minY) {
          const cropW = maxX - minX;
          const cropH = maxY - minY;
          const out = document.createElement("canvas");
          out.width = 256;
          out.height = 256;
          const octx = out.getContext("2d");
          const scale = Math.min(238 / cropW, 238 / cropH);
          const dw = cropW * scale;
          const dh = cropH * scale;
          octx.drawImage(
            canvas,
            minX,
            minY,
            cropW,
            cropH,
            (256 - dw) / 2,
            (256 - dh) / 2,
            dw,
            dh
          );
          const croppedUrl = out.toDataURL("image/png");
          setLogoSrc(croppedUrl);

          const favCanvas = document.createElement("canvas");
          favCanvas.width = 64;
          favCanvas.height = 64;
          const fctx = favCanvas.getContext("2d");
          fctx.fillStyle = "#08090c";
          fctx.beginPath();
          fctx.roundRect(0, 0, 64, 64, 16);
          fctx.fill();
          fctx.strokeStyle = "rgba(226, 232, 240, 0.55)";
          fctx.lineWidth = 2;
          fctx.stroke();
          fctx.drawImage(out, 2, 2, 60, 60);

          document.querySelectorAll("link[rel*='icon']").forEach((el) => el.remove());
          const link = document.createElement("link");
          link.rel = "icon";
          link.type = "image/png";
          link.href = favCanvas.toDataURL("image/png");
          document.head.appendChild(link);
        }
      } catch {
        // Fallback to direct path
      }
    };
    img.src = PRIMARY_LOGO_SRC;
    return () => {
      active = false;
    };
  }, []);

  if (!broken) {
    return (
      <img
        src={logoSrc}
        alt="Faqih Logo"
        onError={() => setBroken(true)}
        className={`${className} object-contain drop-shadow-[0_12px_28px_rgba(255,255,255,0.22)] select-none`}
        draggable={false}
      />
    );
  }

  return <span className="font-sharp-metal text-5xl text-white select-none">F</span>;
}

// 00. ULTRA-CLEAN ARCHITECTURAL SPLIT-SHUTTER APERTURE PRELOADER (ZERO STAR CLUTTER)
function ArchitecturalAperturePreloader({ count, visible }) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (count / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="aperture-shutter"
          className="fixed inset-0 z-[100] pointer-events-auto flex items-center justify-center overflow-hidden select-none"
        >
          {/* Left Obsidian Shutter Blade */}
          <motion.div
            initial={{ x: "0%" }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.72, ease: [0.83, 0, 0.17, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#050507] border-r border-white/15 will-change-transform"
          />

          {/* Right Obsidian Shutter Blade */}
          <motion.div
            initial={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.72, ease: [0.83, 0, 0.17, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#050507] border-l border-white/15 will-change-transform"
          />

          {/* Subtle Architectural Crosshair Hairlines */}
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-white/[0.07]" />
            <div className="absolute inset-y-0 left-1/2 w-[1px] bg-white/[0.07]" />
            <div className="absolute top-6 left-6 font-mono-tech text-[10px] tracking-[0.22em] text-white/45 uppercase">
              FAQIH // SYSTEM BOOT
            </div>
            <div className="absolute top-6 right-6 font-mono-tech text-[10px] tracking-[0.22em] text-white/45 uppercase">
              {String(Math.round((count / 100) * 360)).padStart(3, "0")}°
            </div>
            <div className="absolute bottom-6 left-6 font-mono-tech text-[10px] tracking-[0.22em] text-white/45 uppercase">
              JAKARTA — ID
            </div>
            <div className="absolute bottom-6 right-6 font-mono-tech text-[10px] tracking-[0.22em] text-white/45 uppercase">
              [ {String(count).padStart(3, "0")} / 100 ]
            </div>
          </motion.div>

          {/* Center Precision Aperture Ring + Logo */}
          <motion.div
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg
                viewBox="0 0 140 140"
                className="absolute inset-0 w-full h-full -rotate-90"
              >
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  style={{ transition: "stroke-dashoffset 80ms linear" }}
                />
              </svg>

              <InstantLogoAsset className="w-16 h-16" />
            </div>

            <span className="mt-4 font-mono-tech text-xs tracking-[0.34em] text-white font-bold tabular-nums">
              {String(count).padStart(3, "0")}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 00B. HERO — ASYMMETRIC ARCHITECTURAL SPLIT-GRID + 3D INTERACTIVE POINTER MONOLITH
function HeroArchitecturalSection({ heroRef, loaded, scrollPct }) {
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, { stiffness: 160, damping: 26 });
  const xLeft = useTransform(smoothScroll, [0, 1], ["0%", "-14%"]);
  const xRight = useTransform(smoothScroll, [0, 1], ["0%", "14%"]);
  const heroScale = useTransform(smoothScroll, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(smoothScroll, [0, 0.85, 1], [1, 0.92, 0.35]);

  // Interactive 3D Pointer Tilt & Radial Spotlight for Identity Slab
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(180);
  const spotY = useMotionValue(180);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [9, -9]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-11, 11]), {
    stiffness: 220,
    damping: 22,
  });
  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, rgba(255,255,255,0.16), transparent 75%)`;

  const handleSlabMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
    spotX.set(e.clientX - rect.left);
    spotY.set(e.clientY - rect.top);
  };

  const handleSlabLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full min-h-[100svh] bg-[#050507] overflow-hidden flex flex-col justify-between pt-20 pb-8 px-4 sm:px-10"
    >
      {/* Subtle Architectural Blueprint Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(255,255,255,0.08),transparent_55%)]" />

      {/* Top Architectural Telemetry Strip */}
      <div className="relative z-10 max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] text-white/55 uppercase">
        <span>[00] ACHMAD FAQIHUDDIN, S.T.</span>
        <span className="inline-flex items-center gap-2 text-white/85">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          AVAILABLE FOR SYSTEMS &amp; WEB
        </span>
        <span className="hidden sm:inline text-slate-300">
          JKT // {String(scrollPct).padStart(3, "0")}%
        </span>
      </div>

      {/* Main Asymmetric 12-Column Editorial Stage */}
      <motion.div
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="relative z-10 max-w-6xl w-full mx-auto my-auto py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center will-change-transform"
      >
        {/* Left 7 Columns: Dual-Axis Scroll-Driven Kinetic Typography + Editorial Statement */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white text-[#050507] font-mono-tech text-[10px] font-bold tracking-[0.18em] uppercase">
              FULL-STACK DEVELOPER
            </span>
            <span className="px-3 py-1 rounded-full border border-white/25 text-white/80 font-mono-tech text-[10px] tracking-[0.18em] uppercase">
              UI/UX ARCHITECT
            </span>
          </div>

          <div className="space-y-1 overflow-hidden">
            <motion.div
              style={{ x: xLeft }}
              initial={{ y: 40, opacity: 0 }}
              animate={loaded ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            >
              <h1 className="font-brutal font-extrabold text-[clamp(3.6rem,12vw,8.6rem)] leading-[0.86] tracking-tight uppercase chrome-text">
                FAQIH<span className="text-white">.</span>
              </h1>
            </motion.div>

            <motion.div
              style={{ x: xRight }}
              initial={{ y: 40, opacity: 0 }}
              animate={loaded ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
              className="flex flex-wrap items-baseline gap-3"
            >
              <span className="font-sharp-metal text-[clamp(2.2rem,6.5vw,4.8rem)] leading-[0.95] text-white">
                Digital
              </span>
              <span className="font-brutal font-extrabold text-[clamp(1.7rem,5.5vw,4.4rem)] leading-[0.92] uppercase text-stroke-chrome">
                SYSTEMS
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={loaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          >
            <p className="text-xs sm:text-sm text-white/75 max-w-md leading-relaxed">
              Merancang aplikasi web full-stack, sistem operasional berbasis data, dan
              antarmuka presisi di bawah{" "}
              <span className="text-white font-semibold">NEOXS CREATIVE</span>.
            </p>

            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#050507] font-mono-tech text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-slate-200 transition-colors"
              >
                05 WORKS <ArrowUpRight size={14} />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-white/25 hover:border-white text-white font-mono-tech text-[11px] tracking-[0.15em] uppercase transition-colors"
              >
                PROFILE
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right 5 Columns: Interactive 3D Pointer-Tilting Identity Monolith Slab */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={loaded ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          style={{ perspective: "1200px" }}
          className="lg:col-span-5"
        >
          <motion.div
            onMouseMove={handleSlabMove}
            onMouseLeave={handleSlabLeave}
            style={{ rotateX, rotateY }}
            className="relative rounded-3xl border border-white/25 bg-[#0a0b10]/90 p-6 sm:p-7 shadow-[0_30px_80px_rgba(0,0,0,0.88)] overflow-hidden select-none"
          >
            {/* Dynamic Pointer Spotlight */}
            <motion.div
              style={{ background: spotlightBg }}
              className="pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-white/55 uppercase pb-4 border-b border-white/10">
              <span>ENGINEER DOSSIER</span>
              <span>S.T. — UHAMKA</span>
            </div>

            <div className="relative z-10 py-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/15 flex items-center justify-center shrink-0">
                <InstantLogoAsset className="w-11 h-11" />
              </div>
              <div className="min-w-0">
                <h2 className="font-brutal font-extrabold text-lg sm:text-xl uppercase text-white leading-tight truncate">
                  ACHMAD FAQIHUDDIN
                </h2>
                <p className="font-mono-tech text-[11px] text-slate-300 mt-0.5">
                  Full-Stack &amp; UI/UX Engineer
                </p>
                <p className="font-mono-tech text-[10px] text-white/50 mt-1">
                  Jakarta, Indonesia
                </p>
              </div>
            </div>

            {/* Telemetry Mini Metrics Grid */}
            <div className="relative z-10 grid grid-cols-3 gap-2 pt-4 border-t border-white/10 font-mono-tech">
              <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="block text-[9px] text-white/45 uppercase">DEPLOYED</span>
                <span className="text-sm font-bold text-white">05 APPS</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="block text-[9px] text-white/45 uppercase">CERTIFIED</span>
                <span className="text-sm font-bold text-sky-300">MOS 16</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                <span className="block text-[9px] text-white/45 uppercase">TOEFL ITP</span>
                <span className="text-sm font-bold text-amber-300">630</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Minimalist Hairline Index Bar (Replaces Generic Solid Tape) */}
      <div className="relative z-10 max-w-6xl w-full mx-auto pt-4 border-t border-white/15 flex items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
        <span className="truncate">
          01 WORK • 02 ABOUT • 03 CREDENTIALS • 04 CONTACT
        </span>
        <span className="shrink-0 text-white/80">SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

// WEBSITE LIVE SNAPSHOT FOR SECTION (01) WORK
function WebsiteScreenshot({ project }) {
  const primaryShot = `https://s0.wp.com/mshots/v1/${encodeURIComponent(
    project.url
  )}?w=1000&h=720`;
  const secondaryShot = `https://image.thum.io/get/width/1000/crop/720/${project.url}`;

  const [imgSrc, setImgSrc] = useState(primaryShot);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [failedAll, setFailedAll] = useState(false);

  const handleImgError = () => {
    if (imgSrc === primaryShot) {
      setImgSrc(secondaryShot);
    } else {
      setFailedAll(true);
    }
  };

  return (
    <div className="relative w-full h-full bg-[#0a0b0e] overflow-hidden select-none">
      {!imgLoaded && !failedAll && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0c0d11] animate-pulse">
          <Globe size={24} style={{ color: project.accent }} className="mb-2 opacity-80" />
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
            LOADING LIVE SNAPSHOT...
          </span>
        </div>
      )}

      {!failedAll ? (
        <img
          src={imgSrc}
          alt={`Preview ${project.title}`}
          onLoad={() => setImgLoaded(true)}
          onError={handleImgError}
          draggable={false}
          className={`w-full h-full object-cover object-top transition-all duration-700 ${
            imgLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0c0d11]">
          <Globe size={28} style={{ color: project.accent }} className="mb-3" />
          <p className="font-brutal font-bold text-xl text-white uppercase">{project.title}</p>
          <p className="font-mono-tech text-xs text-white/50 mt-1">{project.domain}</p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-black/45" />
    </div>
  );
}

// 01. WORK — 3D SCROLL DECK WITH TAP/SWIPE FLIP
function DeckCard({ project, index, total, progress }) {
  const [flipped, setFlipped] = useState(false);
  const [isInteractable, setIsInteractable] = useState(index === 0);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const step = 1 / total;
  const start = index * step;
  const end = start + step;

  useEffect(() => {
    const unsubscribe = progress.on("change", (latest) => {
      const activeIndex = Math.min(
        total - 1,
        Math.max(0, Math.floor(latest * total + 0.32))
      );
      setIsInteractable(activeIndex === index);
    });
    return () => unsubscribe();
  }, [progress, index, total]);

  const y = useTransform(
    progress,
    [Math.max(0, start - step), start, end, Math.min(1, end + step)],
    [290, index * 8, -370, -550]
  );
  const scale = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [0.88, 1 - index * 0.012, 0.88]
  );
  const rotateZ = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [index % 2 === 0 ? 4 : -4, 0, index % 2 === 0 ? -9 : 9]
  );
  const rotateX = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [14, 0, -15]
  );
  const opacity = useTransform(
    progress,
    [Math.max(0, start - step * 1.15), start, end - step * 0.12, end],
    [index === 0 ? 1 : 0, 1, 1, index === total - 1 ? 1 : 0]
  );

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
      e.stopPropagation();
      setFlipped((prev) => !prev);
    }
  };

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
      className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 sm:px-8 will-change-transform"
    >
      <div
        onClick={() => setFlipped((prev) => !prev)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          perspective: "1400px",
          pointerEvents: isInteractable ? "auto" : "none",
        }}
        className="relative w-full max-w-xl h-[470px] sm:h-[510px] cursor-pointer select-none"
      >
        <motion.div
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            pointerEvents: flipped ? "none" : "auto",
          }}
          className="absolute inset-0 rounded-3xl border border-white/25 overflow-hidden bg-[#08090c] shadow-[0_30px_90px_rgba(0,0,0,0.92)]"
        >
          <WebsiteScreenshot project={project} />

          <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-white text-[#050507] font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase">
              {project.code}
            </span>
            <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] text-white/85 truncate max-w-[200px]">
              {project.domain}
            </span>
          </div>

          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 flex flex-col justify-end">
            <span
              style={{ color: project.accent }}
              className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase mb-1"
            >
              {project.category}
            </span>
            <h3 className="font-brutal font-extrabold text-2xl sm:text-4xl uppercase text-white leading-[0.96] mb-4">
              {project.title}
            </h3>

            <div className="pt-3.5 border-t border-white/20 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase">
              <span className="inline-flex items-center gap-1.5 text-white font-bold">
                <RotateCw size={13} style={{ color: project.accent }} /> TAP / SWIPE TO FLIP
              </span>
              <span className="text-white/60">{project.id} / 05</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ rotateY: flipped ? 0 : -180 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            pointerEvents: flipped ? "auto" : "none",
          }}
          className="absolute inset-0 rounded-3xl border border-white/25 chrome-bevel p-6 sm:p-9 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
            <span style={{ color: project.accent }}>PROJECT SPECIFICATION</span>
            <span className="px-2.5 py-0.5 rounded bg-white/10 text-white/80">
              {project.year}
            </span>
          </div>

          <div className="my-auto py-3">
            <h4 className="font-brutal font-extrabold text-2xl sm:text-3xl text-white uppercase leading-tight mb-3">
              {project.title}
            </h4>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-5">
              {project.summary}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/15 font-mono-tech text-[10px] text-white/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#050507] font-mono-tech text-xs font-bold tracking-[0.15em] uppercase hover:bg-slate-200 transition-colors"
            >
              VISIT LIVE WEBSITE <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="pt-3.5 border-t border-white/15 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-white/60 uppercase">
            <span className="truncate max-w-[180px]">{project.domain}</span>
            <span className="inline-flex items-center gap-1.5 text-white font-semibold">
              <Eye size={13} style={{ color: project.accent }} /> TAP / SWIPE BACK
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// CUSTOM MONOCHROME VECTOR ARTWORK FOR ABOUT CARDS
function AboutCardArtwork({ type, accent, isExpanded }) {
  return (
    <div className="relative h-32 sm:h-36 w-full bg-[#06070a] overflow-hidden border-y border-white/10 flex items-center justify-center select-none">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {type === "whoami" && (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <circle
            cx="120"
            cy="60"
            r="42"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <circle
            cx="120"
            cy="60"
            r="26"
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
            opacity={isExpanded ? 0.9 : 0.45}
          />
          <line x1="65" y1="60" x2="175" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="120" y1="12" x2="120" y2="108" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <polygon
            points="120,44 134,60 120,76 106,60"
            fill="rgba(255,255,255,0.08)"
            stroke="#ffffff"
            strokeWidth="1.2"
          />
          <text x="16" y="22" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="monospace">
            ID // S.T. INFORMATIKA
          </text>
          <text x="16" y="106" fill={accent} fontSize="8" fontFamily="monospace">
            6.2088° S, 106.8456° E
          </text>
        </svg>
      )}

      {type === "skills" && (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <g stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" fill="none">
            <path d="M40 35 L120 22 L200 35 L120 48 Z" />
            <path d="M40 60 L120 47 L200 60 L120 73 Z" stroke={accent} />
            <path d="M40 85 L120 72 L200 85 L120 98 Z" />
          </g>
          <circle cx="120" cy="22" r="3" fill="#ffffff" />
          <circle cx="120" cy="47" r="3.5" fill={accent} />
          <circle cx="120" cy="72" r="3" fill="#ffffff" />
          <text x="16" y="20" fill="rgba(255,255,255,0.55)" fontSize="8" fontFamily="monospace">
            UI // REACT • TS
          </text>
          <text x="148" y="108" fill={accent} fontSize="8" fontFamily="monospace">
            DB // MYSQL • SQL
          </text>
        </svg>
      )}

      {type === "certifications" && (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <rect
            x="28"
            y="24"
            width="82"
            height="72"
            rx="10"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.28)"
          />
          <rect
            x="130"
            y="24"
            width="82"
            height="72"
            rx="10"
            fill="rgba(255,255,255,0.04)"
            stroke={accent}
          />
          <text x="40" y="48" fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="monospace">
            CERTIPORT
          </text>
          <text x="40" y="70" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="monospace">
            MOS 16
          </text>
          <text x="142" y="48" fill={accent} fontSize="8" fontFamily="monospace">
            ITP SCORE
          </text>
          <text x="142" y="70" fill="#ffffff" fontSize="14" fontWeight="bold" fontFamily="monospace">
            630
          </text>
        </svg>
      )}

      {type === "experience" && (
        <svg viewBox="0 0 240 120" className="w-full h-full">
          <polyline
            points="28,88 86,68 148,46 212,26"
            fill="none"
            stroke={accent}
            strokeWidth="2"
          />
          {[
            { x: 28, y: 88, yr: "21" },
            { x: 86, y: 68, yr: "22" },
            { x: 148, y: 46, yr: "25" },
            { x: 212, y: 26, yr: "26" },
          ].map((pt) => (
            <g key={pt.yr}>
              <circle cx={pt.x} cy={pt.y} r="4.5" fill="#06070a" stroke="#ffffff" strokeWidth="1.8" />
              <text
                x={pt.x - 6}
                y={pt.y + 16}
                fill="rgba(255,255,255,0.7)"
                fontSize="8"
                fontFamily="monospace"
              >
                {pt.yr}
              </text>
            </g>
          ))}
        </svg>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101218] via-transparent to-transparent" />
    </div>
  );
}

// 02. ABOUT — EXPANDING HORIZONTAL INDEX CARDS + KINETIC PARALLAX WATERMARK
function ExpandingAboutSection() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalCard, setModalCard] = useState(null);
  const cardRefs = useRef([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["12%", "-18%"]);

  const handleSelectCard = (idx) => {
    setActiveIdx(idx);
    const el = cardRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 bg-[#07080b] border-t border-white/15 py-24 sm:py-32 px-4 sm:px-10 overflow-hidden"
    >
      {/* Scroll-Driven Kinetic Background Watermark */}
      <motion.div
        style={{ x: watermarkX }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 left-0 whitespace-nowrap font-brutal font-extrabold text-[clamp(4.5rem,16vw,13rem)] leading-none uppercase text-white/[0.03]"
      >
        ENGINEER • ARCHITECT • SYSTEMS •
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8"
        >
          <div>
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
              (02) ABOUT &amp; PROFILE DIRECTORY
            </span>
            <h2 className="font-brutal font-extrabold text-2xl sm:text-4xl uppercase chrome-text">
              ACHMAD FAQIHUDDIN, S.T.
            </h2>
          </div>
          <span className="font-mono-tech text-[10px] text-white/55 uppercase">
            TAP CARD TO EXPAND • TAP ↗ FOR FULL VIEW
          </span>
        </motion.div>

        {/* Horizontal Expanding Cards (01 / 04 – 04 / 04) */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory"
        >
          {ABOUT_CLI_CARDS.map((card, idx) => {
            const isExpanded = activeIdx === idx;

            return (
              <motion.div
                key={card.counter}
                ref={(el) => (cardRefs.current[idx] = el)}
                layout
                onClick={() => handleSelectCard(idx)}
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
                className={`snap-center shrink-0 rounded-2xl border overflow-hidden cursor-pointer select-none flex flex-col justify-between transition-colors ${
                  isExpanded
                    ? "w-[84vw] sm:w-[440px] bg-[#101218] border-white/35 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                    : "w-[44vw] sm:w-[175px] bg-[#090a0e] border-white/15 hover:border-white/30"
                }`}
              >
                <div className="px-3.5 pt-3.5 pb-2.5 flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-bold tracking-[0.12em] ${
                      isExpanded
                        ? "bg-white text-[#050507]"
                        : "bg-white/10 text-white/80"
                    }`}
                  >
                    {card.counter}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setModalCard(card);
                    }}
                    title="Buka detail penuh"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-white hover:text-[#050507] text-white/80 flex items-center justify-center transition-colors shrink-0"
                  >
                    <Maximize2 size={12} />
                  </button>
                </div>

                <AboutCardArtwork
                  type={card.artwork}
                  accent={card.accent}
                  isExpanded={isExpanded}
                />

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-brutal font-extrabold text-xl sm:text-2xl text-white leading-tight">
                      {card.title}
                    </h3>
                    <p
                      style={{ color: card.accent }}
                      className="font-mono-tech text-[10px] uppercase tracking-[0.1em] mt-0.5 truncate"
                    >
                      {card.subtitle}
                    </p>

                    {isExpanded && (
                      <div className="mt-3 space-y-2.5">
                        <p className="text-xs text-white/75 leading-relaxed">
                          {card.summary}
                        </p>
                        <div className="p-3 rounded-xl bg-[#07080b] border border-white/10 font-mono-tech text-[11px] text-white/90 space-y-1.5">
                          {card.lines.map((line, lIdx) => (
                            <p key={lIdx} className="leading-relaxed break-words">
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] text-white/55">
                    <span>{isExpanded ? "EXPANDED" : "OPEN"}</span>
                    <span>+</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Expanded Detail Modal */}
      <AnimatePresence>
        {modalCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalCard(null)}
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl chrome-bevel border border-white/25 p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white text-[#050507] font-mono-tech text-[10px] font-bold">
                  {modalCard.counter} • {modalCard.title.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => setModalCard(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white hover:text-[#050507] text-white transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              <h3 className="font-brutal font-extrabold text-2xl sm:text-3xl uppercase text-white">
                {modalCard.subtitle}
              </h3>

              <p className="text-sm text-white/80 leading-relaxed">
                {modalCard.summary}
              </p>

              <div className="p-4 rounded-2xl bg-[#07080b] border border-white/15 font-mono-tech text-xs text-white/90 space-y-2">
                {modalCard.lines.map((pt, i) => (
                  <p key={i} className="leading-relaxed break-words">
                    {pt}
                  </p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// 03. CREDENTIALS & EXPERIENCE — FRAMER STICKY TELEMETRY INSPECTOR + KINETIC CARDS
function StickyTelemetryDossierSection() {
  const sectionRef = useRef(null);
  const [selectedIdx, setSelectedIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 75%"],
  });
  const spineScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const activeItem = DOSSIER_ITEMS[selectedIdx];

  const getIcon = (idx) => {
    if (idx === 0) return <Cpu size={16} />;
    if (idx === 1 || idx === 2) return <Award size={16} />;
    if (idx === 3 || idx === 4) return <Briefcase size={16} />;
    return <Layers size={16} />;
  };

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="relative z-20 bg-[#050507] border-t border-white/15 py-24 sm:py-32 px-4 sm:px-10"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-2"
        >
          <div>
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
              (03) TELEMETRY DOSSIER STAGE
            </span>
            <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase chrome-text">
              CREDENTIALS &amp; EXPERIENCE
            </h2>
          </div>
          <span className="font-mono-tech text-[10px] text-white/55 uppercase">
            SELECT RECORD TO INSPECT
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Live Telemetry Inspector Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative rounded-3xl chrome-bevel border border-white/25 p-6 sm:p-7 overflow-hidden">
              {/* Scroll-Linked Vertical Spine */}
              <div className="absolute left-0 inset-y-0 w-1 bg-white/10">
                <motion.div
                  style={{ scaleY: spineScaleY, transformOrigin: "top" }}
                  className="w-full h-full bg-white"
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white text-[#050507] font-mono-tech text-[10px] font-bold tracking-[0.14em]">
                      RECORD {activeItem.index} / 06
                    </span>
                    <span
                      style={{ color: activeItem.accent }}
                      className="font-mono-tech text-[10px] tracking-[0.16em] uppercase"
                    >
                      {activeItem.code}
                    </span>
                  </div>

                  <div>
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-white/50 uppercase block mb-1">
                      {activeItem.category}
                    </span>
                    <h3 className="font-brutal font-extrabold text-xl sm:text-2xl uppercase text-white leading-snug">
                      {activeItem.title}
                    </h3>
                    <p className="font-mono-tech text-xs text-slate-300 mt-1">
                      {activeItem.org}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed pt-3 border-t border-white/10">
                    {activeItem.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeItem.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/15 font-mono-tech text-[10px] text-white/85"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Staggered Kinetic Track Cards */}
          <div className="lg:col-span-7 space-y-3">
            {DOSSIER_ITEMS.map((item, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <motion.button
                  key={item.index}
                  type="button"
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ x: 6 }}
                  onClick={() => setSelectedIdx(idx)}
                  onMouseEnter={() => setSelectedIdx(idx)}
                  className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-[#11131a] border-white/45 shadow-[0_18px_45px_rgba(0,0,0,0.75)]"
                      : "bg-[#08090d] border-white/12 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      style={{
                        borderColor: isSelected ? item.accent : "rgba(255,255,255,0.15)",
                        color: isSelected ? item.accent : "rgba(255,255,255,0.65)",
                      }}
                      className="w-10 h-10 rounded-xl border bg-white/[0.03] flex items-center justify-center shrink-0 transition-colors"
                    >
                      {getIcon(idx)}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-mono-tech text-[10px] text-white/50">
                        <span>/{item.index}</span>
                        <span>•</span>
                        <span>{item.code}</span>
                      </div>
                      <h4 className="font-brutal font-bold text-base sm:text-lg uppercase text-white truncate mt-0.5">
                        {item.title}
                      </h4>
                      <p className="font-mono-tech text-[11px] text-white/60 truncate">
                        {item.org}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full font-mono-tech text-[9.5px] font-bold uppercase shrink-0 ${
                      isSelected
                        ? "bg-white text-[#050507]"
                        : "bg-white/10 text-white/70"
                    }`}
                  >
                    {isSelected ? "ACTIVE" : "VIEW"}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// 04. CONTACT — SPOTLIGHT BENTO CHANNEL TILES + DISPATCH CONSOLE
function ContactSpotlightSection({ formData, setFormData, handleSubmit, sent }) {
  const sectionRef = useRef(null);
  const [copiedKey, setCopiedKey] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(BRIEF_TOPICS[0]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const leftSplitX = useTransform(scrollYProgress, [0, 1], [-45, 0]);
  const rightSplitX = useTransform(scrollYProgress, [0, 1], [45, 0]);

  const copyText = (e, key, val) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-20 bg-[#07080b] border-t border-white/15 pt-24 pb-20 px-4 sm:px-10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Split-Curtain Converging Headline */}
        <div className="mb-12">
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-2">
            (04) DIRECT DISPATCH &amp; CHANNELS
          </span>
          <div className="overflow-hidden">
            <motion.h2
              style={{ x: leftSplitX }}
              className="font-brutal font-extrabold text-3xl sm:text-6xl uppercase chrome-text leading-[0.94]"
            >
              INITIATE
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              style={{ x: rightSplitX }}
              className="font-brutal font-extrabold text-3xl sm:text-6xl uppercase text-stroke-chrome leading-[0.94]"
            >
              COLLABORATION.
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 6 Cols: Interactive Spotlight Channel Bento Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
            {SOCIALS.map((s, idx) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                whileHover={{ y: -3 }}
                className={`group relative rounded-2xl border border-white/15 hover:border-white/40 bg-[#0b0c11] p-4 flex flex-col justify-between transition-colors ${
                  idx === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-white/50 group-hover:text-white transition-colors">
                    0{idx + 1} // {s.label}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {s.copyable && (
                      <button
                        type="button"
                        onClick={(e) => copyText(e, s.label, s.value)}
                        title={`Salin ${s.label}`}
                        className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white hover:text-[#050507] text-white/70 transition-colors"
                      >
                        {copiedKey === s.label ? <Check size={12} /> : <Copy size={12} />}
                      </button>
                    )}
                    <span className="p-1.5 rounded-lg bg-white/[0.05] group-hover:bg-white group-hover:text-[#050507] text-white/80 transition-colors">
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm sm:text-base font-bold text-white truncate">
                    {s.value}
                  </p>
                  <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-slate-400 uppercase">
                    {s.tag}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Right 6 Cols: Elevated Transmit Brief Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 rounded-3xl chrome-bevel border border-white/20 p-6 sm:p-8"
          >
            <form
              onSubmit={(e) => handleSubmit(e, selectedTopic)}
              className="space-y-5"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.2em] text-white uppercase">
                  <Radio size={13} className="text-emerald-400" /> TRANSMIT BRIEF
                </span>
                <span className="font-mono-tech text-[10px] text-white/45 uppercase">
                  FAQIH@JAKARTA
                </span>
              </div>

              {/* Topic Selector Pills */}
              <div>
                <span className="block font-mono-tech text-[10px] tracking-[0.18em] text-white/50 uppercase mb-2">
                  00 // PILIH TOPIK
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {BRIEF_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      className={`px-3 py-1.5 rounded-full font-mono-tech text-[10px] transition-colors ${
                        selectedTopic === topic
                          ? "bg-white text-[#050507] font-bold"
                          : "bg-white/[0.05] text-white/75 border border-white/15 hover:border-white/35"
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] tracking-[0.18em] text-white/50 uppercase mb-1">
                  01 // NAMA ATAU ORGANISASI
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Nusantara / Studio"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full py-2.5 bg-transparent border-b border-white/25 text-sm text-white focus:outline-none focus:border-white placeholder:text-white/25 transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] tracking-[0.18em] text-white/50 uppercase mb-1">
                  02 // ALAMAT EMAIL
                </label>
                <input
                  type="email"
                  required
                  placeholder="nama@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full py-2.5 bg-transparent border-b border-white/25 text-sm text-white focus:outline-none focus:border-white placeholder:text-white/25 transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] tracking-[0.18em] text-white/50 uppercase mb-1">
                  03 // DETAIL KEBUTUHAN
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Jelaskan ruang lingkup, estimasi waktu, atau kebutuhan tim..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full py-2.5 bg-transparent border-b border-white/25 text-sm text-white focus:outline-none focus:border-white placeholder:text-white/25 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-white text-[#050507] font-mono-tech text-xs font-bold tracking-[0.2em] uppercase hover:bg-slate-200 transition-colors flex items-center justify-between px-5"
              >
                <span>SEND DISPATCH</span>
                <span>↗</span>
              </button>

              {sent && (
                <p className="flex items-center gap-2 font-mono-tech text-xs text-emerald-300">
                  <Check size={14} /> Membuka aplikasi email...
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// 05. FOOTER — KINETIC HORIZON MONOLITH + REAL-TIME JAKARTA CLOCK + MAGNETIC TOP THRUSTER
function KineticMonolithFooter() {
  const footerRef = useRef(null);
  const [jakartaTime, setJakartaTime] = useState("");
  const pointerX = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [45, 0]);
  const backLayerX = useTransform(smoothPointerX, [-1, 1], [-24, 24]);
  const frontLayerX = useTransform(smoothPointerX, [-1, 1], [14, -14]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setJakartaTime(`${formatted} WIB`);
      } catch {
        setJakartaTime("WIB // UTC+7");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const norm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerX.set(norm);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={() => pointerX.set(0)}
      className="relative z-20 bg-[#050507] border-t border-white/20 pt-14 pb-8 px-4 sm:px-10 overflow-hidden select-none"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Horizon Telemetry & Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-white/15">
          <div className="flex items-center gap-3.5">
            <InstantLogoAsset className="w-11 h-11" />
            <div>
              <p className="font-brutal font-bold text-sm uppercase text-white">
                ACHMAD FAQIHUDDIN, S.T.
              </p>
              <p className="font-mono-tech text-[10px] tracking-[0.16em] text-white/55 uppercase">
                NEOXS CREATIVE • FQH STUDIO
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-white/65 uppercase">
            <a href="#home" className="hover:text-white transition-colors">
              [00] HOME
            </a>
            <a href="#work" className="hover:text-white transition-colors">
              [01] WORK
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              [02] ABOUT
            </a>
            <a href="#credentials" className="hover:text-white transition-colors">
              [03] DOSSIER
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/25 hover:bg-white hover:text-[#050507] font-mono-tech text-[10px] font-bold tracking-[0.18em] text-white uppercase transition-colors"
          >
            BACK TO TOP <ArrowUp size={13} />
          </button>
        </div>

        {/* Center Interactive Kinetic Dual-Plane Wordmark */}
        <motion.div
          style={{ scale: wordmarkScale, y: wordmarkY }}
          className="relative py-8 sm:py-12 flex items-center justify-center overflow-hidden"
        >
          {/* Back Outlined Echo Layer */}
          <motion.span
            style={{ x: backLayerX }}
            aria-hidden="true"
            className="pointer-events-none absolute font-brutal font-extrabold text-[clamp(4.8rem,23vw,14.5rem)] leading-[0.82] uppercase text-stroke-chrome opacity-45"
          >
            FAQIH.
          </motion.span>

          {/* Foreground Sharp-Metal Chrome Wordmark */}
          <motion.div
            style={{ x: frontLayerX }}
            className="relative z-10 font-sharp-metal text-[clamp(5.2rem,24vw,15rem)] leading-[0.82] chrome-text"
          >
            Faqih.
          </motion.div>
        </motion.div>

        {/* Bottom Coordinates & Real-Time Jakarta Clock */}
        <div className="pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[10px] tracking-[0.2em] text-white/55 uppercase">
          <span>JAKARTA, INDONESIA • 6.2088° S, 106.8456° E</span>
          <span className="text-white font-semibold tabular-nums">
            LOCAL TIME // {jakartaTime}
          </span>
          <span>©2026 ALL RIGHTS RESERVED</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [scrolledNav, setScrolledNav] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const heroRef = useRef(null);
  const deckRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let current = 0;
    const timer = setInterval(() => {
      current += Math.floor(Math.random() * 11) + 7;
      if (current >= 100) {
        setCount(100);
        clearInterval(timer);
        setTimeout(() => {
          setLoaded(true);
          document.body.style.overflow = "";
        }, 280);
      } else {
        setCount(current);
      }
    }, 48);

    const onScroll = () => {
      const y = window.scrollY;
      setScrolledNav(y > 80);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollPct(Math.min(100, Math.max(0, Math.round((y / maxScroll) * 100))));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      document.body.style.overflow = "";
    };
  }, []);

  const { scrollYProgress: deckScroll } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const smoothDeck = useSpring(deckScroll, {
    stiffness: 155,
    damping: 26,
    mass: 0.25,
  });

  const handleSubmit = (e, topic = "Project Inquiry") => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] — ${formData.name}`);
    const body = encodeURIComponent(
      `Topik: ${topic}\nNama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.open(`mailto:faqihiqih@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#f4f4f6] selection:bg-white selection:text-[#050507]">
      {/* 00. Minimalist Architectural Aperture Shutter Preloader */}
      <ArchitecturalAperturePreloader count={count} visible={!loaded} />

      {/* Floating Pill Navbar */}
      <header className="fixed top-4 inset-x-0 z-50 px-3 flex justify-center pointer-events-none">
        <nav
          className={`pointer-events-auto flex items-center gap-3.5 sm:gap-6 px-4 sm:px-5 py-2.5 rounded-full backdrop-blur-md border font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase transition-all duration-300 ${
            scrolledNav
              ? "bg-[#11131a]/95 border-white/30 shadow-[0_12px_35px_rgba(0,0,0,0.85)]"
              : "bg-[#0a0b0f]/80 border-white/15 shadow-xl"
          }`}
        >
          <a href="#home" className="font-bold text-white">
            FAQIH.
          </a>
          <a href="#work" className="text-white/65 hover:text-white transition-colors">
            WORK
          </a>
          <a href="#about" className="text-white/65 hover:text-white transition-colors">
            ABOUT
          </a>
          <a href="#credentials" className="text-white/65 hover:text-white transition-colors">
            DOSSIER
          </a>
          <a href="#contact" className="text-white/65 hover:text-white transition-colors">
            CONTACT
          </a>
          <span className="pl-2 border-l border-white/15 text-slate-300 font-bold tabular-nums">
            {String(scrollPct).padStart(2, "0")}%
          </span>
        </nav>
      </header>

      {/* 00. Asymmetric Architectural Hero */}
      <HeroArchitecturalSection
        heroRef={heroRef}
        loaded={loaded}
        scrollPct={scrollPct}
      />

      {/* 01. Live Websites 3D Deck */}
      <section ref={deckRef} id="work" className="relative w-full h-[430svh] bg-[#050507]">
        <div className="sticky top-0 w-full h-[100svh] overflow-hidden obsidian-mesh flex flex-col justify-between py-20">
          <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex items-end justify-between">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
                (01) DEPLOYED WEB ARCHIVE
              </span>
              <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase chrome-text">
                LIVE WEBSITES
              </h2>
            </div>
            <span className="font-mono-tech text-[10px] sm:text-xs text-white/60 uppercase">
              TAP / SWIPE CARD
            </span>
          </div>

          <div className="relative flex-1 w-full max-w-5xl mx-auto my-2">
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

          <div className="text-center font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
            SCROLL TO CYCLE • TAP OR SWIPE CARD TO ROTATE 3D
          </div>
        </div>
      </section>

      {/* 02. About — Expanding Horizontal Cards + Kinetic Watermark */}
      <ExpandingAboutSection />

      {/* 03. Credentials & Experience — Sticky Telemetry Inspector Stage */}
      <StickyTelemetryDossierSection />

      {/* 04. Contact — Spotlight Channel Bento + Dispatch Console */}
      <ContactSpotlightSection
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        sent={sent}
      />

      {/* 05. Footer — Kinetic Horizon Monolith */}
      <KineticMonolithFooter />
    </div>
  );
}
