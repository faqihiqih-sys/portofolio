import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const PROJECTS = [
  {
    id: "01",
    title: "SPPG Dapur MBG",
    category: "OPERATIONAL SYSTEM",
    stack: "PHP • MySQL • Analytics",
    year: "2026",
    accent: "#5eead4",
    bg: "linear-gradient(135deg, #132a29 0%, #0d1918 100%)",
  },
  {
    id: "02",
    title: "NeoXS Creative",
    category: "STUDIO & WEB DIRECTION",
    stack: "React • Editorial UI",
    year: "2026",
    accent: "#f472b6",
    bg: "linear-gradient(135deg, #2d1424 0%, #160c13 100%)",
  },
  {
    id: "03",
    title: "LUMEA Depot",
    category: "MARITIME LOGISTICS",
    stack: "Fullstack Web • Tracking",
    year: "2025",
    accent: "#e2ddd0",
    bg: "linear-gradient(135deg, #282621 0%, #141311 100%)",
  },
  {
    id: "04",
    title: "Fashionable",
    category: "APPAREL STOREFRONT",
    stack: "E-Commerce • UMKM",
    year: "2025",
    accent: "#fb7185",
    bg: "linear-gradient(135deg, #311218 0%, #170a0d 100%)",
  },
  {
    id: "05",
    title: "Noctis Perfume",
    category: "INTERACTIVE LUXURY",
    stack: "Three.js • Motion UI",
    year: "2026",
    accent: "#fbbf24",
    bg: "linear-gradient(135deg, #2b2010 0%, #151009 100%)",
  },
  {
    id: "06",
    title: "FQH Studio",
    category: "STREETWEAR ARCHIVE",
    stack: "3D Rack • Vite • Brand",
    year: "2026",
    accent: "#93c5fd",
    bg: "linear-gradient(135deg, #162033 0%, #0c111b 100%)",
  },
];

const CAPABILITIES = [
  {
    index: "01",
    title: "Programming & Web Stack",
    items: [
      { label: "Frontend", value: "HTML5, CSS3, JavaScript, React" },
      { label: "Styling", value: "Tailwind CSS" },
      { label: "Backend", value: "PHP, Java, C++" },
      { label: "Database", value: "MySQL / SQL" },
      { label: "Deployment", value: "Netlify, Vercel, GitHub Pages" },
    ],
  },
  {
    index: "02",
    title: "Development & System Tools",
    items: [
      { label: "Version Control", value: "Git & GitHub" },
      { label: "Environment", value: "VS Code, Termux, XAMPP" },
      { label: "API & Testing", value: "Postman, REST API" },
      { label: "Network & OS", value: "Terminal / CLI, TCP/IP" },
      { label: "Exploring", value: ".NET Framework & Three.js" },
    ],
  },
  {
    index: "03",
    title: "Design & Productivity Suite",
    items: [
      { label: "UI/UX & Visual", value: "Figma, Adobe Photoshop, Canva" },
      { label: "Brand & Apparel", value: "Visual Identity & Streetwear" },
      { label: "MS Office", value: "Excel (MOS Certified), Word, PPT" },
      { label: "Workspace", value: "Google Sheets & Docs" },
      { label: "Direction", value: "Editorial & Kinetic Typography" },
    ],
  },
];

