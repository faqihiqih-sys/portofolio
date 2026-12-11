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
const PROFILE_PHOTO_SRC = `${BASE_PATH}assets/img/me.jpg`;
const CV_PDF_SRC = `${BASE_PATH}assets/doc/CV-Achmad-Faqihuddin.pdf`;

const HR_SUMMARY_TEXT = [
  "Achmad Faqihuddin, S.T. — Sarjana Teknik Informatika (UHAMKA, 2025)",
  "Role: Full-Stack Web Developer, UI/UX Designer & Operational Admin",
  "Tech & Tools: HTML5, CSS3, JavaScript, React, Vite, Node.js, PHP, Java, MySQL, Adobe Photoshop, VS Code, MS Office (MOS Certified)",
  "Credentials: Microsoft Office Specialist (MOS) Excel 2016 & ITP TOEFL Score 630/677",
  "Live Portfolio: 7 Deployed Production Web Apps",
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
      "Fokus pada pengembangan web interaktif modern menggunakan React, Vite, HTML5/CSS3, JavaScript, dan arsitektur UI/UX responsif.",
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
    webRank: 6,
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
    webRank: 4,
    opsRank: 4,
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
    webRank: 7,
    opsRank: 3,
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
    webRank: 3,
    opsRank: 5,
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
    opsRank: 7,
    xray: {
      problem:
        "Produk parfum premium memerlukan pengalaman penceritaan visual berbasis scroll yang terasa imersif namun tetap stabil di layar ponsel.",
      architecture:
        "Mengimplementasikan koreografi transisi berbasis progres scroll, lapisan kedalaman visual gelap, dan kontrol viewport yang terkalibrasi untuk perangkat sentuh.",
      impact:
        "Menciptakan presentasi produk interaktif berkarakter kuat yang menunjukkan penguasaan animasi front-end modern.",
    },
  },
  {
    id: "06",
    code: "ARC // 06",
    title: "KIVARA ATELIER",
    category: "LUXURY FURNITURE & EDITORIAL COMMERCE",
    year: "2026",
    domain: "kivara-ten.vercel.app",
    url: "https://kivara-ten.vercel.app/",
    stack: ["React", "Vite", "Tailwind CSS", "Checkout & WA Flow"],
    summary:
      "Etalase digital furnitur mewah dan desain interior editorial dengan tipografi manifesto gelap, transisi kartu bertingkat, serta alur checkout terintegrasi WhatsApp.",
    accent: "#e5c158",
    webRank: 2,
    opsRank: 6,
    xray: {
      problem:
        "Katalog furnitur bergaya atelier membutuhkan presentasi visual gelap yang berkarakter namun tetap memudahkan pelanggan memilih item hingga menyelesaikan pesanan secara langsung.",
      architecture:
        "Dibangun menggunakan React, Vite, dan Tailwind CSS dengan tata letak editorial gelap, transisi kartu bertingkat, serta alur keranjang dan checkout (#/checkout) yang terhubung ke WhatsApp.",
      impact:
        "Menyajikan pengalaman eksplorasi koleksi yang kuratorial dan mempercepat proses pemesanan langsung ke admin penjualan.",
    },
  },
  {
    id: "07",
    code: "MGT // 07",
    title: "FLOW MANAGEMENT",
    category: "OPERATIONAL CONTROL & DASHBOARD",
    year: "2026",
    domain: "fqh-management.vercel.app",
    url: "https://fqh-management.vercel.app/",
    image: "assets/img/fqh-management.png",
    stack: ["React", "Vite", "Control System", "Vercel"],
    summary:
      "Sistem kontrol manajemen dan pemantauan operasional berbasis web dengan antarmuka dashboard terstruktur, pelacakan aktivitas, dan manajemen alur kerja terpusat.",
    accent: "#34d399",
    webRank: 5,
    opsRank: 2,
    xray: {
      problem:
        "Pengelolaan kontrol operasional, monitoring tugas, dan dokumentasi alur kerja membutuhkan antarmuka web terpusat yang cepat diakses dan mudah dipantau.",
      architecture:
        "Mengembangkan aplikasi front-end modern berbasis Vite dengan struktur modul kontrol manajemen, ringkasan metrik operasional, dan tata letak responsif di Vercel.",
      impact:
        "Mempermudah pengawasan status operasional harian serta menjaga konsistensi kontrol data dalam satu dashboard terpadu.",
    },
  },
];

// ============================================================================
// GLOBAL SNAPSHOT PRELOADER & IN-MEMORY CACHE (INSTANT DISPLAY ACROSS VIEWS)
// ============================================================================
const SNAPSHOT_CACHE = new Map();
const SNAPSHOT_LISTENERS = new Map();

function getProjectCandidateSources(project) {
  const candidates = [];
  if (project.image) {
    const normalized =
      project.image.startsWith("http") || project.image.startsWith(BASE_PATH)
        ? project.image
        : `${BASE_PATH}${project.image.replace(/^\/+/, "")}`;
    const base = normalized.replace(/\.(png|jpe?g|webp)$/i, "");
    candidates.push(
      { src: `${base}.png`, isCustom: true },
      { src: `${base}.jpg`, isCustom: true },
      { src: `${base}.webp`, isCustom: true }
    );
  }
  candidates.push(
    {
      src: `https://s0.wp.com/mshots/v1/${encodeURIComponent(project.url)}?w=1200&h=900`,
      isCustom: false,
    },
    {
      src: `https://image.thum.io/get/width/1000/crop/750/${project.url}`,
      isCustom: false,
    }
  );
  return candidates;
}

function notifySnapshotListeners(projectId, state) {
  SNAPSHOT_CACHE.set(projectId, state);
  const subs = SNAPSHOT_LISTENERS.get(projectId);
  if (subs) subs.forEach((cb) => cb(state));
}

function resolveProjectSnapshot(project) {
  const existing = SNAPSHOT_CACHE.get(project.id);
  if (existing && (existing.status === "loaded" || existing.status === "loading")) {
    return;
  }

  const candidates = getProjectCandidateSources(project);
  let idx = 0;

  notifySnapshotListeners(project.id, {
    status: "loading",
    src: candidates[0].src,
    isCustom: candidates[0].isCustom,
  });

  const tryNext = () => {
    if (idx >= candidates.length) {
      notifySnapshotListeners(project.id, {
        status: "failed",
        src: null,
        isCustom: false,
      });
      return;
    }

    const current = candidates[idx];
    const probe = new Image();
    probe.decoding = "async";
    let settled = false;

    const timeoutId = !current.isCustom
      ? setTimeout(() => {
          if (settled) return;
          settled = true;
          probe.onload = null;
          probe.onerror = null;
          idx += 1;
          tryNext();
        }, 3000)
      : null;

    probe.onload = () => {
      if (settled) return;
      settled = true;
      if (timeoutId) clearTimeout(timeoutId);
      notifySnapshotListeners(project.id, {
        status: "loaded",
        src: current.src,
        isCustom: current.isCustom,
      });
    };

    probe.onerror = () => {
      if (settled) return;
      settled = true;
      if (timeoutId) clearTimeout(timeoutId);
      idx += 1;
      tryNext();
    };

    probe.src = current.src;
  };

  tryNext();
}

