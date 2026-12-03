import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useInView,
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
  ChevronLeft,
  ChevronRight,
  Terminal,
  FileText,
  Download,
  Search,
} from "lucide-react";

const BASE_PATH = import.meta.env.BASE_URL || "/";
const PRIMARY_LOGO_SRC = `${BASE_PATH}assets/img/Logo.png`;
const CV_PDF_SRC = `${BASE_PATH}assets/CV-Achmad-Faqihuddin.pdf`;

const HR_SUMMARY_TEXT = [
  "Achmad Faqihuddin, S.T. — Sarjana Teknik Informatika (UHAMKA, 2025)",
  "Role: Full-Stack Web Developer, UI/UX Designer & Operational Admin",
  "Tech & Tools: PHP, MySQL, JavaScript, React, TypeScript, Express.js, Supabase, Figma, Tailwind CSS, Excel (MOS Certified)",
  "Credentials: Microsoft Office Specialist (MOS) Excel 2016 & ITP TOEFL Score 630/677",
  "Live Portfolio: 5 Deployed Production Web Apps",
  "WhatsApp: +62 859-3041-1943 | Email: faqihiqih@gmail.com | GitHub: github.com/faqihiqih-sys",
].join("\n");

const ROLE_LENSES = [
  {
    id: "all",
    label: "VIEW: ALL",
    badge: "HYBRID ENGINEER & OPS",
    statement:
      "Merancang aplikasi web full-stack, sistem operasional berbasis data, dan antarmuka digital presisi dari Jakarta.",
  },
  {
    id: "web",
    label: "WEB & UI/UX",
    badge: "FULL-STACK & INTERFACE",
    statement:
      "Fokus pada pengembangan web interaktif modern menggunakan React, TypeScript, Vite, Tailwind CSS, dan arsitektur UI/UX responsif.",
  },
  {
    id: "ops",
    label: "IT & OPS",
    badge: "SYSTEMS & DATA ADMIN",
    statement:
      "Fokus pada sistem informasi operasional, database SQL/MySQL, pelaporan terstruktur (MOS Excel 2016), dan dukungan teknis IT.",
  },
];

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
    webRank: 4,
    opsRank: 1,
    xray: {
      problem:
        "Pencatatan distribusi harian dan rekap administrasi dapur SPPG membutuhkan ketelitian tinggi namun sebelumnya memakan waktu lama saat menyusun laporan berkala.",
      architecture:
        "Membangun sistem web berbasis PHP & MySQL dengan pemisahan antarmuka publik dan dashboard admin, grafik analitik distribusi, serta modul ekspor otomatis ke format Excel & PDF.",
      impact:
        "Mempercepat penyusunan laporan operasional harian yang terstandarisasi, meminimalkan selisih pencatatan, dan memudahkan pemantauan data secara terpusat.",
    },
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
    webRank: 3,
    opsRank: 3,
    xray: {
      problem:
        "Klien UMKM dan brand independen membutuhkan etalase jasa digital yang memuat katalog layanan web, UI/UX, dan portofolio desain dalam satu alur komunikasi cepat.",
      architecture:
        "Merancang arsitektur front-end ringan berbasis HTML5, CSS3, dan JavaScript modular dengan optimasi aset visual serta deployment berkelanjutan di Netlify.",
      impact:
        "Meningkatkan kejelasan penawaran layanan digital dan mempercepat konversi konsultasi klien langsung melalui kanal WhatsApp dan Fastwork.",
    },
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
    webRank: 5,
    opsRank: 2,
    xray: {
      problem:
        "Layanan logistik dan penyimpanan kontainer membutuhkan tampilan profil perusahaan yang modern dan mudah dipahami mitra bisnis secara visual.",
      architecture:
        "Mengembangkan antarmuka korporat menggunakan Vite dengan grid struktural presisi, transisi parallax terkontrol, dan hierarki informasi layanan yang ringkas.",
      impact:
        "Menyajikan alur operasional depo kontainer secara jelas dan responsif di berbagai ukuran layar perangkat.",
    },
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
    webRank: 2,
    opsRank: 4,
    xray: {
      problem:
        "Etalase katalog pakaian membutuhkan navigasi koleksi yang cepat, ringan di perangkat mobile, dan menonjolkan detail produk tanpa gangguan visual.",
      architecture:
        "Dibangun dengan komponen React + Vite dan Tailwind CSS menggunakan struktur kartu produk modular serta state filtering yang responsif.",
      impact:
        "Menghasilkan pengalaman menjelajah katalog fashion yang mulus dengan waktu muat cepat di Vercel Edge Network.",
    },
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
    webRank: 1,
    opsRank: 5,
    xray: {
      problem:
        "Produk parfum premium memerlukan pengalaman penceritaan visual (*visual storytelling*) berbasis scroll yang terasa imersif namun tetap stabil di layar ponsel.",
      architecture:
        "Mengimplementasikan koreografi transisi berbasis progres scroll, lapisan kedalaman visual gelap, dan kontrol viewport yang terkalibrasi untuk perangkat sentuh.",
      impact:
        "Menciptakan presentasi produk interaktif berkarakter kuat yang menunjukkan penguasaan animasi front-end modern.",
    },
  },
];