const CERTIFICATES = [
  {
    year: "2025",
    tag: "DEGREE",
    title: "Sarjana Teknik (S.T.) — Teknik Informatika",
    issuer: "Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA)",
    description:
      "Lulusan Teknik Informatika dengan fokus pada pengembangan web full-stack, sistem informasi, dan rekayasa antarmuka.",
  },
  {
    year: "2024",
    tag: "CERTIFIED",
    title: "Microsoft Office Specialist (MOS) — Excel® 2016",
    issuer: "Microsoft / Certiport",
    description:
      "Sertifikasi internasional resmi Microsoft untuk analisis data tingkat lanjut, formula kompleks, dan otomasi spreadsheet.",
  },
  {
    year: "2024",
    tag: "SCORE: 630",
    title: "ITP TOEFL® Prediction Test",
    issuer: "Centre of Language Improvement",
    description:
      "Kecakapan Bahasa Inggris profesional (Listening: 63, Structure & Written: 60, Reading: 66).",
  },
  {
    year: "2022 – 2025",
    tag: "EXPERIENCE",
    title: "Staf Tata Usaha (Pakelaring Resmi)",
    issuer: "MTs Imadun Najah",
    description:
      "Administrasi operasional sekolah dan pengelolaan data institusi (Januari 2022 – Juni 2025) dengan predikat 'Baik'.",
  },
  {
    year: "2022",
    tag: "INTERNSHIP",
    title: "MBKM Praktek Kerja / Magang",
    issuer: "BPTI UHAMKA • Divisi Call Center & Layanan Informasi",
    description:
      "Program Magang Kampus Merdeka di Badan Pengembangan Teknologi Informasi UHAMKA dengan predikat 'Sangat Memuaskan'.",
  },
  {
    year: "2021 – 2022",
    tag: "SEMINAR",
    title: "Webinar & Seminar Nasional",
    issuer: "Indosat Ooredoo Hutchison & LPKN Litera",
    description:
      "Peserta 'GWS Education & Learning Upgrade' & 'Understanding Human Learning & Managing 4.0'.",
  },
];

const SOCIAL_LINKS = [
  { label: "WHATSAPP", value: "+62 859-3041-1943", href: "https://wa.me/6285930411943" },
  { label: "EMAIL", value: "faqihiqih@gmail.com", href: "mailto:faqihiqih@gmail.com" },
  { label: "LINKEDIN", value: "achmad-faqihuddin", href: "https://www.linkedin.com/in/achmad-faqihuddin-117336386/" },
  { label: "FASTWORK", value: "FQH Studio", href: "https://fastwork.id/user/fqh.qih" },
  { label: "GITHUB", value: "@faqihiqih-sys", href: "https://github.com/faqihiqih-sys" },
  { label: "INSTAGRAM", value: "@neoxs_creative", href: "https://www.instagram.com/neoxs_creative/" },
];