const ABOUT_CLI_CARDS = [
  {
    counter: "01 / 04",
    artwork: "whoami",
    title: "Who Am I",
    subtitle: "Informatics Graduate • Jakarta",
    accent: "#e2e8f0",
    summary:
      "Sarjana Teknik Informatika (UHAMKA, 2025) berbasis di Jakarta. Fokus membangun aplikasi web full-stack, desain visual, dan sistem administrasi operasional.",
    lines: [
      "NAME     : Achmad Faqihuddin, S.T. (Faqih)",
      "DEGREE   : Sarjana Teknik Informatika — UHAMKA (2025)",
      "BASED IN : Jakarta, Indonesia",
      "ROLE     : Full-Stack Web Developer, Graphic Designer & Operational Admin",
    ],
  },
  {
    counter: "02 / 04",
    artwork: "skills",
    title: "Skills",
    subtitle: "Web, Design & Office Stack",
    accent: "#38bdf8",
    summary:
      "Pengembangan web end-to-end, pemrograman backend, desain grafis, serta otomatisasi pengolahan data.",
    lines: [
      "[WEB & BACKEND]  HTML5, CSS3, JavaScript, React, Vite, Node.js, PHP, Java, MySQL",
      "[VISUAL & TOOLS] Adobe Photoshop, Canva, VS Code, Git, GitHub, Vercel, Netlify",
      "[MS OFFICE]      Microsoft Excel (MOS Certified), Word, PowerPoint",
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
    badge: "FULL-STACK & SYSTEMS",
    accent: "#e2e8f0",
    metrics: ["GRADUATED 2025", "INFORMATICS ENGINEERING", "SYSTEM ARCHITECTURE"],
    desc: "Fokus pada pengembangan aplikasi web full-stack, perancangan sistem informasi, manajemen basis data SQL/MySQL, dan rekayasa antarmuka pengguna.",
    docUrl: null,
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
    docUrl: `${BASE_PATH}assets/doc/Sertifikat-MOS-Excel-2016.pdf`,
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
    docUrl: `${BASE_PATH}assets/doc/Sertifikat-ITP-TOEFL-630.pdf`,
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
    docUrl: null,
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
    docUrl: `${BASE_PATH}assets/doc/Paklaring-Tata-Usaha.pdf`,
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
    docUrl: `${BASE_PATH}assets/doc/Sertifikat-Magang-BPTI-UHAMKA.pdf`,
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
// SEAMLESS DECORATIVE TECH HUB NODES
// ============================================================================
const HUB_NODES = [
  { id: "html", x: 115, y: 52, side: "left" },
  { id: "css", x: 260, y: 118, side: "left" },
  { id: "vscode", x: 92, y: 190, side: "left" },
  { id: "react", x: 260, y: 262, side: "left" },
  { id: "vite", x: 115, y: 328, side: "left" },

  { id: "node", x: 885, y: 52, side: "right" },
  { id: "php", x: 740, y: 118, side: "right" },
  { id: "java", x: 908, y: 190, side: "right" },
  { id: "photoshop", x: 740, y: 262, side: "right" },
  { id: "msoffice", x: 885, y: 328, side: "right" },
];

function HubNodeGlyph({ id, active = false }) {
  const color = active ? "#ffffff" : "rgba(244, 244, 246, 0.9)";
  switch (id) {
    case "html":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <path
            d="M4.2 3.2H19.8L18.3 18.5L12 20.6L5.7 18.5L4.2 3.2Z"
            stroke={color}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 7.4H8.6L9.1 11.4H14.9L14.4 15.6L12 16.4L9.6 15.6L9.4 13.7"
            stroke={color}
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <path
            d="M4.2 3.2H19.8L18.3 18.5L12 20.6L5.7 18.5L4.2 3.2Z"
            stroke={color}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 7.4H15.5L12.1 11.2H15.1L14.6 15.6L12 16.4L9.4 15.6L9.2 13.8"
            stroke={color}
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <path
            d="M17 3.3L20.8 5.2V18.8L17 20.7L8.6 13.2L4.7 16.2L3 14.8L6.5 12L3 9.2L4.7 7.8L8.6 10.8L17 3.3Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M17 7.3L11.4 12L17 16.7V7.3Z"
            stroke={color}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "msoffice":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <rect x="3.5" y="3.5" width="7.4" height="7.4" rx="1.4" stroke={color} strokeWidth="1.55" />
          <rect x="13.1" y="3.5" width="7.4" height="7.4" rx="1.4" stroke={color} strokeWidth="1.55" />
          <rect x="3.5" y="13.1" width="7.4" height="7.4" rx="1.4" stroke={color} strokeWidth="1.55" />
          <rect x="13.1" y="13.1" width="7.4" height="7.4" rx="1.4" stroke={color} strokeWidth="1.55" />
        </svg>
      );
    case "node":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <polygon
            points="12,2.4 20.4,7.2 20.4,16.8 12,21.6 3.6,16.8 3.6,7.2"
            stroke={color}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <text
            x="12"
            y="14.8"
            textAnchor="middle"
            fill={color}
            fontSize="7.8"
            fontWeight="bold"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <circle cx="12" cy="12" r="2.2" fill={color} />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke={color} strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(60 12 12)"
            stroke={color}
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4"
            transform="rotate(120 12 12)"
            stroke={color}
            strokeWidth="1.5"
          />
        </svg>
      );
    case "vite":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <path
            d="M3.8 5.2L12 20.4L20.2 5.2L12 8L3.8 5.2Z"
            stroke={color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M13.4 3.5L10 11.2H13L11.3 16.8L15.6 9.6H12.6L13.4 3.5Z"
            fill={color}
          />
        </svg>
      );
    case "photoshop":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="4.2" stroke={color} strokeWidth="1.55" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fill={color}
            fontSize="9.8"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            Ps
          </text>
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <path
            d="M6 10.6H16V14.5C16 16.9 14.1 18.8 11.7 18.8H10.3C7.9 18.8 6 16.9 6 14.5V10.6Z"
            stroke={color}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M16 11.7H17.9C19 11.7 20 12.6 20 13.8C20 15 19 15.9 17.9 15.9H16"
            stroke={color}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M4.5 20.8H17.5" stroke={color} strokeWidth="1.55" strokeLinecap="round" />
          <path
            d="M9.3 8.2C9.3 6.9 10.6 6.6 10.6 5.2M12.7 8.2C12.7 6.9 14 6.6 14 5.2"
            stroke={color}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      );
    case "php":
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-9 sm:h-9" fill="none">
          <ellipse cx="12" cy="12" rx="10.2" ry="6.1" stroke={color} strokeWidth="1.55" />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fill={color}
            fontSize="7.8"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            php
          </text>
        </svg>
      );
  }
}