const ABOUT_CLI_CARDS = [
  {
    counter: "01 / 04",
    artwork: "whoami",
    title: "Who Am I",
    subtitle: "Informatics Graduate • Jakarta",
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
    shortCode: "DEG",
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
    shortCode: "MOS",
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
    shortCode: "ITP",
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
    shortCode: "OPS",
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
    shortCode: "ADM",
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
    shortCode: "SYS",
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

// ============================================================================
// CUSTOM TEXT ANIMATION PRIMITIVES (100% MOBILE CHROME GPU SAFE)
// ============================================================================

const GLYPH_POOL = "01/#ΞΔ■✦//<>";

function CipherScrambleText({ text, className = "", trigger = true, duration = 560 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const shouldRun = trigger && inView;
  const [display, setDisplay] = useState(text);
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (!shouldRun || hasPlayed.current) return;
    hasPlayed.current = true;

    const totalFrames = Math.max(12, Math.round(duration / 28));
    let frame = 0;

    const id = setInterval(() => {
      frame += 1;
      const lockRatio = frame / totalFrames;
      const lockedCount = Math.floor(lockRatio * text.length);

      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "•" || char === "—" || char === "/") return char;
          if (idx < lockedCount) return char;
          return GLYPH_POOL[(idx + frame * 3) % GLYPH_POOL.length];
        })
        .join("");

      setDisplay(next);

      if (frame >= totalFrames) {
        clearInterval(id);
        setDisplay(text);
      }
    }, 28);

    return () => clearInterval(id);
  }, [shouldRun, text, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

function SlitRevealHeading({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  return (
    <div ref={ref} className="overflow-hidden py-0.5">
      <motion.div
        initial={{ y: "105%", skewY: 3 }}
        animate={isInView ? { y: "0%", skewY: 0 } : { y: "105%", skewY: 3 }}
        transition={{
          duration: 0.68,
          delay,
          ease: [0.19, 1, 0.22, 1],
        }}
        className={`will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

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

// 00. ARCHITECTURAL SPLIT-SHUTTER APERTURE PRELOADER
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
          <motion.div
            initial={{ x: "0%" }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.72, ease: [0.83, 0, 0.17, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#050507] border-r border-white/15 will-change-transform"
          />

          <motion.div
            initial={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.72, ease: [0.83, 0, 0.17, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#050507] border-l border-white/15 will-change-transform"
          />

          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-white/[0.07]" />
            <div className="absolute inset-y-0 left-1/2 w-[1px] bg-white/[0.07]" />
            <div className="absolute top-6 left-6 font-mono-tech text-[10px] tracking-[0.22em] text-white/45 uppercase">
              FAQIH // PORTFOLIO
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

          <motion.div
            exit={{ scale: 0.88, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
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

// ============================================================================
// 00B. HERO — MONUMENTAL DUAL-PLANE STAGE + ROLE-LENS SWITCHER & RECRUITER KIT
// ============================================================================
function HeroArchitecturalSection({
  heroRef,
  loaded,
  scrollPct,
  roleLens,
  setRoleLens,
  onCopySummary,
  hrCopied,
}) {
  const [coords, setCoords] = useState({ x: 512, y: 384 });
  const activeLens = ROLE_LENSES.find((r) => r.id === roleLens) || ROLE_LENSES[0];

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, { stiffness: 175, damping: 28 });

  const scrollSkewX = useTransform(smoothScroll, [0, 1], [0, -6]);
  const scrollTracking = useTransform(smoothScroll, [0, 1], ["-0.01em", "0.08em"]);
  const ghostScrollX = useTransform(smoothScroll, [0, 1], ["0%", "14%"]);
  const dividerFill = useTransform(smoothScroll, [0, 0.7], ["30%", "100%"]);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const lightX = useMotionValue(50);
  const lightY = useMotionValue(42);

  const fgX = useSpring(useTransform(normX, [-1, 1], [-12, 12]), {
    stiffness: 200,
    damping: 24,
  });
  const fgY = useSpring(useTransform(normY, [-1, 1], [-8, 8]), {
    stiffness: 200,
    damping: 24,
  });
  const bgGhostX = useSpring(useTransform(normX, [-1, 1], [22, -22]), {
    stiffness: 180,
    damping: 24,
  });
  const bgGhostY = useSpring(useTransform(normY, [-1, 1], [14, -14]), {
    stiffness: 180,
    damping: 24,
  });
  const pointerSkew = useSpring(useTransform(normX, [-1, 1], [-3.5, 3.5]), {
    stiffness: 220,
    damping: 24,
  });

  const ambientSpotlight = useMotionTemplate`radial-gradient(560px circle at ${lightX}% ${lightY}%, rgba(255,255,255,0.095), transparent 66%)`;
  const crosshairLeft = useMotionTemplate`${lightX}%`;
  const crosshairTop = useMotionTemplate`${lightY}%`;

  const handleInteraction = (clientX, clientY, target) => {
    const rect = target.getBoundingClientRect();
    const rx = (clientX - rect.left) / rect.width;
    const ry = (clientY - rect.top) / rect.height;
    normX.set(rx * 2 - 1);
    normY.set(ry * 2 - 1);
    lightX.set(rx * 100);
    lightY.set(ry * 100);
    setCoords({
      x: Math.round(rx * 1000),
      y: Math.round(ry * 1000),
    });
  };

  const resetInteraction = () => {
    normX.set(0);
    normY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={(e) => handleInteraction(e.clientX, e.clientY, e.currentTarget)}
      onMouseLeave={resetInteraction}
      onTouchMove={(e) => {
        if (e.touches[0]) {
          handleInteraction(e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
        }
      }}
      onTouchEnd={resetInteraction}
      className="relative w-full min-h-[100svh] bg-[#050507] overflow-hidden flex flex-col justify-between pt-20 pb-7 px-5 sm:px-10 select-none"
    >
      {/* Architectural Grid + Interactive Laser Reticle Hairlines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <motion.div
        style={{ left: crosshairLeft }}
        className="pointer-events-none absolute inset-y-0 w-[1px] bg-white/[0.06]"
      />
      <motion.div
        style={{ top: crosshairTop }}
        className="pointer-events-none absolute inset-x-0 h-[1px] bg-white/[0.06]"
      />
      <motion.div
        style={{ background: ambientSpotlight }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Top Architectural Frame Line */}
      <div className="relative z-10 max-w-6xl w-full mx-auto flex items-center justify-between gap-3 pb-4 border-b border-white/15 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] text-white/60 uppercase">
        <span className="truncate">
          <CipherScrambleText
            text="[00] DIGITAL ARCHITECTURE // JKT"
            trigger={loaded}
            duration={640}
          />
        </span>
        <span className="inline-flex items-center gap-2 text-white/90 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <CipherScrambleText text="OPEN FOR ROLES // 2026" trigger={loaded} duration={540} />
        </span>
      </div>

      {/* Center Monumental Dual-Plane Typographic Stage */}
      <div className="relative z-10 max-w-6xl w-full mx-auto my-auto py-4 flex flex-col justify-center">
        {/* Role Discipline Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4 sm:mb-6">
          <span className="px-3.5 py-1 rounded-full bg-white text-[#050507] font-mono-tech text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase">
            <CipherScrambleText
              text={activeLens.badge}
              trigger={loaded}
              duration={520}
            />
          </span>
          <span className="px-3.5 py-1 rounded-full border border-white/25 text-white/85 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] uppercase">
            MOS EXCEL • TOEFL 630
          </span>
        </div>

        {/* Dual-Plane Wordmark */}
        <div className="relative space-y-1 sm:space-y-2">
          <motion.div
            style={{ x: bgGhostX, y: bgGhostY }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 sm:-top-5 left-2 sm:left-4 opacity-30 will-change-transform"
          >
            <motion.span
              style={{ x: ghostScrollX }}
              className="block font-brutal font-extrabold text-[clamp(3.9rem,16vw,11.5rem)] leading-[0.84] uppercase text-stroke-chrome"
            >
              FAQIH.
            </motion.span>
          </motion.div>

          <div className="overflow-hidden py-1">
            <motion.div
              initial={{ y: "105%", skewY: 4 }}
              animate={loaded ? { y: "0%", skewY: 0 } : { y: "105%", skewY: 4 }}
              transition={{ duration: 0.72, ease: [0.19, 1, 0.22, 1], delay: 0.08 }}
              style={{ x: fgX, y: fgY, skewX: scrollSkewX }}
              className="will-change-transform"
            >
              <motion.h1
                style={{ letterSpacing: scrollTracking, skewX: pointerSkew }}
                className="font-brutal font-extrabold text-[clamp(3.9rem,16vw,11.5rem)] leading-[0.84] uppercase chrome-text"
              >
                FAQIH<span className="text-white">.</span>
              </motion.h1>
            </motion.div>
          </div>

          <div className="overflow-hidden py-1">
            <motion.div
              initial={{ y: "105%", skewY: -3 }}
              animate={loaded ? { y: "0%", skewY: 0 } : { y: "105%", skewY: -3 }}
              transition={{ duration: 0.72, ease: [0.19, 1, 0.22, 1], delay: 0.16 }}
              className="flex flex-wrap items-baseline gap-x-4 gap-y-1 will-change-transform"
            >
              <span className="font-sharp-metal text-[clamp(2.3rem,8vw,5.8rem)] leading-[0.94] text-white">
                Digital
              </span>
              <span className="font-brutal font-extrabold text-[clamp(1.85rem,6.8vw,5.2rem)] leading-[0.9] uppercase text-stroke-chrome">
                PORTFOLIO
              </span>
            </motion.div>
          </div>
        </div>

        {/* Scroll-Driven Architectural Ruler Line */}
        <div className="my-5 sm:my-7 w-full h-[1px] bg-white/12 overflow-hidden">
          <motion.div
            style={{ width: dividerFill }}
            className="h-full bg-white/80 will-change-transform"
          />
        </div>

        {/* Dynamic Role Statement + Mechanical Role-Lens Switcher + 1-Click Recruiter Kit */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-3.5 max-w-xl">
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {activeLens.statement}
            </p>

            {/* Compact Mechanical Role-Lens Switcher */}
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/15">
              {ROLE_LENSES.map((lens) => {
                const active = roleLens === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => setRoleLens(lens.id)}
                    className={`px-3 py-1 rounded-full font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-all ${
                      active
                        ? "bg-white text-[#050507] font-bold"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1-Click Recruiter Kit Actions */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#050507] font-mono-tech text-[10.5px] font-bold tracking-[0.15em] uppercase hover:bg-slate-200 transition-colors"
            >
              05 WORKS <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={onCopySummary}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-white/25 hover:border-white bg-white/[0.03] text-white font-mono-tech text-[10.5px] tracking-[0.14em] uppercase transition-colors"
            >
              {hrCopied ? (
                <>
                  <Check size={14} className="text-emerald-400" /> HR SUMMARY COPIED
                </>
              ) : (
                <>
                  <Copy size={13} /> COPY HR SUMMARY
                </>
              )}
            </button>

            <a
              href={CV_PDF_SRC}
              download="CV-Achmad-Faqihuddin.pdf"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-white/25 hover:border-white bg-white/[0.03] text-white font-mono-tech text-[10.5px] tracking-[0.14em] uppercase transition-colors"
            >
              <Download size={13} /> CV PDF
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Footer Hairline */}
      <div className="relative z-10 max-w-6xl w-full mx-auto pt-4 border-t border-white/15 flex items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
        <span className="tabular-nums">
          AXIS // {String(coords.x).padStart(3, "0")}·{String(coords.y).padStart(3, "0")} •{" "}
          {String(scrollPct).padStart(3, "0")}%
        </span>
        <span className="text-white/80">SCROLL TO EXPLORE ↓</span>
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

// 01. WORK — 3D SCROLL DECK WITH TAP/SWIPE FLIP + ENGINEERING X-RAY TRIGGER
function DeckCard({ project, index, total, progress, onOpenXray }) {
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
        className="relative w-full max-w-xl h-[475px] sm:h-[515px] cursor-pointer select-none"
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
              <span className="text-white/60">0{index + 1} / 05</span>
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

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white text-[#050507] font-mono-tech text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-slate-200 transition-colors"
              >
                VISIT LIVE <ArrowUpRight size={14} />
              </a>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenXray(project);
                }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-white/30 hover:border-white bg-white/[0.05] text-white font-mono-tech text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
              >
                <FileText size={13} style={{ color: project.accent }} /> CASE BRIEF +
              </button>
            </div>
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

// ENGINEERING X-RAY CASE BRIEF DRAWER/MODAL
function EngineeringXrayModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ clipPath: "inset(50% 0 50% 0)" }}
          animate={{ clipPath: "inset(0% 0 0% 0)" }}
          exit={{ clipPath: "inset(50% 0 50% 0)" }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[92] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl chrome-bevel border border-white/30 p-6 sm:p-8 space-y-5 max-h-[88svh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
              <span className="px-3 py-1 rounded-full bg-white text-[#050507] font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase">
                ENGINEERING X-RAY // {project.code}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-white hover:text-[#050507] text-white transition-colors"
              >
                <X size={15} />
              </button>
            </div>

            <div>
              <h3 className="font-brutal font-extrabold text-2xl sm:text-3xl uppercase text-white">
                {project.title}
              </h3>
              <p
                style={{ color: project.accent }}
                className="font-mono-tech text-[11px] tracking-[0.16em] uppercase mt-1"
              >
                {project.category} • {project.domain}
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#07080b] border border-white/15">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-white/50 uppercase block mb-1">
                  01 // PROBLEM STATEMENT
                </span>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {project.xray.problem}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#07080b] border border-white/15">
                <span
                  style={{ color: project.accent }}
                  className="font-mono-tech text-[10px] tracking-[0.18em] uppercase block mb-1"
                >
                  02 // SYSTEM ARCHITECTURE &amp; STACK
                </span>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {project.xray.architecture}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#07080b] border border-white/15">
                <span className="font-mono-tech text-[10px] tracking-[0.18em] text-emerald-400 uppercase block mb-1">
                  03 // MEASURABLE IMPACT
                </span>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {project.xray.impact}
                </p>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded bg-white/[0.06] border border-white/15 font-mono-tech text-[10px] text-white/80"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#050507] font-mono-tech text-[10px] font-bold tracking-[0.14em] uppercase hover:bg-slate-200 transition-colors"
              >
                LIVE SITE <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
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
function ExpandingAboutSection({ activeIdx, setActiveIdx }) {
  const sectionRef = useRef(null);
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
      <motion.div
        style={{ x: watermarkX }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 left-0 whitespace-nowrap font-brutal font-extrabold text-[clamp(4.5rem,16vw,13rem)] leading-none uppercase text-white/[0.03]"
      >
        ENGINEER • ARCHITECT • SYSTEMS •
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
              <CipherScrambleText text="(02) ABOUT & PROFILE DIRECTORY" />
            </span>
            <SlitRevealHeading>
              <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase chrome-text">
                PROFILE &amp; STACK
              </h2>
            </SlitRevealHeading>
          </div>
          <span className="font-mono-tech text-[10px] text-white/55 uppercase">
            TAP CARD TO EXPAND • TAP ↗ FOR FULL VIEW
          </span>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory">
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
        </div>
      </div>

      <AnimatePresence>
        {modalCard && (
          <motion.div
            initial={{ clipPath: "inset(50% 0 50% 0)" }}
            animate={{ clipPath: "inset(0% 0 0% 0)" }}
            exit={{ clipPath: "inset(50% 0 50% 0)" }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setModalCard(null)}
            className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ============================================================================
// 03. CREDENTIALS & EXPERIENCE — 3D FANNED ARC / ORBITAL ROLODEX STAGE
// ============================================================================
function OrbitalFanDossierSection({ activeIdx, setActiveIdx }) {
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth < 640);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const total = DOSSIER_ITEMS.length;

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const getIcon = (idx) => {
    if (idx === 0) return <Cpu size={17} />;
    if (idx === 1 || idx === 2) return <Award size={17} />;
    if (idx === 3 || idx === 4) return <Briefcase size={17} />;
    return <Layers size={17} />;
  };

  const getSignedOffset = (idx) => {
    let diff = idx - activeIdx;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="credentials"
      className="relative z-20 bg-[#050507] border-t border-white/15 py-24 sm:py-32 px-4 sm:px-10 overflow-hidden select-none"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20">
        <div className="w-[580px] h-[580px] sm:w-[820px] sm:h-[820px] rounded-full border border-dashed border-white/20" />
        <div className="absolute w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full border border-white/10" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
              <CipherScrambleText text="(03) ORBITAL CREDENTIAL ARC" />
            </span>
            <SlitRevealHeading>
              <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase chrome-text">
                CREDENTIALS &amp; EXPERIENCE
              </h2>
            </SlitRevealHeading>
          </div>

          {/* Quantified Proof Strip */}
          <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.14em] uppercase">
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-sky-300">
              MOS EXCEL 2016
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-amber-300">
              TOEFL 630 / 677
            </span>
          </div>
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{ perspective: "1500px" }}
          className="relative w-full h-[455px] sm:h-[435px] flex items-center justify-center"
        >
          {DOSSIER_ITEMS.map((item, idx) => {
            const offset = getSignedOffset(idx);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const xSpread = isMobile ? offset * 34 : offset * 145;
            const yArc = absOffset * (isMobile ? 16 : 24);
            const rotZ = offset * (isMobile ? 6.5 : 8.5);
            const rotY = offset * (isMobile ? -12 : -16);
            const zIndex = 40 - absOffset * 8;
            const isVisible = absOffset <= 2;

            return (
              <motion.div
                key={item.index}
                initial={false}
                animate={{
                  x: xSpread,
                  y: yArc,
                  rotateZ: rotZ,
                  rotateY: rotY,
                  scale: isCenter ? 1 : Math.max(0.84, 1 - absOffset * 0.065),
                  opacity: isVisible ? (isCenter ? 1 : 0.88 - absOffset * 0.18) : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 26,
                  mass: 0.75,
                }}
                onClick={() => {
                  if (!isCenter) setActiveIdx(idx);
                }}
                style={{
                  zIndex,
                  transformOrigin: "50% 115%",
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className={`absolute w-[82vw] max-w-[440px] h-[415px] sm:h-[395px] rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-colors will-change-transform ${
                  isCenter
                    ? "chrome-bevel border-white/45 shadow-[0_32px_85px_rgba(0,0,0,0.95)] cursor-default"
                    : "bg-[#090a0f] border-white/20 hover:border-white/40 cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-white/15">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full font-mono-tech text-[10px] font-bold tracking-[0.14em] ${
                        isCenter
                          ? "bg-white text-[#050507]"
                          : "bg-white/10 text-white/80"
                      }`}
                    >
                      {item.index} / 06
                    </span>
                    <span
                      style={{ color: item.accent }}
                      className="font-mono-tech text-[10px] tracking-[0.16em] uppercase"
                    >
                      {item.code}
                    </span>
                  </div>

                  <div
                    style={{
                      borderColor: isCenter ? item.accent : "rgba(255,255,255,0.2)",
                      color: isCenter ? item.accent : "rgba(255,255,255,0.75)",
                    }}
                    className="w-8 h-8 rounded-xl border bg-white/[0.04] flex items-center justify-center shrink-0"
                  >
                    {getIcon(idx)}
                  </div>
                </div>

                <div className="my-auto py-3 space-y-2.5">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-white/50 uppercase block">
                    {item.category}
                  </span>

                  <h3 className="font-brutal font-extrabold text-xl sm:text-2xl uppercase text-white leading-snug">
                    {item.title}
                  </h3>

                  <p
                    style={{ color: item.accent }}
                    className="font-mono-tech text-xs font-semibold"
                  >
                    {item.org}
                  </p>

                  <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed pt-2">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-white/15 space-y-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {item.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/15 font-mono-tech text-[9.5px] text-white/85"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.15em] uppercase">
                    <span className="text-white/50">VERIFIED RECORD</span>
                    <span className="text-white font-bold">{item.badge}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-white/15">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center">
            {DOSSIER_ITEMS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3 py-1.5 rounded-full font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-all ${
                    active
                      ? "bg-white text-[#050507] font-bold shadow-[0_0_20px_rgba(255,255,255,0.35)]"
                      : "bg-white/[0.05] text-white/65 border border-white/15 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {item.index}·{item.shortCode}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous record"
              className="w-9 h-9 rounded-full border border-white/25 hover:bg-white hover:text-[#050507] text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next record"
              className="w-9 h-9 rounded-full border border-white/25 hover:bg-white hover:text-[#050507] text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// 04. CONTACT — SPOTLIGHT BENTO CHANNEL TILES + DISPATCH CONSOLE
function ContactSpotlightSection({
  formData,
  setFormData,
  handleSubmit,
  sent,
  onCopySummary,
  hrCopied,
}) {
  const [copiedKey, setCopiedKey] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(BRIEF_TOPICS[0]);

  const copyText = (e, key, val) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  return (
    <section
      id="contact"
      className="relative z-20 bg-[#07080b] border-t border-white/15 pt-24 pb-20 px-4 sm:px-10 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-2">
              <CipherScrambleText text="(04) DIRECT DISPATCH & CHANNELS" />
            </span>

            <SlitRevealHeading>
              <h2 className="font-brutal font-extrabold text-3xl sm:text-6xl uppercase chrome-text leading-[0.94]">
                INITIATE
              </h2>
            </SlitRevealHeading>
            <SlitRevealHeading delay={0.08}>
              <h2 className="font-brutal font-extrabold text-3xl sm:text-6xl uppercase text-stroke-chrome leading-[0.94]">
                COLLABORATION.
              </h2>
            </SlitRevealHeading>
          </div>

          <button
            type="button"
            onClick={onCopySummary}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/25 hover:border-white bg-white/[0.04] text-white font-mono-tech text-[10px] tracking-[0.15em] uppercase transition-colors"
          >
            {hrCopied ? (
              <>
                <Check size={13} className="text-emerald-400" /> HR SUMMARY COPIED
              </>
            ) : (
              <>
                <Copy size={13} /> COPY RECRUITER BRIEF
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
            {SOCIALS.map((s, idx) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group relative rounded-2xl border border-white/15 hover:border-white/45 bg-[#0b0c11] p-4 flex flex-col justify-between transition-colors ${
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
              </a>
            ))}
          </div>

          <div className="lg:col-span-6 rounded-3xl chrome-bevel border border-white/20 p-6 sm:p-8">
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
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// INTERACTIVE COMMAND PALETTE ([ CMD // K ]) FOR TECH LEAD & HR REVIEWERS
// ============================================================================
function CommandPaletteModal({
  open,
  onClose,
  onSetRoleLens,
  onCopySummary,
  onJumpToSection,
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const commands = [
    {
      id: "copy-hr",
      label: "> copy hr summary",
      desc: "Salin ringkasan profil, gelar S.T., MOS Excel & TOEFL 630 ke clipboard",
      tag: "RECRUITER",
      action: () => {
        onCopySummary();
        onClose();
      },
    },
    {
      id: "lens-web",
      label: "> focus: web & ui/ux",
      desc: "Prioritaskan proyek Front-End, React, Vite & UI/UX Architecture",
      tag: "LENS",
      action: () => {
        onSetRoleLens("web");
        onJumpToSection("work");
        onClose();
      },
    },
    {
      id: "lens-ops",
      label: "> focus: it & ops system",
      desc: "Prioritaskan sistem operasional SPPG Babali, SQL & administrasi data",
      tag: "LENS",
      action: () => {
        onSetRoleLens("ops");
        onJumpToSection("work");
        onClose();
      },
    },
    {
      id: "verify-mos",
      label: "> verify mos excel 2016",
      desc: "Buka kartu sertifikasi resmi Microsoft Office Specialist (Certiport)",
      tag: "PROOF",
      action: () => {
        onJumpToSection("credentials", { credentialIdx: 1 });
        onClose();
      },
    },
    {
      id: "verify-toefl",
      label: "> verify toefl 630",
      desc: "Buka kartu skor ITP TOEFL Prediction 630 / 677",
      tag: "PROOF",
      action: () => {
        onJumpToSection("credentials", { credentialIdx: 2 });
        onClose();
      },
    },
    {
      id: "inspect-stack",
      label: "> inspect tech stack",
      desc: "Lihat daftar lengkap bahasa pemrograman, database & tools",
      tag: "STACK",
      action: () => {
        onJumpToSection("about", { aboutIdx: 1 });
        onClose();
      },
    },
    {
      id: "github-open",
      label: "> open github archive",
      desc: "Buka profil repositori github.com/faqihiqih-sys",
      tag: "EXTERNAL",
      action: () => {
        window.open("https://github.com/faqihiqih-sys", "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "schedule-wa",
      label: "> schedule interview (whatsapp)",
      desc: "Hubungi langsung via WhatsApp dengan templat undangan interview",
      tag: "DIRECT",
      action: () => {
        const msg = encodeURIComponent(
          "Halo Faqih, kami telah meninjau portofolio Anda dan ingin mengundang untuk sesi diskusi/interview."
        );
        window.open(`https://wa.me/6285930411943?text=${msg}`, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = commands.filter(
    (c) =>
      c.label.toLowerCase().includes(query.toLowerCase()) ||
      c.desc.toLowerCase().includes(query.toLowerCase()) ||
      c.tag.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] bg-black/80 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
        >
          <motion.div
            initial={{ y: -14, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl chrome-bevel border border-white/30 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/15 bg-[#07080b]">
              <Search size={16} className="text-white/55 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik perintah (misal: excel, toefl, stack, interview)..."
                className="w-full bg-transparent font-mono-tech text-xs text-white placeholder:text-white/35 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="px-2 py-1 rounded bg-white/10 font-mono-tech text-[10px] text-white/75 hover:bg-white hover:text-[#050507] transition-colors"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2.5 space-y-1">
              {filtered.length > 0 ? (
                filtered.map((cmd) => (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={cmd.action}
                    className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-white/[0.08] border border-transparent hover:border-white/15 transition-colors flex items-center justify-between gap-3 group"
                  >
                    <div>
                      <p className="font-mono-tech text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                        {cmd.label}
                      </p>
                      <p className="text-[11px] text-white/60 mt-0.5">{cmd.desc}</p>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 rounded bg-white/[0.06] border border-white/15 font-mono-tech text-[9px] text-white/70">
                      {cmd.tag}
                    </span>
                  </button>
                ))
              ) : (
                <div className="py-8 text-center font-mono-tech text-xs text-white/45">
                  PERINTAH TIDAK DITEMUKAN
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// 05. FOOTER — KINETIC HORIZON MONOLITH + REAL-TIME JAKARTA CLOCK + TOP THRUSTER
function KineticMonolithFooter() {
  const footerRef = useRef(null);
  const [jakartaTime, setJakartaTime] = useState("");
  const pointerX = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const wordmarkSkew = useTransform(scrollYProgress, [0, 1], [-8, 0]);
  const backLayerX = useTransform(smoothPointerX, [-1, 1], [-26, 26]);
  const frontLayerX = useTransform(smoothPointerX, [-1, 1], [16, -16]);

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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-white/15">
          <div className="flex items-center gap-3.5">
            <InstantLogoAsset className="w-11 h-11" />
            <div>
              <p className="font-brutal font-bold text-sm uppercase text-white">
                FAQIH. // PORTFOLIO
              </p>
              <p className="font-mono-tech text-[10px] tracking-[0.16em] text-white/55 uppercase">
                FULL-STACK DEVELOPER &amp; UI/UX ARCHITECT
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

        <motion.div
          style={{ skewX: wordmarkSkew }}
          className="relative py-8 sm:py-12 flex items-center justify-center overflow-hidden"
        >
          <motion.span
            style={{ x: backLayerX }}
            aria-hidden="true"
            className="pointer-events-none absolute font-brutal font-extrabold text-[clamp(4.8rem,23vw,14.5rem)] leading-[0.82] uppercase text-stroke-chrome opacity-45"
          >
            FAQIH.
          </motion.span>

          <motion.div
            style={{ x: frontLayerX }}
            className="relative z-10 font-sharp-metal text-[clamp(5.2rem,24vw,15rem)] leading-[0.82] chrome-text"
          >
            Faqih.
          </motion.div>
        </motion.div>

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

  // Recruiter & Reviewer Enhancement States
  const [roleLens, setRoleLens] = useState("all");
  const [hrCopied, setHrCopied] = useState(false);
  const [xrayProject, setXrayProject] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [aboutActiveIdx, setAboutActiveIdx] = useState(0);
  const [credentialActiveIdx, setCredentialActiveIdx] = useState(0);

  const heroRef = useRef(null);
  const deckRef = useRef(null);

  const sortedProjects = useMemo(() => {
    if (roleLens === "web") {
      return [...PROJECTS].sort((a, b) => a.webRank - b.webRank);
    }
    if (roleLens === "ops") {
      return [...PROJECTS].sort((a, b) => a.opsRank - b.opsRank);
    }
    return PROJECTS;
  }, [roleLens]);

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

    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setXrayProject(null);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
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

  const handleCopySummary = () => {
    navigator.clipboard?.writeText(HR_SUMMARY_TEXT);
    setHrCopied(true);
    setTimeout(() => setHrCopied(false), 2200);
  };

  const handleJumpToSection = (sectionId, opts = {}) => {
    if (typeof opts.aboutIdx === "number") setAboutActiveIdx(opts.aboutIdx);
    if (typeof opts.credentialIdx === "number") setCredentialActiveIdx(opts.credentialIdx);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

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

      {/* Floating Pill Navbar with Command Palette Trigger */}
      <header className="fixed top-4 inset-x-0 z-50 px-3 flex justify-center pointer-events-none">
        <nav
          className={`pointer-events-auto flex items-center gap-3 sm:gap-5 px-3.5 sm:px-5 py-2 rounded-full backdrop-blur-md border font-mono-tech text-[10px] sm:text-[11px] tracking-[0.15em] uppercase transition-all duration-300 ${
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
          <a href="#contact" className="hidden sm:inline text-white/65 hover:text-white transition-colors">
            CONTACT
          </a>

          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            title="Buka Command Palette (Ctrl+K)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white hover:text-[#050507] text-white font-bold text-[9.5px] tracking-[0.14em] transition-colors"
          >
            <Terminal size={11} /> CMD // K
          </button>
        </nav>
      </header>

      {/* 00. Dual-Plane Hero + Role-Lens Switcher + Recruiter Kit */}
      <HeroArchitecturalSection
        heroRef={heroRef}
        loaded={loaded}
        scrollPct={scrollPct}
        roleLens={roleLens}
        setRoleLens={setRoleLens}
        onCopySummary={handleCopySummary}
        hrCopied={hrCopied}
      />

      {/* 01. Live Websites 3D Deck + Engineering X-Ray */}
      <section ref={deckRef} id="work" className="relative w-full h-[430svh] bg-[#050507]">
        <div className="sticky top-0 w-full h-[100svh] overflow-hidden obsidian-mesh flex flex-col justify-between py-20">
          <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex items-end justify-between gap-2">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
                <CipherScrambleText
                  text={`(01) DEPLOYED WEB ARCHIVE • ${roleLens.toUpperCase()}`}
                />
              </span>
              <SlitRevealHeading>
                <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase chrome-text">
                  LIVE WEBSITES
                </h2>
              </SlitRevealHeading>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 font-mono-tech text-[9.5px] sm:text-[10px] text-white/80 uppercase shrink-0">
              05 LIVE URLS
            </span>
          </div>

          <div className="relative flex-1 w-full max-w-5xl mx-auto my-2">
            {sortedProjects.map((project, idx) => (
              <DeckCard
                key={`${roleLens}-${project.id}`}
                project={project}
                index={idx}
                total={sortedProjects.length}
                progress={smoothDeck}
                onOpenXray={setXrayProject}
              />
            ))}
          </div>

          <div className="text-center font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
            SCROLL TO CYCLE • FLIP CARD FOR CASE BRIEF
          </div>
        </div>
      </section>

      {/* 02. About — Expanding Horizontal Cards + Kinetic Watermark */}
      <ExpandingAboutSection
        activeIdx={aboutActiveIdx}
        setActiveIdx={setAboutActiveIdx}
      />

      {/* 03. Credentials & Experience — 3D Orbital Fanned Arc Stage */}
      <OrbitalFanDossierSection
        activeIdx={credentialActiveIdx}
        setActiveIdx={setCredentialActiveIdx}
      />

      {/* 04. Contact — Spotlight Channel Bento + Dispatch Console */}
      <ContactSpotlightSection
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        sent={sent}
        onCopySummary={handleCopySummary}
        hrCopied={hrCopied}
      />

      {/* 05. Footer — Kinetic Horizon Monolith */}
      <KineticMonolithFooter />

      {/* Engineering X-Ray Case Study Modal */}
      <EngineeringXrayModal
        project={xrayProject}
        onClose={() => setXrayProject(null)}
      />

      {/* Interactive Command Palette Modal */}
      <CommandPaletteModal
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSetRoleLens={setRoleLens}
        onCopySummary={handleCopySummary}
        onJumpToSection={handleJumpToSection}
      />
    </div>
  );
}