const EASE = [0.16, 1, 0.3, 1];

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeProject, setActiveProject] = useState(PROJECTS[0]);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  const heroTrackRef = useRef(null);
  const workTrackRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setIntroDone(true), 650);
    return () => clearTimeout(t);
  }, []);

  // 1. KINETIC TYPOGRAPHY + APERTURE SHUTTER WIPE ON SCROLL
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroTrackRef,
    offset: ["start start", "end end"],
  });

  const smoothHero = useSpring(heroProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.25,
  });

  // Baris 1 geser kiri + miring, Baris 2 geser kanan + miring berlawanan
  const topWordX = useTransform(smoothHero, [0, 0.75], ["0%", "-28%"]);
  const topWordSkew = useTransform(smoothHero, [0, 0.5, 0.8], [0, -8, 0]);
  const bottomWordX = useTransform(smoothHero, [0, 0.75], ["0%", "28%"]);
  const bottomWordSkew = useTransform(smoothHero, [0, 0.5, 0.8], [0, 8, 0]);
  const heroTextOpacity = useTransform(smoothHero, [0.45, 0.85], [1, 0]);
  const heroScale = useTransform(smoothHero, [0, 0.85], [1, 1.12]);

  // Celah aperture horizontal membuka tirai konten dari tengah (inset top/bottom 50% -> 0%)
  const shutterInset = useTransform(smoothHero, [0.18, 0.88], [50, 0]);
  const shutterClip = useMotionTemplate`inset(${shutterInset}% 0% ${shutterInset}% 0%)`;
  const shutterLineOpacity = useTransform(smoothHero, [0.12, 0.24, 0.78, 0.9], [0, 1, 1, 0]);

  // 2. KINETIC MARQUEE VELOCITY SHIFT ON WORK SECTION
  const { scrollYProgress: workProgress } = useScroll({
    target: workTrackRef,
    offset: ["start end", "end start"],
  });
  const marqueeLeft = useTransform(workProgress, [0, 1], ["6%", "-18%"]);
  const marqueeRight = useTransform(workProgress, [0, 1], ["-18%", "6%"]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry dari ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
    );
    window.open(`mailto:faqihiqih@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setFormSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setFormSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#0e0e10] text-white selection:bg-white selection:text-[#0e0e10]">
      {/* EDITORIAL FIXED HEADER */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="fixed top-0 inset-x-0 z-50 px-5 md:px-10 py-5 grid grid-cols-2 sm:grid-cols-3 items-center mix-blend-difference"
      >
        <a
          href="#home"
          className="justify-self-start font-display text-[11px] sm:text-[12px] font-bold tracking-[0.04em] text-white uppercase"
        >
          ACHMAD FAQIHUDDIN
        </a>

        <nav className="justify-self-end sm:justify-self-center flex items-center gap-5 sm:gap-8 font-display text-[11px] sm:text-[12px] font-bold tracking-[0.04em] text-white uppercase">
          <a href="#work" className="hover:opacity-60 transition-opacity">
            WORK
          </a>
          <a href="#about" className="hover:opacity-60 transition-opacity">
            ABOUT
          </a>
          <a href="#contact" className="hover:opacity-60 transition-opacity">
            CONTACT
          </a>
        </nav>

        <span className="justify-self-end hidden sm:inline-block font-mono-editorial text-[11px] text-white/90">
          JKT // ©2026
        </span>
      </motion.header>

      {/* HERO SECTION: KINETIC SPLIT TYPOGRAPHY + APERTURE SHUTTER */}
      <div ref={heroTrackRef} id="home" className="relative w-full h-[210svh]">
        <section className="sticky top-0 w-full h-[100svh] overflow-hidden select-none hero-editorial-grid flex flex-col justify-between">
          {/* TOP EDITORIAL TELEMETRY */}
          <div className="pt-20 px-5 md:px-10 flex items-center justify-between font-mono-editorial text-[10px] sm:text-[11px] tracking-[0.18em] text-white/45 uppercase">
            <span>INDEX — 00 / STUDIO ARCHIVE</span>
            <span className="hidden sm:inline">SCROLL TO UNLOCK SHUTTER ↓</span>
            <span>6.2088° S, 106.8456° E</span>
          </div>

          {/* CENTER KINETIC SPLIT-TYPOGRAPHY */}
          <motion.div
            style={{ scale: heroScale, opacity: heroTextOpacity }}
            className="relative z-10 px-4 md:px-10 flex flex-col items-center justify-center will-change-transform"
          >
            {/* LINE 1: ACHMAD (SLIDES LEFT + SKEW) */}
            <div className="overflow-hidden py-1">
              <motion.div
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease: EASE }}
                style={{ x: topWordX, skewX: topWordSkew }}
                className="will-change-transform"
              >
                <span className="block font-display font-extrabold text-[clamp(3.35rem,14.5vw,13.5rem)] leading-[0.86] tracking-[-0.045em] uppercase text-white">
                  ACHMAD
                </span>
              </motion.div>
            </div>

            {/* CENTER APERTURE HAIRLINE */}
            <div className="w-full max-w-5xl my-2 sm:my-3 flex items-center gap-3">
              <span className="font-mono-editorial text-[9px] sm:text-[10px] tracking-[0.22em] text-white/50 uppercase whitespace-nowrap">
                FULLSTACK DEV
              </span>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
                className="h-[1px] flex-1 bg-white/25 origin-left"
              />
              <span className="font-mono-editorial text-[9px] sm:text-[10px] tracking-[0.22em] text-white/50 uppercase whitespace-nowrap">
                UI/UX &amp; BRAND
              </span>
            </div>

            {/* LINE 2: FAQIHUDDIN (SLIDES RIGHT + COUNTER-SKEW) */}
            <div className="overflow-hidden py-1">
              <motion.div
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
                style={{ x: bottomWordX, skewX: bottomWordSkew }}
                className="will-change-transform"
              >
                <span className="block font-display font-extrabold text-[clamp(2.55rem,11.2vw,10.5rem)] leading-[0.88] tracking-[-0.045em] uppercase text-transparent [-webkit-text-stroke:1.25px_rgba(255,255,255,0.92)]">
                  FAQIHUDDIN
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* BOTTOM STATEMENT */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.7, ease: EASE }}
            style={{ opacity: heroTextOpacity }}
            className="pb-8 sm:pb-10 px-5 md:px-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4"
          >
            <p className="max-w-md font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.02em] text-white/85 leading-relaxed">
              JAKARTA-BASED FULLSTACK DEVELOPER &amp; CREATIVE DESIGNER BUILDING
              EXPRESSIVE WEB SYSTEMS &amp; DIGITAL IDENTITIES.
            </p>
            <div className="font-mono-editorial text-[10px] tracking-[0.18em] text-white/50 uppercase">
              [ SCROLL ↓ ]
            </div>
          </motion.div>

          {/* GLOWING HORIZONTAL APERTURE LINE AT CENTER */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: shutterLineOpacity }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 h-[1px] bg-white/75 shadow-[0_0_24px_rgba(255,255,255,0.85)]"
          />

          {/* APERTURE CURTAIN LAYER THAT SPLITS OPEN FROM CENTER */}
          <motion.div
            aria-hidden="true"
            style={{ clipPath: shutterClip }}
            className="pointer-events-none absolute inset-0 z-30 bg-[#0e0e10] flex items-center justify-center"
          >
            <div className="text-center px-4">
              <span className="font-mono-editorial text-[10px] sm:text-xs tracking-[0.28em] text-white/50 uppercase block mb-2">
                (01) SELECTED ARCHIVE
              </span>
              <p className="font-display text-2xl sm:text-5xl font-bold tracking-tight text-white uppercase">
                DIGITAL SYSTEMS &amp; CRAFT
              </p>
            </div>
          </motion.div>
        </section>
      </div>

      {/* MAIN CONTENT */}
      <main className="relative z-40 bg-[#0e0e10]">
        {/* KINETIC TYPOGRAPHY RIBBON */}
        <div
          ref={workTrackRef}
          className="border-y border-white/10 py-6 overflow-hidden select-none bg-[#111114]"
        >
          <motion.div
            style={{ x: marqueeLeft }}
            className="whitespace-nowrap font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-white/90 will-change-transform"
          >
            FULLSTACK ENGINEERING — EDITORIAL UI/UX — BRAND ARCHITECTURE —
            INTERACTIVE WEB — FULLSTACK ENGINEERING — EDITORIAL UI/UX —
          </motion.div>
          <motion.div
            style={{ x: marqueeRight }}
            className="mt-1 whitespace-nowrap font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.38)] will-change-transform"
          >
            REACT • PHP • MYSQL • TAILWIND • THREE.JS • FIGMA — REACT • PHP •
            MYSQL • TAILWIND • THREE.JS • FIGMA —
          </motion.div>
        </div>

        {/* 01. INTERACTIVE INDEX WORK SHOWCASE */}
        <section id="work" className="w-full max-w-6xl mx-auto px-5 md:px-10 py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-mono-editorial text-[11px] tracking-[0.2em] text-white/45 uppercase block mb-2">
                (01) SELECTED WORK
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
                Featured Projects
              </h2>
            </div>
            <p className="font-mono-editorial text-xs text-white/50 uppercase">
              TAP OR HOVER INDEX TO INSPECT
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* INTERACTIVE PROJECT LIST */}
            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {PROJECTS.map((proj) => {
                const isSelected = activeProject.id === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onMouseEnter={() => setActiveProject(proj)}
                    onClick={() => setActiveProject(proj)}
                    className="w-full text-left py-5 px-2 flex items-center justify-between gap-4 group transition-colors hover:bg-white/[0.02]"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className="font-mono-editorial text-xs transition-colors"
                        style={{ color: isSelected ? proj.accent : "rgba(255,255,255,0.4)" }}
                      >
                        {proj.id}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-xl sm:text-3xl font-bold transition-transform duration-300 ${
                            isSelected
                              ? "text-white translate-x-2"
                              : "text-white/65 group-hover:text-white"
                          }`}
                        >
                          {proj.title}
                        </h3>
                        <span className="block sm:hidden font-mono-editorial text-[10px] text-white/45 mt-1">
                          {proj.category} • {proj.stack}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline font-mono-editorial text-[11px] tracking-wider text-white/45 uppercase">
                        {proj.category}
                      </span>
                      <ArrowUpRight
                        size={18}
                        className={`transition-transform duration-300 ${
                          isSelected
                            ? "text-white translate-x-0.5 -translate-y-0.5"
                            : "text-white/30"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* LIVE PREVIEW STAGE CARD */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div
                style={{ background: activeProject.bg }}
                className="rounded-2xl border border-white/15 p-6 sm:p-8 min-h-[290px] flex flex-col justify-between transition-all duration-500"
              >
                <div className="flex items-center justify-between font-mono-editorial text-[11px] tracking-[0.18em] uppercase">
                  <span style={{ color: activeProject.accent }}>
                    ARCHIVE // {activeProject.id}
                  </span>
                  <span className="text-white/60">{activeProject.year}</span>
                </div>

                <div className="my-8">
                  <p
                    className="font-mono-editorial text-[11px] uppercase tracking-[0.16em] mb-2"
                    style={{ color: activeProject.accent }}
                  >
                    {activeProject.category}
                  </p>
                  <h4 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                    {activeProject.title}
                  </h4>
                </div>

                <div className="pt-4 border-t border-white/15 flex items-center justify-between font-mono-editorial text-xs text-white/80">
                  <span>{activeProject.stack}</span>
                  <span style={{ color: activeProject.accent }}>ACTIVE ●</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. ABOUT & CAPABILITIES */}
        <section
          id="about"
          className="w-full max-w-6xl mx-auto px-5 md:px-10 py-24 border-t border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono-editorial text-[11px] tracking-[0.2em] text-white/45 uppercase block mb-3">
                (02) PROFILE &amp; DISCIPLINE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                Engineering logic meets visual precision.
              </h2>

              <div className="mt-8 pt-6 border-t border-white/10 space-y-3 font-mono-editorial text-xs text-white/60">
                <div className="flex justify-between">
                  <span className="text-white/40">DEGREE</span>
                  <span className="text-white">S.T. Teknik Informatika</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">LOCATION</span>
                  <span className="text-white">Jakarta, Indonesia (UTC+7)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">AVAILABILITY</span>
                  <span className="text-white">Full-Time / Remote / Hybrid</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg text-white/80 leading-relaxed">
                Lulusan Sarjana Teknik Informatika (UHAMKA) dengan spesialisasi
                pada pengembangan aplikasi web{" "}
                <span className="text-white font-semibold">
                  Full-Stack (PHP, MySQL, React)
                </span>{" "}
                dan perancangan identitas visual{" "}
                <span className="text-white font-semibold">
                  (UI/UX &amp; Brand Design)
                </span>
                . Berfokus membangun sistem digital yang terstruktur, cepat, dan
                memiliki karakter tipografi yang kuat.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                {CAPABILITIES.map((group) => (
                  <div
                    key={group.index}
                    className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/25 transition-colors"
                  >
                    <span className="font-mono-editorial text-[11px] text-white/40 block mb-2">
                      {group.index}
                    </span>
                    <h3 className="font-display text-base font-bold text-white mb-4">
                      {group.title}
                    </h3>
                    <ul className="space-y-3">
                      {group.items.map((skill) => (
                        <li key={skill.label}>
                          <span className="block font-mono-editorial text-[10px] uppercase tracking-wider text-white/40">
                            {skill.label}
                          </span>
                          <span className="text-xs text-white/85 font-medium">
                            {skill.value}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 03. CREDENTIALS & EXPERIENCE */}
        <section
          id="credentials"
          className="w-full max-w-6xl mx-auto px-5 md:px-10 py-24 border-t border-white/10"
        >
          <div className="mb-12">
            <span className="font-mono-editorial text-[11px] tracking-[0.2em] text-white/45 uppercase block mb-3">
              (03) CREDENTIALS &amp; RECORD
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Certificates &amp; Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.title}
                className="p-6 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-editorial text-[10px] tracking-widest text-white/45 mb-5">
                    <span>{cert.tag}</span>
                    <span>{cert.year}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white leading-snug mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-white/55 mb-4">{cert.issuer}</p>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 04. CONTACT */}
        <section
          id="contact"
          className="w-full max-w-6xl mx-auto px-5 md:px-10 py-24 border-t border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <span className="font-mono-editorial text-[11px] tracking-[0.2em] text-white/45 uppercase block mb-3">
                (04) GET IN TOUCH
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight mb-8">
                Let’s build something remarkable.
              </h2>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center justify-between group hover:px-2 transition-all duration-300"
                  >
                    <span className="font-mono-editorial text-xs tracking-widest text-white/45 group-hover:text-white transition-colors">
                      {item.label}
                    </span>
                    <span className="flex items-center gap-2 text-sm text-white/85 group-hover:text-white">
                      {item.value}
                      <ArrowUpRight
                        size={15}
                        className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-end">
              <form
                onSubmit={handleFormSubmit}
                className="p-6 sm:p-8 rounded-xl bg-white/[0.02] border border-white/10 space-y-4"
              >
                <span className="font-mono-editorial text-[11px] tracking-[0.16em] text-white/50 uppercase block mb-2">
                  DIRECT INQUIRY
                </span>

                <input
                  type="text"
                  required
                  placeholder="Nama Anda / Perusahaan"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-lg bg-[#0e0e10] border border-white/15 text-sm text-white placeholder-white/35 focus:outline-none focus:border-white/50 transition-colors"
                />

                <input
                  type="email"
                  required
                  placeholder="Alamat Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-lg bg-[#0e0e10] border border-white/15 text-sm text-white placeholder-white/35 focus:outline-none focus:border-white/50 transition-colors"
                />

                <textarea
                  rows="4"
                  required
                  placeholder="Detail proyek, kolaborasi, atau tawaran posisi..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-lg bg-[#0e0e10] border border-white/15 text-sm text-white placeholder-white/35 focus:outline-none focus:border-white/50 transition-colors"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-white text-[#0e0e10] font-mono-editorial text-xs font-bold tracking-[0.16em] uppercase hover:bg-white/90 transition-colors"
                >
                  SEND MESSAGE
                </button>

                {formSent && (
                  <div className="pt-2 flex items-center gap-2 font-mono-editorial text-xs text-white/75">
                    <Check size={15} />
                    <span>Membuka aplikasi email Anda...</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="relative z-40 bg-[#0e0e10] w-full max-w-6xl mx-auto px-5 md:px-10 py-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-display text-[11px] font-bold tracking-[0.04em] text-white/50 uppercase">
        <span>ACHMAD FAQIHUDDIN</span>
        <span>JAKARTA, ID — ©2026</span>
      </footer>
    </div>
  );
}