// ============================================================================
// CUSTOM CIRCULAR DIFFERENCE LENS CURSOR (NATIVE ARROW HIDDEN + ZERO DELAY)
// ============================================================================
function FramerLensCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState("default");

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const updatePosition = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest('[data-cursor="lens"]')) {
        setCursorMode("lens");
      } else if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, [data-cursor="clickable"], .cursor-pointer'
        )
      ) {
        setCursorMode("clickable");
      } else {
        setCursorMode("default");
      }
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", updatePosition, { passive: true });
    window.addEventListener("mousemove", updatePosition, { passive: true });
    document.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleMouseLeave);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", updatePosition);
      window.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  const diameter =
    cursorMode === "clickable" ? 68 : cursorMode === "lens" ? 58 : 26;

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          html.custom-cursor-active,
          html.custom-cursor-active * {
            cursor: none !important;
          }
        }
      `}</style>

      <motion.div
        aria-hidden="true"
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
          mixBlendMode: "difference",
        }}
        animate={{
          width: diameter,
          height: diameter,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          width: { duration: 0.14, ease: "easeOut" },
          height: { duration: 0.14, ease: "easeOut" },
          opacity: { duration: 0.12 },
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full bg-white will-change-transform"
      />

      <motion.div
        aria-hidden="true"
        style={{
          x: rawX,
          y: rawY,
          translateX: "-50%",
          translateY: "-50%",
          mixBlendMode: "screen",
          backgroundColor: "rgba(255, 218, 122, 0.52)",
        }}
        animate={{
          width: diameter,
          height: diameter,
          opacity: visible && cursorMode === "lens" ? 1 : 0,
        }}
        transition={{
          width: { duration: 0.14, ease: "easeOut" },
          height: { duration: 0.14, ease: "easeOut" },
          opacity: { duration: 0.12 },
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full will-change-transform"
      />
    </>
  );
}

// ============================================================================
// CUSTOM TEXT ANIMATION PRIMITIVES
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
          if (char === " " || char === "•" || char === "—" || char === "/" || char === ",") return char;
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

  return <span className="font-sharp-metal text-4xl sm:text-5xl text-white select-none">F</span>;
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
// 00B. HERO — ARCHITECTURAL MULTI-PLANE SCROLL PARALLAX + ROLE-LENS SWITCHER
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

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 185,
    damping: 30,
    mass: 0.25,
  });

  const gridDriftY = useTransform(smoothScroll, [0, 1], [0, 75]);
  const gridOpacity = useTransform(smoothScroll, [0, 1], [0.14, 0.03]);
  const topBarY = useTransform(smoothScroll, [0, 0.6], [0, -18]);
  const topBarOpacity = useTransform(smoothScroll, [0, 0.55], [1, 0.25]);
  const badgeScrollY = useTransform(smoothScroll, [0, 1], [0, -24]);
  const titleScrollX = useTransform(smoothScroll, [0, 1], [0, -34]);
  const titleScrollY = useTransform(smoothScroll, [0, 1], [0, -44]);
  const subtitleScrollX = useTransform(smoothScroll, [0, 1], [0, 42]);
  const subtitleScrollY = useTransform(smoothScroll, [0, 1], [0, -28]);
  const scrollSkewX = useTransform(smoothScroll, [0, 1], [0, -6]);
  const scrollTracking = useTransform(smoothScroll, [0, 1], ["-0.01em", "0.08em"]);
  const ghostScrollX = useTransform(smoothScroll, [0, 1], ["0%", "20%"]);
  const ghostScrollY = useTransform(smoothScroll, [0, 1], [0, -18]);
  const dividerFill = useTransform(smoothScroll, [0, 0.65], ["30%", "100%"]);
  const lowerControlsY = useTransform(smoothScroll, [0, 1], [0, -16]);
  const lowerControlsOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.35]);
  const bottomBarOpacity = useTransform(smoothScroll, [0, 0.45], [1, 0.15]);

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
      <motion.div
        className="pointer-events-none absolute inset-0 will-change-transform"
        style={{
          y: gridDriftY,
          opacity: gridOpacity,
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

      <motion.div
        style={{ y: topBarY, opacity: topBarOpacity }}
        className="relative z-10 max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-white/65 uppercase will-change-transform"
      >
        <span className="truncate">
          <CipherScrambleText
            text="WELCOME, MY CLIENT // JKT"
            trigger={loaded}
            duration={640}
          />
        </span>
        <span className="inline-flex items-center gap-2 text-white/95 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <CipherScrambleText
            text="OPEN SERVICE • BUILD YOUR VISION"
            trigger={loaded}
            duration={540}
          />
        </span>
      </motion.div>

      <div className="relative z-10 max-w-6xl w-full mx-auto my-auto py-4 flex flex-col justify-center">
        <motion.div
          style={{ y: badgeScrollY }}
          className="flex flex-wrap items-center gap-2 mb-4 sm:mb-6 will-change-transform"
        >
          <span
            data-cursor="lens"
            className="px-3.5 py-1 rounded-full bg-white text-[#050507] font-mono-tech text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase"
          >
            <CipherScrambleText
              text={activeLens.badge}
              trigger={loaded}
              duration={520}
            />
          </span>
          <span
            data-cursor="lens"
            className="px-3.5 py-1 rounded-full border border-white/25 text-white/85 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] uppercase"
          >
            MOS EXCEL • TOEFL 630
          </span>
        </motion.div>

        <div data-cursor="lens" className="relative space-y-1 sm:space-y-2">
          <motion.div
            style={{ x: bgGhostX, y: bgGhostY }}
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 sm:-top-5 left-2 sm:left-4 opacity-30 will-change-transform"
          >
            <motion.span
              style={{ x: ghostScrollX, y: ghostScrollY }}
              className="block font-brutal font-extrabold text-[clamp(3.9rem,16vw,11.5rem)] leading-[0.84] uppercase text-stroke-chrome"
            >
              FAQIH.
            </motion.span>
          </motion.div>

          <motion.div
            style={{ x: titleScrollX, y: titleScrollY }}
            className="overflow-hidden py-1 will-change-transform"
          >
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
          </motion.div>

          <motion.div
            style={{ x: subtitleScrollX, y: subtitleScrollY }}
            className="overflow-hidden py-1 will-change-transform"
          >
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
          </motion.div>
        </div>

        <div className="my-5 sm:my-7 w-full h-[1px] bg-white/12 overflow-hidden">
          <motion.div
            style={{ width: dividerFill }}
            className="h-full bg-white/80 will-change-transform"
          />
        </div>

        <motion.div
          style={{ y: lowerControlsY, opacity: lowerControlsOpacity }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 will-change-transform"
        >
          <div className="space-y-3.5 max-w-xl">
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {activeLens.statement}
            </p>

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

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#050507] font-mono-tech text-[10.5px] font-bold tracking-[0.15em] uppercase hover:bg-slate-200 transition-colors"
            >
              {String(PROJECTS.length).padStart(2, "0")} WORKS <ArrowUpRight size={14} />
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
        </motion.div>
      </div>

      <motion.div
        style={{ opacity: bottomBarOpacity }}
        className="relative z-10 max-w-6xl w-full mx-auto pt-4 border-t border-white/15 flex items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase"
      >
        <span className="tabular-nums">
          AXIS // {String(coords.x).padStart(3, "0")}·{String(coords.y).padStart(3, "0")} •{" "}
          {String(scrollPct).padStart(3, "0")}%
        </span>
        <span className="text-white/80">SCROLL TO EXPLORE ↓</span>
      </motion.div>
    </section>
  );
}

// WEBSITE LIVE SNAPSHOT FOR SECTION (01) WORK
function WebsiteScreenshot({ project }) {
  const [shotState, setShotState] = useState(
    () =>
      SNAPSHOT_CACHE.get(project.id) || {
        status: "loading",
        src: null,
        isCustom: Boolean(project.image),
      }
  );

  useEffect(() => {
    const subs = SNAPSHOT_LISTENERS.get(project.id) || new Set();
    const listener = (nextState) => setShotState(nextState);
    subs.add(listener);
    SNAPSHOT_LISTENERS.set(project.id, subs);

    const cached = SNAPSHOT_CACHE.get(project.id);
    if (cached) {
      setShotState(cached);
    } else {
      resolveProjectSnapshot(project);
    }

    return () => {
      subs.delete(listener);
    };
  }, [project]);

  const isLoaded = shotState.status === "loaded" && Boolean(shotState.src);
  const isFailed = shotState.status === "failed";

  return (
    <div className="relative w-full h-full bg-[#0a0b0e] overflow-hidden select-none">
      {!isLoaded && !isFailed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0c0d11] animate-pulse">
          <Globe size={24} style={{ color: project.accent }} className="mb-2 opacity-80" />
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
            LOADING LIVE SNAPSHOT...
          </span>
        </div>
      )}

      {!isFailed && shotState.src ? (
        shotState.isCustom ? (
          <>
            <img
              src={shotState.src}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45"
            />
            <img
              src={shotState.src}
              alt={`Preview ${project.title}`}
              draggable={false}
              className="relative z-10 w-full h-full object-contain object-center transition-opacity duration-500 opacity-100"
            />
          </>
        ) : (
          <img
            src={shotState.src}
            alt={`Preview ${project.title}`}
            draggable={false}
            className="w-full h-full object-cover object-top transition-opacity duration-500 opacity-100"
          />
        )
      ) : isFailed ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0c0d11]">
          <Globe size={28} style={{ color: project.accent }} className="mb-3" />
          <p className="font-brutal font-bold text-xl text-white uppercase">{project.title}</p>
          <p className="font-mono-tech text-xs text-white/50 mt-1">{project.domain}</p>
        </div>
      ) : null}

      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-black/45" />
    </div>
  );
}

// 01. WORK — 3D SCROLL DECK (SUPPORTS N CARDS DYNAMICALLY)
function DeckCard({ project, index, total, progress, onOpenXray }) {
  const [flipped, setFlipped] = useState(false);
  const [isInteractable, setIsInteractable] = useState(index === 0);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const step = 1 / Math.max(1, total);
  const w = useMemo(() => {
    if (index === 0) {
      return {
        enterStart: 0.0,
        enterEnd: 0.0,
        exitStart: Number((step * 0.3).toFixed(4)),
        exitEnd: Number((step * 1.18).toFixed(4)),
      };
    }
    const enterStart = Number(Math.max(0.01, index * step - step * 0.58).toFixed(4));
    const enterEnd = Number(Math.max(enterStart + 0.02, index * step + step * 0.22).toFixed(4));
    if (index === total - 1) {
      const exitStart = Number(Math.max(enterEnd + 0.02, 1 - step * 0.45).toFixed(4));
      return {
        enterStart,
        enterEnd,
        exitStart,
        exitEnd: 1.0,
      };
    }
    const exitStart = Number(
      Math.max(enterEnd + 0.02, (index + 1) * step - step * 0.52).toFixed(4)
    );
    const exitEnd = Number(
      Math.min(0.99, Math.max(exitStart + 0.02, (index + 1) * step + step * 0.18)).toFixed(4)
    );
    return { enterStart, enterEnd, exitStart, exitEnd };
  }, [index, total, step]);

  useEffect(() => {
    const unsubscribe = progress.on("change", (latest) => {
      let activeIdx = 0;
      for (let i = 0; i < total; i++) {
        const cutoff = i === total - 1 ? 1.01 : (i + 1) * step - step * 0.15;
        if (latest < cutoff) {
          activeIdx = i;
          break;
        }
      }
      setIsInteractable(activeIdx === index);
    });
    return () => unsubscribe();
  }, [progress, index, total, step]);

  const y = useTransform(
    progress,
    index === 0
      ? [0, w.exitStart, w.exitEnd, 1]
      : [0, w.enterStart, w.enterEnd, w.exitStart, w.exitEnd, 1],
    index === 0
      ? [0, 0, -430, -560]
      : [290, 290, index * 3, index * 3, -430, -560]
  );

  const scale = useTransform(
    progress,
    index === 0
      ? [0, w.exitStart, w.exitEnd, 1]
      : [0, w.enterStart, w.enterEnd, w.exitStart, w.exitEnd, 1],
    index === 0
      ? [1, 1, 0.88, 0.86]
      : [0.9, 0.9, 1 - index * 0.006, 1 - index * 0.006, 0.88, 0.86]
  );

  const rotateZ = useTransform(
    progress,
    index === 0
      ? [0, w.exitStart, w.exitEnd, 1]
      : [0, w.enterStart, w.enterEnd, w.exitStart, w.exitEnd, 1],
    index === 0
      ? [0, 0, -8, -8]
      : [
          index % 2 === 0 ? 4 : -4,
          index % 2 === 0 ? 4 : -4,
          0,
          0,
          index % 2 === 0 ? -8 : 8,
          index % 2 === 0 ? -8 : 8,
        ]
  );

  const rotateX = useTransform(
    progress,
    index === 0
      ? [0, w.exitStart, w.exitEnd, 1]
      : [0, w.enterStart, w.enterEnd, w.exitStart, w.exitEnd, 1],
    index === 0
      ? [0, 0, -14, -14]
      : [12, 12, 0, 0, -14, -14]
  );

  const opacity = useTransform(
    progress,
    index === 0
      ? [0, w.exitStart, w.exitEnd - 0.015, w.exitEnd, 1]
      : [0, w.enterStart - 0.015, w.enterEnd, w.exitStart, w.exitEnd - 0.015, w.exitEnd, 1],
    index === 0
      ? [1, 1, 1, 0, 0]
      : [0, 0, 1, 1, 1, 0, 0]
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
        className="relative w-full max-w-[540px] h-[405px] sm:h-[445px] cursor-pointer select-none"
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

          <div className="absolute top-4 inset-x-4 z-30 flex items-center justify-between gap-2">
            <span className="px-3 py-1 rounded-full bg-white text-[#050507] font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase">
              {project.code}
            </span>
            <span className="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] text-white/85 truncate max-w-[200px]">
              {project.domain}
            </span>
          </div>

          <div className="absolute bottom-0 inset-x-0 z-30 p-5 sm:p-6 flex flex-col justify-end">
            <span
              style={{ color: project.accent }}
              className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase mb-1"
            >
              {project.category}
            </span>
            <h3 className="font-brutal font-extrabold text-2xl sm:text-4xl uppercase text-white leading-[0.96] mb-3.5">
              {project.title}
            </h3>

            <div className="pt-3 border-t border-white/20 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.14em] uppercase">
              <span className="inline-flex items-center gap-1.5 text-white font-bold">
                <RotateCw size={13} style={{ color: project.accent }} /> TAP / SWIPE TO FLIP
              </span>
              <span className="text-white/60">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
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
          className="absolute inset-0 rounded-3xl border border-white/25 chrome-bevel p-5 sm:p-7 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
            <span style={{ color: project.accent }}>PROJECT SPECIFICATION</span>
            <span className="px-2.5 py-0.5 rounded bg-white/10 text-white/80">
              {project.year}
            </span>
          </div>

          <div className="my-auto py-2">
            <h4 className="font-brutal font-extrabold text-xl sm:text-3xl text-white uppercase leading-tight mb-2.5">
              {project.title}
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-4">
              {project.summary}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-5">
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#050507] font-mono-tech text-[11px] font-bold tracking-[0.14em] uppercase hover:bg-slate-200 transition-colors"
              >
                VISIT LIVE <ArrowUpRight size={14} />
              </a>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenXray(project);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/30 hover:border-white bg-white/[0.05] text-white font-mono-tech text-[11px] font-bold tracking-[0.14em] uppercase transition-colors"
              >
                <FileText size={13} style={{ color: project.accent }} /> CASE BRIEF +
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-white/15 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-white/60 uppercase">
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

// ENGINEERING X-RAY CASE BRIEF MODAL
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
    <div className="relative h-24 sm:h-28 w-full bg-[#06070a] overflow-hidden border-y border-white/10 flex items-center justify-center select-none shrink-0">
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
            UI // REACT • VITE
          </text>
          <text x="148" y="108" fill={accent} fontSize="8" fontFamily="monospace">
            DB // PHP • JAVA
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

// ============================================================================
// 02. ABOUT — 4-CARD HORIZONTAL ROW + PAIRED BIDIRECTIONAL SCROLL
// ============================================================================
function ExpandingAboutSection({ activeIdx, setActiveIdx }) {
  const sectionRef = useRef(null);
  const cardsRowRef = useRef(null);
  const cardRefs = useRef([]);
  const [modalCard, setModalCard] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "end 15%"],
  });
  const s = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 30,
    mass: 0.25,
  });

  const watermarkX = useTransform(s, [0, 1], ["12%", "-16%"]);
  const headerY = useTransform(s, [0.02, 0.32], [44, 0]);
  const headerOpacity = useTransform(s, [0.02, 0.28], [0, 1]);

  const card0Y = useTransform(s, [0.04, 0.34], [32, 0]);
  const card0Scale = useTransform(s, [0.04, 0.34], [0.93, 1]);
  const card0Opacity = useTransform(s, [0.04, 0.28], [0, 1]);

  const card1Y = useTransform(s, [0.08, 0.38], [58, 0]);
  const card1Scale = useTransform(s, [0.08, 0.38], [0.91, 1]);
  const card1Opacity = useTransform(s, [0.08, 0.32], [0, 1]);

  const card2Y = useTransform(s, [0.13, 0.43], [36, 0]);
  const card2Scale = useTransform(s, [0.13, 0.43], [0.92, 1]);
  const card2Opacity = useTransform(s, [0.13, 0.37], [0, 1]);

  const card3Y = useTransform(s, [0.17, 0.47], [62, 0]);
  const card3Scale = useTransform(s, [0.17, 0.47], [0.90, 1]);
  const card3Opacity = useTransform(s, [0.17, 0.41], [0, 1]);

  const cardMotionStyles = [
    { y: card0Y, scale: card0Scale, opacity: card0Opacity },
    { y: card1Y, scale: card1Scale, opacity: card1Opacity },
    { y: card2Y, scale: card2Scale, opacity: card2Opacity },
    { y: card3Y, scale: card3Scale, opacity: card3Opacity },
  ];

  useEffect(() => {
    if (activeIdx === null) return;
    const handleOutsideTouch = (e) => {
      if (e.pointerType !== "touch") return;
      if (modalCard) return;
      if (cardsRowRef.current && !cardsRowRef.current.contains(e.target)) {
        setActiveIdx(null);
      }
    };
    document.addEventListener("pointerdown", handleOutsideTouch);
    return () => document.removeEventListener("pointerdown", handleOutsideTouch);
  }, [activeIdx, modalCard, setActiveIdx]);

  const handleSelectCard = (idx) => {
    setActiveIdx((prev) => (prev === idx ? null : idx));
    const el = cardRefs.current[idx];
    if (el && window.innerWidth < 768) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-20 w-full max-w-[100vw] bg-[#08090d] border-t border-white/15 pt-24 sm:pt-32 pb-6 sm:pb-10 px-4 sm:px-10 overflow-x-clip"
    >
      <motion.div
        style={{ x: watermarkX }}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-10 left-0 whitespace-nowrap font-brutal font-extrabold text-[clamp(4.5rem,16vw,13rem)] leading-none uppercase text-white/[0.03]"
      >
        ENGINEER • ARCHITECT • SYSTEMS •
      </motion.div>

      <div className="relative z-10 w-full max-w-6xl mx-auto min-w-0">
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 will-change-transform"
        >
          <div className="min-w-0">
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
              <CipherScrambleText text="(02) ABOUT & PROFILE DIRECTORY" />
            </span>
            <h2
              data-cursor="lens"
              className="inline-block font-brutal font-extrabold text-2xl sm:text-5xl uppercase chrome-text"
            >
              PROFILE &amp; STACK
            </h2>
          </div>
          <span className="font-mono-tech text-[10px] text-white/55 uppercase shrink-0">
            CLICK CARD TO OPEN • MOVE CURSOR AWAY TO CLOSE
          </span>
        </motion.div>

        <div
          ref={cardsRowRef}
          onMouseLeave={() => {
            if (!modalCard) setActiveIdx(null);
          }}
          className="w-full max-w-full flex items-stretch gap-3 sm:gap-4 max-md:overflow-x-auto md:overflow-visible pt-2 pb-16 snap-x snap-mandatory scroll-px-1"
        >
          {ABOUT_CLI_CARDS.map((card, idx) => {
            const isExpanded = activeIdx === idx;
            const hasAnyExpanded = activeIdx !== null;
            const mStyle = cardMotionStyles[idx];

            const cardWidth = isExpanded
              ? "min(84vw, 450px)"
              : hasAnyExpanded
              ? "min(42vw, 204px)"
              : "min(44vw, 268px)";

            return (
              <motion.div
                key={card.counter}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  y: mStyle.y,
                  scale: mStyle.scale,
                  opacity: mStyle.opacity,
                  width: cardWidth,
                  transition:
                    "width 620ms cubic-bezier(0.22, 1, 0.36, 1), border-color 450ms ease, background-color 450ms ease, box-shadow 500ms ease",
                }}
                onClick={() => handleSelectCard(idx)}
                className={`snap-start shrink-0 h-[470px] sm:h-[490px] rounded-2xl border cursor-pointer select-none flex flex-col justify-between min-w-0 overflow-hidden will-change-transform ${
                  isExpanded
                    ? "bg-[#11131a] border-white/35 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                    : "bg-[#0a0b10] border-white/15 hover:border-white/30"
                }`}
              >
                <div className="px-3.5 pt-3.5 pb-2.5 flex items-center justify-between gap-2 shrink-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono-tech text-[10px] font-bold tracking-[0.12em] whitespace-nowrap transition-colors duration-500 ${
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

                <div className="p-4 flex-1 flex flex-col justify-between min-w-0 overflow-hidden">
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      {isExpanded ? (
                        <motion.div
                          key="expanded-body"
                          initial={{ opacity: 0, y: 12 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 0.56,
                              delay: 0.14,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          }}
                          exit={{
                            opacity: 0,
                            y: -8,
                            transition: {
                              duration: 0.28,
                              ease: [0.4, 0, 0.2, 1],
                            },
                          }}
                          className="min-w-0"
                        >
                          <h3 className="font-brutal font-extrabold uppercase text-white leading-tight break-words text-xl sm:text-2xl">
                            {card.title}
                          </h3>
                          <p
                            style={{ color: card.accent }}
                            className="font-mono-tech uppercase tracking-[0.08em] mt-1 leading-snug break-words text-[10px] sm:text-[11px]"
                          >
                            {card.subtitle}
                          </p>

                          <div className="mt-3 space-y-2">
                            <p className="text-[11.5px] text-white/75 leading-relaxed">
                              {card.summary}
                            </p>
                            <div className="p-2.5 rounded-xl bg-[#07080b] border border-white/10 font-mono-tech text-[10.5px] text-white/90 space-y-1">
                              {card.lines.map((line, lIdx) => (
                                <p key={lIdx} className="leading-snug break-words">
                                  {line}
                                </p>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="collapsed-body"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{
                            opacity: 1,
                            y: 0,
                            transition: {
                              duration: 0.48,
                              delay: 0.1,
                              ease: [0.22, 1, 0.36, 1],
                            },
                          }}
                          exit={{
                            opacity: 0,
                            y: -6,
                            transition: {
                              duration: 0.24,
                              ease: [0.4, 0, 0.2, 1],
                            },
                          }}
                          className="min-w-0"
                        >
                          <h3 className="font-brutal font-extrabold uppercase text-white leading-tight break-words text-base sm:text-lg tracking-wide">
                            {card.title}
                          </h3>
                          <p
                            style={{ color: card.accent }}
                            className="font-mono-tech uppercase tracking-[0.08em] mt-1 leading-snug break-words text-[9.5px] sm:text-[10px] line-clamp-2"
                          >
                            {card.subtitle}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-2.5 mt-2 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] text-white/55 shrink-0">
                    <span>{isExpanded ? "EXPANDED" : "OPEN"}</span>
                    <span>{isExpanded ? "−" : "+"}</span>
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
// 02B. SEAMLESS DECORATIVE TECH HUB — BIDIRECTIONAL SCROLL CONVERGENCE
// ============================================================================
function TechEcosystemHubSection() {
  const wrapperRef = useRef(null);
  const hubRef = useRef(null);
  const [activeId, setActiveId] = useState(null);
  const [photoSrc, setPhotoSrc] = useState(PROFILE_PHOTO_SRC);
  const [photoBroken, setPhotoBroken] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start 92%", "end 12%"],
  });
  const s = useSpring(scrollYProgress, {
    stiffness: 205,
    damping: 28,
    mass: 0.25,
  });

  const horizonScaleX = useTransform(s, [0.04, 0.48, 0.94], [0.05, 1, 0.2]);
  const centerScale = useTransform(s, [0.04, 0.48, 0.94], [0.72, 1.06, 0.86]);
  const centerY = useTransform(s, [0.04, 0.48, 0.94], [54, 0, -24]);
  const centerOpacity = useTransform(s, [0.04, 0.34], [0.1, 1]);
  const leftNodesX = useTransform(s, [0.04, 0.46, 0.94], [-82, 0, -30]);
  const rightNodesX = useTransform(s, [0.04, 0.46, 0.94], [82, 0, 30]);
  const nodesScale = useTransform(s, [0.04, 0.46, 0.94], [0.75, 1, 0.88]);
  const nodesOpacity = useTransform(s, [0.04, 0.34], [0, 1]);

  const handlePhotoError = () => {
    if (photoSrc.endsWith("me.jpg")) {
      setPhotoSrc(`${BASE_PATH}assets/img/me.png`);
    } else {
      setPhotoBroken(true);
    }
  };

  useEffect(() => {
    if (!activeId) return;
    const handleOutsideTap = (e) => {
      if (hubRef.current && !hubRef.current.contains(e.target)) {
        setActiveId(null);
      }
    };
    document.addEventListener("pointerdown", handleOutsideTap);
    return () => document.removeEventListener("pointerdown", handleOutsideTap);
  }, [activeId]);

  const isCenterActive = activeId === "center";

  return (
    <div
      ref={wrapperRef}
      style={{
        background:
          "linear-gradient(to bottom, #08090d 0%, #07080b 48%, #050507 100%)",
      }}
      className="relative z-20 py-7 sm:py-11 px-3 sm:px-10 overflow-hidden select-none"
    >
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: horizonScaleX,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 18%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0.06) 82%, transparent 100%)",
        }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] will-change-transform"
      />

      <div
        ref={hubRef}
        className="relative max-w-5xl mx-auto w-full h-[315px] sm:h-[360px]"
      >
        <svg
          viewBox="0 0 1000 380"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 w-full h-full"
        >
          <defs>
            <filter id="hubLineGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {HUB_NODES.map((node, idx) => {
            const midX = (node.x + 500) / 2;
            const d = `M ${node.x} ${node.y} C ${midX} ${node.y}, ${midX} 190, 500 190`;
            const isHighlighted = activeId === node.id || isCenterActive;

            return (
              <g key={node.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={
                    isHighlighted
                      ? "rgba(255, 255, 255, 0.85)"
                      : "rgba(255, 255, 255, 0.12)"
                  }
                  strokeWidth={isHighlighted ? "2" : "1.2"}
                  vectorEffect="non-scaling-stroke"
                  filter={isHighlighted ? "url(#hubLineGlow)" : undefined}
                  style={{ transition: "stroke 260ms ease, stroke-width 260ms ease" }}
                />

                <motion.path
                  d={d}
                  pathLength={100}
                  fill="none"
                  stroke={
                    isHighlighted
                      ? "rgba(255, 255, 255, 1)"
                      : "rgba(255, 255, 255, 0.65)"
                  }
                  strokeWidth={isHighlighted ? "2.4" : "1.5"}
                  strokeLinecap="round"
                  strokeDasharray="16 120"
                  vectorEffect="non-scaling-stroke"
                  initial={{ strokeDashoffset: 16 }}
                  animate={{ strokeDashoffset: -100 }}
                  transition={{
                    repeat: Infinity,
                    duration: isHighlighted ? 1.05 : 1.5,
                    repeatDelay: isHighlighted ? 0.25 : 1,
                    delay: idx * 0.45,
                    ease: "easeInOut",
                  }}
                />
              </g>
            );
          })}
        </svg>

        <motion.button
          type="button"
          aria-label="Achmad Faqihuddin"
          onMouseEnter={() => setActiveId("center")}
          onMouseLeave={() => setActiveId(null)}
          onClick={() =>
            setActiveId((prev) => (prev === "center" ? null : "center"))
          }
          style={{
            left: "50%",
            top: "50%",
            translateX: "-50%",
            translateY: "-50%",
            y: centerY,
            scale: centerScale,
            opacity: centerOpacity,
          }}
          className={`absolute z-20 w-[72px] h-[72px] sm:w-[88px] sm:h-[88px] p-[2px] rounded-2xl sm:rounded-3xl bg-[#0a0b0f] overflow-hidden flex items-center justify-center cursor-pointer transition-colors duration-300 will-change-transform ${
            isCenterActive
              ? "border border-white/85 shadow-[0_0_36px_rgba(255,255,255,0.28)]"
              : "border border-white/25 shadow-[0_0_32px_rgba(255,255,255,0.06)] hover:border-white/60"
          }`}
        >
          <div className="relative w-full h-full rounded-[14px] sm:rounded-[21px] overflow-hidden">
            {!photoBroken ? (
              <img
                src={photoSrc}
                alt="Achmad Faqihuddin"
                onError={handlePhotoError}
                className="w-full h-full object-cover object-top select-none"
                draggable={false}
              />
            ) : (
              <span className="font-sharp-metal text-2xl sm:text-3xl text-white">
                F
              </span>
            )}
          </div>
        </motion.button>

        {HUB_NODES.map((node) => {
          const isNodeActive = activeId === node.id || isCenterActive;

          return (
            <motion.button
              key={node.id}
              type="button"
              aria-label={node.id.toUpperCase()}
              onMouseEnter={() => setActiveId(node.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() =>
                setActiveId((prev) => (prev === node.id ? null : node.id))
              }
              style={{
                left: `${(node.x / 1000) * 100}%`,
                top: `${(node.y / 380) * 100}%`,
                translateX: "-50%",
                translateY: "-50%",
                x: node.side === "left" ? leftNodesX : rightNodesX,
                scale: nodesScale,
                opacity: nodesOpacity,
              }}
              className={`absolute z-20 w-12 h-12 sm:w-14 sm:h-14 p-1.5 sm:p-2 rounded-xl sm:rounded-2xl flex items-center justify-center cursor-pointer transition-colors duration-300 will-change-transform ${
                isNodeActive
                  ? "bg-[#131620] border border-white/80 shadow-[0_0_24px_rgba(255,255,255,0.24)]"
                  : "bg-[#090a0e] border border-white/15 hover:border-white/55"
              }`}
            >
              <HubNodeGlyph id={node.id} active={isNodeActive} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 03. CREDENTIALS & EXPERIENCE — BIDIRECTIONAL SCROLL + PHYSICAL SLIDING DECK
// ============================================================================
function OrbitalFanDossierSection({ activeIdx, setActiveIdx }) {
  const sectionRef = useRef(null);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "end 15%"],
  });
  const s = useSpring(scrollYProgress, {
    stiffness: 205,
    damping: 28,
    mass: 0.25,
  });

  const outerRingRotate = useTransform(s, [0, 1], [-85, 85]);
  const innerRingRotate = useTransform(s, [0, 1], [95, -95]);
  const ringsScale = useTransform(s, [0.02, 0.44, 0.95], [0.8, 1.04, 0.92]);
  const headerY = useTransform(s, [0.02, 0.32], [50, 0]);
  const headerOpacity = useTransform(s, [0.02, 0.28], [0, 1]);
  const deckStageY = useTransform(s, [0.04, 0.42, 0.92], [130, 0, -24]);
  const deckStageScale = useTransform(s, [0.04, 0.42, 0.92], [0.86, 1, 0.94]);
  const deckStageOpacity = useTransform(s, [0.04, 0.34], [0, 1]);

  const total = DOSSIER_ITEMS.length;

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % total);
  };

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
    if (idx === 0) return <Cpu size={16} />;
    if (idx === 1 || idx === 2) return <Award size={16} />;
    if (idx === 3 || idx === 4) return <Briefcase size={16} />;
    return <Layers size={16} />;
  };

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="relative z-20 bg-[#050507] pt-10 sm:pt-14 pb-16 sm:pb-24 px-4 sm:px-10 overflow-hidden select-none"
    >
      <motion.div
        style={{ scale: ringsScale }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25 will-change-transform"
      >
        <motion.div
          style={{ rotate: outerRingRotate }}
          className="w-[560px] h-[560px] sm:w-[780px] sm:h-[780px] rounded-full border border-dashed border-white/25 will-change-transform"
        />
        <motion.div
          style={{ rotate: innerRingRotate }}
          className="absolute w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] rounded-full border border-dotted border-white/20 will-change-transform"
        />
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
          className="mb-7 sm:mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-3 will-change-transform"
        >
          <div>
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
              <CipherScrambleText text="(03) CREDENTIAL & EXPERIENCE ARCHIVE" />
            </span>
            <h2
              data-cursor="lens"
              className="inline-block font-brutal font-extrabold text-2xl sm:text-5xl uppercase chrome-text"
            >
              CREDENTIALS &amp; EXPERIENCE
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[9.5px] tracking-[0.14em] uppercase">
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-sky-300">
              MOS EXCEL 2016
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 text-amber-300">
              TOEFL 630 / 677
            </span>
          </div>
        </motion.div>

        <motion.div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{
            perspective: "1500px",
            y: deckStageY,
            scale: deckStageScale,
            opacity: deckStageOpacity,
          }}
          className="relative z-10 w-full h-[405px] sm:h-[420px] flex items-center justify-center will-change-transform"
        >
          {DOSSIER_ITEMS.map((item, idx) => {
            let rel = idx - activeIdx;
            if (rel > total / 2) rel -= total;
            if (rel < -total / 2) rel += total;

            const isCenter = rel === 0;
            const isLeft = rel === -1;
            const isRight = rel === 1;
            const isStaging = Math.abs(rel) === 2;

            const targetX = isCenter
              ? 0
              : isLeft
              ? isMobile
                ? -128
                : -225
              : isRight
              ? isMobile
                ? 128
                : 225
              : rel < 0
              ? isMobile
                ? -220
                : -380
              : isMobile
              ? 220
              : 380;

            const targetY = isCenter ? 0 : isLeft || isRight ? 10 : 22;
            const targetScale = isCenter
              ? 1
              : isLeft || isRight
              ? 0.86
              : 0.74;
            const targetRotateY = isCenter
              ? 0
              : isLeft
              ? isMobile
                ? 14
                : 16
              : isRight
              ? isMobile
                ? -14
                : -16
              : rel < 0
              ? 24
              : -24;
            const targetRotateZ = isCenter
              ? 0
              : isLeft
              ? -3
              : isRight
              ? 3
              : rel < 0
              ? -5
              : 5;
            const targetOpacity = isCenter
              ? 1
              : isLeft || isRight
              ? isMobile
                ? 0.78
                : 0.72
              : 0;
            const zIndex = isCenter
              ? 30
              : isLeft || isRight
              ? 20
              : isStaging
              ? 10
              : 5;

            return (
              <motion.div
                key={item.index}
                initial={false}
                animate={{
                  x: targetX,
                  y: targetY,
                  scale: targetScale,
                  rotateY: targetRotateY,
                  rotateZ: targetRotateZ,
                  opacity: targetOpacity,
                }}
                whileHover={
                  isLeft || isRight
                    ? {
                        scale: 0.89,
                        opacity: 0.92,
                        x: isLeft ? (isMobile ? -118 : -210) : isMobile ? 118 : 210,
                      }
                    : undefined
                }
                transition={{
                  type: "spring",
                  stiffness: 250,
                  damping: 27,
                  mass: 0.9,
                }}
                onClick={() => {
                  if (isLeft) goPrev();
                  else if (isRight) goNext();
                }}
                style={{
                  zIndex,
                  pointerEvents: isCenter || isLeft || isRight ? "auto" : "none",
                }}
                className={`absolute w-[74vw] max-w-[296px] sm:w-[450px] sm:max-w-[460px] h-[395px] sm:h-[410px] rounded-3xl p-5 sm:p-7 flex flex-col justify-between overflow-hidden will-change-transform ${
                  isCenter
                    ? "chrome-bevel border border-white/45 shadow-[0_32px_85px_rgba(0,0,0,0.95)]"
                    : "bg-[#0c0e15] border border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] cursor-pointer"
                }`}
              >
                <div
                  style={{
                    background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                  }}
                  className={`pointer-events-none absolute top-0 inset-x-6 sm:inset-x-8 h-[2px] transition-opacity duration-300 ${
                    isCenter ? "opacity-90" : "opacity-60"
                  }`}
                />

                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span
                      className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full font-mono-tech text-[9.5px] sm:text-[10px] font-bold tracking-[0.12em] transition-colors ${
                        isCenter
                          ? "bg-white text-[#050507]"
                          : "bg-white/15 text-white/85"
                      }`}
                    >
                      {item.index} / 06
                    </span>
                    <span
                      style={{ color: item.accent }}
                      className="font-mono-tech text-[9.5px] sm:text-[10px] tracking-[0.14em] uppercase"
                    >
                      {item.code}
                    </span>
                  </div>

                  <div
                    style={{
                      borderColor: item.accent,
                      color: item.accent,
                    }}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl border bg-white/[0.04] flex items-center justify-center shrink-0"
                  >
                    {getIcon(idx)}
                  </div>
                </div>

                <div className="my-auto py-2 space-y-1.5 sm:space-y-2">
                  <span className="font-mono-tech text-[9px] sm:text-[10px] tracking-[0.16em] text-white/50 uppercase block">
                    {item.category}
                  </span>

                  <h3 className="font-brutal font-extrabold text-lg sm:text-2xl uppercase text-white leading-snug">
                    {item.title}
                  </h3>

                  <p
                    style={{ color: item.accent }}
                    className="font-mono-tech text-[11px] sm:text-xs font-semibold leading-snug"
                  >
                    {item.org}
                  </p>

                  <p className="text-[11.5px] sm:text-[13px] text-white/80 leading-relaxed pt-1 line-clamp-4 sm:line-clamp-none">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-2.5 sm:pt-3 border-t border-white/15 space-y-2">
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {item.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-1.5 sm:px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/15 font-mono-tech text-[8.5px] sm:text-[9.5px] text-white/85"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.12em] uppercase">
                    <span className="text-white/75 font-bold truncate">
                      {item.badge}
                    </span>

                    {item.docUrl ? (
                      <a
                        href={item.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="shrink-0 inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white text-[#050507] font-bold hover:bg-slate-200 transition-colors"
                      >
                        VIEW PDF <ArrowUpRight size={11} />
                      </a>
                    ) : (
                      <span className="text-white/45 shrink-0">VERIFIED</span>
                    )}
                  </div>
                </div>

                {!isCenter && (
                  <div
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                      isLeft
                        ? "bg-gradient-to-r from-[#050507]/45 via-transparent to-transparent"
                        : "bg-gradient-to-l from-[#050507]/45 via-transparent to-transparent"
                    }`}
                  />
                )}
              </motion.div>
            );
          })}
        </motion.div>

        <div className="relative z-40 mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous record"
            className="w-11 h-11 rounded-full border border-white/25 bg-[#0b0c10] hover:bg-white hover:text-[#050507] text-white flex items-center justify-center transition-colors cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.75)]"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next record"
            className="w-11 h-11 rounded-full border border-white/25 bg-[#0b0c10] hover:bg-white hover:text-[#050507] text-white flex items-center justify-center transition-colors cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.75)]"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 04. CONTACT — STAGGERED ONE-BY-ONE SOCIAL CARDS + TRANSMIT BRIEF FORM
// ============================================================================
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
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 will-change-transform"
        >
          <div>
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-2">
              <CipherScrambleText text="(04) DIRECT DISPATCH & CHANNELS" />
            </span>

            <div data-cursor="lens" className="inline-block">
              <h2 className="font-brutal font-extrabold text-3xl sm:text-6xl uppercase chrome-text leading-[0.94]">
                INITIATE
              </h2>
              <h2 className="font-brutal font-extrabold text-3xl sm:text-6xl uppercase text-stroke-chrome leading-[0.94]">
                COLLABORATION.
              </h2>
            </div>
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
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
            {SOCIALS.map((sItem, idx) => (
              <motion.a
                key={sItem.label}
                href={sItem.href}
                target={sItem.href.startsWith("http") ? "_blank" : undefined}
                rel={sItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 26, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative rounded-2xl border border-white/15 hover:border-white/45 bg-[#0b0c11] p-4 flex flex-col justify-between transition-colors will-change-transform ${
                  idx === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-white/50 group-hover:text-white transition-colors">
                    0{idx + 1} // {sItem.label}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {sItem.copyable && (
                      <button
                        type="button"
                        onClick={(e) => copyText(e, sItem.label, sItem.value)}
                        title={`Salin ${sItem.label}`}
                        className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white hover:text-[#050507] text-white/70 transition-colors"
                      >
                        {copiedKey === sItem.label ? <Check size={12} /> : <Copy size={12} />}
                      </button>
                    )}
                    <span className="p-1.5 rounded-lg bg-white/[0.05] group-hover:bg-white group-hover:text-[#050507] text-white/80 transition-colors">
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm sm:text-base font-bold text-white truncate">
                    {sItem.value}
                  </p>
                  <span className="font-mono-tech text-[9.5px] tracking-[0.16em] text-slate-400 uppercase">
                    {sItem.tag}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.58, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 rounded-3xl chrome-bevel border border-white/20 p-6 sm:p-8 will-change-transform"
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
      desc: "Prioritaskan proyek Front-End, React, Vite & HTML/CSS",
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
      desc: "Buka kartu sertifikasi resmi Microsoft Office Specialist + PDF",
      tag: "PROOF",
      action: () => {
        onJumpToSection("credentials", { credentialIdx: 1 });
        onClose();
      },
    },
    {
      id: "verify-toefl",
      label: "> verify toefl 630",
      desc: "Buka kartu skor ITP TOEFL Prediction 630 / 677 + PDF",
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

// 05. FOOTER — KINETIC HORIZON MONOLITH (CURSOR-ONLY PARALLAX, NO SCROLL ANIMATION)
function KineticMonolithFooter() {
  const [jakartaTime, setJakartaTime] = useState("");
  const pointerX = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 20 });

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
      onMouseMove={handlePointerMove}
      onMouseLeave={() => pointerX.set(0)}
      className="relative z-20 bg-[#050507] border-t border-white/20 pt-14 pb-8 px-4 sm:px-10 overflow-hidden select-none"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-10 border-b border-white/15">
          <div data-cursor="lens" className="flex items-center gap-3.5">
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

        <div
          data-cursor="lens"
          className="relative py-8 sm:py-12 flex items-center justify-center overflow-hidden"
        >
          <motion.span
            style={{ x: backLayerX }}
            aria-hidden="true"
            className="pointer-events-none absolute font-brutal font-extrabold text-[clamp(4.8rem,23vw,14.5rem)] leading-[0.82] uppercase text-stroke-chrome opacity-45 will-change-transform"
          >
            FAQIH.
          </motion.span>

          <motion.div
            style={{ x: frontLayerX }}
            className="relative z-10 font-sharp-metal text-[clamp(5.2rem,24vw,15rem)] leading-[0.82] chrome-text will-change-transform"
          >
            Faqih.
          </motion.div>
        </div>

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
  const [navHidden, setNavHidden] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const [roleLens, setRoleLens] = useState("all");
  const [hrCopied, setHrCopied] = useState(false);
  const [xrayProject, setXrayProject] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [aboutActiveIdx, setAboutActiveIdx] = useState(null);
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
    PROJECTS.forEach((proj) => resolveProjectSnapshot(proj));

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

    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledNav(y > 80);

      const delta = y - lastScrollY;
      const threshold = window.innerWidth < 768 ? 6 : 8;

      if (y <= 64) {
        setNavHidden(false);
        lastScrollY = y;
      } else if (delta > threshold && y > 110) {
        setNavHidden(true);
        lastScrollY = y;
      } else if (delta < -threshold) {
        setNavHidden(false);
        lastScrollY = y;
      }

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
    stiffness: 280,
    damping: 32,
    mass: 0.2,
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

  const isNavSuppressed = navHidden && !cmdOpen && !xrayProject;

  return (
    <div className="min-h-screen bg-[#050507] text-[#f4f4f6] selection:bg-white selection:text-[#050507]">
      <FramerLensCursor />
      <ArchitecturalAperturePreloader count={count} visible={!loaded} />

      <motion.header
        initial={false}
        animate={{
          y: isNavSuppressed ? -96 : 0,
          opacity: isNavSuppressed ? 0 : 1,
        }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 sm:top-4 inset-x-0 z-50 px-2.5 sm:px-4 flex justify-center pointer-events-none will-change-transform"
      >
        <nav
          style={{ pointerEvents: isNavSuppressed ? "none" : "auto" }}
          className={`flex items-center gap-2.5 sm:gap-5 px-3 sm:px-5 py-2 rounded-full backdrop-blur-md border font-mono-tech text-[9.5px] sm:text-[11px] tracking-[0.13em] sm:tracking-[0.15em] uppercase transition-colors duration-300 ${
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
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 rounded-full bg-white/10 hover:bg-white hover:text-[#050507] text-white font-bold text-[9px] sm:text-[9.5px] tracking-[0.12em] sm:tracking-[0.14em] transition-colors"
          >
            <Terminal size={11} /> CMD // K
          </button>
        </nav>
      </motion.header>

      <HeroArchitecturalSection
        heroRef={heroRef}
        loaded={loaded}
        scrollPct={scrollPct}
        roleLens={roleLens}
        setRoleLens={setRoleLens}
        onCopySummary={handleCopySummary}
        hrCopied={hrCopied}
      />

      {/* 01. WORK */}
      <section ref={deckRef} id="work" className="relative w-full h-[560svh] bg-[#050507]">
        <div className="sticky top-0 w-full h-[100svh] overflow-hidden obsidian-mesh flex flex-col justify-between pt-20 pb-6 sm:pt-20 sm:pb-7">
          <div className="relative z-30 pointer-events-none max-w-5xl w-full mx-auto px-4 sm:px-8 flex items-end justify-between gap-2">
            <div data-cursor="lens" className="pointer-events-auto inline-block py-0.5 pr-2">
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-0.5">
                <CipherScrambleText
                  text={`(01) DEPLOYED WEB ARCHIVE • ${roleLens.toUpperCase()}`}
                />
              </span>
              <SlitRevealHeading>
                <h2 className="inline-block font-brutal font-extrabold text-2xl sm:text-5xl uppercase chrome-text">
                  LIVE WEBSITES
                </h2>
              </SlitRevealHeading>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/15 font-mono-tech text-[9.5px] sm:text-[10px] text-white/80 uppercase shrink-0">
              {String(sortedProjects.length).padStart(2, "0")} LIVE URLS
            </span>
          </div>

          <div
            style={{ perspective: "1400px" }}
            className="relative z-20 flex-1 w-full max-w-5xl mx-auto my-2"
          >
            {sortedProjects.map((project, idx) => (
              <DeckCard
                key={project.id}
                project={project}
                index={idx}
                total={sortedProjects.length}
                progress={smoothDeck}
                onOpenXray={setXrayProject}
              />
            ))}
          </div>

          <div className="relative z-10 pointer-events-none text-center font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
            SCROLL TO CYCLE • FLIP CARD FOR CASE BRIEF
          </div>
        </div>
      </section>

      <ExpandingAboutSection
        activeIdx={aboutActiveIdx}
        setActiveIdx={setAboutActiveIdx}
      />

      {/* SEAMLESS DECORATIVE TECH HUB */}
      <TechEcosystemHubSection />

      <OrbitalFanDossierSection
        activeIdx={credentialActiveIdx}
        setActiveIdx={setCredentialActiveIdx}
      />

      <ContactSpotlightSection
        formData={formData}
        setFormData={setFormData}
        handleSubmit={handleSubmit}
        sent={sent}
        onCopySummary={handleCopySummary}
        hrCopied={hrCopied}
      />

      <KineticMonolithFooter />

      <EngineeringXrayModal
        project={xrayProject}
        onClose={() => setXrayProject(null)}
      />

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