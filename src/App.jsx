import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionTemplate,
} from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import ParticleWorkCards from "./components/ParticleWorkCards";

const TRAIL_ITEMS = [
  {
    id: "01",
    title: "SPPG Dapur MBG",
    subtitle: "OPERATIONAL SYSTEM • PHP & MYSQL",
    tag: "WEB APP",
    localImg: "/projects/dapur-mbg.png",
    bg: "bg-[#1a3836]",
    fg: "text-[#d5f5ef]",
    accent: "bg-[#5eead4]",
    motif: "grid",
  },
  {
    id: "02",
    title: "NeoXS Creative",
    subtitle: "VISUAL IDENTITY & STUDIO DIRECTION",
    tag: "BRANDING",
    localImg: "/projects/neoxs.png",
    bg: "bg-[#c864a8]",
    fg: "text-[#140911]",
    accent: "bg-[#140911]",
    motif: "typo",
  },
  {
    id: "03",
    title: "LUMEA Depot",
    subtitle: "MARITIME CONTAINER LOGISTICS",
    tag: "PLATFORM",
    localImg: "/projects/lumea.png",
    bg: "bg-[#e2ddd0]",
    fg: "text-[#161616]",
    accent: "bg-[#161616]",
    motif: "arch",
  },
  {
    id: "04",
    title: "Fashionable",
    subtitle: "MODERN APPAREL STOREFRONT",
    tag: "COMMERCE",
    localImg: "/projects/fashionable.png",
    bg: "bg-[#b91c1c]",
    fg: "text-[#fff1f2]",
    accent: "bg-[#fecdd3]",
    motif: "stripe",
  },
  {
    id: "05",
    title: "Noctis Perfume",
    subtitle: "INTERACTIVE LUXURY FRAGRANCE",
    tag: "3D / UI",
    localImg: "/projects/noctis.png",
    bg: "bg-[#c98a36]",
    fg: "text-[#161008]",
    accent: "bg-[#161008]",
    motif: "orb",
  },
  {
    id: "06",
    title: "FQH Studio",
    subtitle: "STREETWEAR & GRAPHIC ARCHIVE",
    tag: "ARCHIVE",
    localImg: "/projects/fqh-studio.png",
    bg: "bg-[#25324b]",
    fg: "text-[#e2e8f0]",
    accent: "bg-[#93c5fd]",
    motif: "grid",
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
      { label: "Deployment", value: "Netlify, Vercel, Hostinger & GitHub" },
    ],
  },
  {
    index: "02",
    title: "Development & System Tools",
    items: [
      { label: "Version Control", value: "Git & GitHub" },
      { label: "Code Editor", value: "VS Code" },
      { label: "Local Server", value: "XAMPP" },
      { label: "API Testing", value: "Postman" },
      { label: "SysAdmin & Net", value: "Terminal / CLI, TCP/IP" },
    ],
  },
  {
    index: "03",
    title: "Design & Productivity Suite",
    items: [
      { label: "UI/UX & Visual", value: "Figma, Adobe Photoshop, Canva" },
      { label: "Brand & Apparel", value: "Visual Identity & Streetwear Graphics" },
      { label: "MS Office", value: "Excel (MOS Certified), Word, PowerPoint" },
      { label: "Data Tools", value: "Google Workspace (Sheets & Docs)" },
      { label: "Exploring", value: ".NET Framework" },
    ],
  },
];

const CERTIFICATES = [
  {
    year: "2025",
    tag: "ACADEMIC DEGREE",
    title: "Sarjana Teknik (S.T.) — Teknik Informatika",
    issuer: "Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA)",
    description:
      "Lulusan Teknik Informatika dengan spesialisasi pengembangan web full-stack, perancangan sistem informasi, dan desain antarmuka.",
  },
  {
    year: "2024",
    tag: "CERTIFIED",
    title: "Microsoft Office Specialist (MOS) — Excel® 2016",
    issuer: "Microsoft / Certiport",
    description:
      "Sertifikasi internasional resmi dari Microsoft untuk penguasaan tingkat lanjut pengolahan data, formula, dan analisis spreadsheet Excel.",
  },
  {
    year: "2024",
    tag: "SCORE: 630",
    title: "ITP TOEFL® Prediction Test",
    issuer: "Centre of Language Improvement",
    description:
      "Validasi kecakapan Bahasa Inggris profesional (Listening: 63, Structure & Written: 60, Reading: 66).",
  },
  {
    year: "2022 – 2025",
    tag: "EXPERIENCE",
    title: "Staf Tata Usaha (Pakelaring Resmi)",
    issuer: "MTs Imadun Najah",
    description:
      "Administrasi operasional sekolah dan pengelolaan data institusi (03 Januari 2022 – 30 Juni 2025) dengan predikat 'Baik'.",
  },
  {
    year: "2022",
    tag: "INTERNSHIP",
    title: "MBKM Praktek Kerja / Magang",
    issuer: "BPTI UHAMKA • Divisi Call Center & Layanan Informasi",
    description:
      "Pelaksanaan program Magang Kampus Merdeka di Badan Pengembangan Teknologi Informasi (BPTI) UHAMKA dengan predikat 'Sangat Memuaskan'.",
  },
  {
    year: "2021 – 2022",
    tag: "SEMINAR",
    title: "Webinar & Seminar Nasional",
    issuer: "Indosat Ooredoo Hutchison & LPKN Litera",
    description:
      "Peserta 'GWS Education & Learning Upgrade' (Indosat x UHAMKA) dan Seminar 'Understanding Human Learning & Managing 4.0' (LPKN).",
  },
];

const SOCIAL_LINKS = [
  {
    label: "WHATSAPP",
    value: "+62 859-3041-1943",
    href: "https://wa.me/6285930411943",
  },
  {
    label: "EMAIL",
    value: "faqihiqih@gmail.com",
    href: "mailto:faqihiqih@gmail.com",
  },
  {
    label: "LINKEDIN",
    value: "achmad-faqihuddin",
    href: "https://www.linkedin.com/in/achmad-faqihuddin-117336386/",
  },
  {
    label: "FASTWORK",
    value: "FQH Studio",
    href: "https://fastwork.id/user/fqh.qih",
  },
  {
    label: "GITHUB",
    value: "@faqihiqih-sys",
    href: "https://github.com/faqihiqih-sys",
  },
  {
    label: "INSTAGRAM",
    value: "@neoxs_creative",
    href: "https://www.instagram.com/neoxs_creative/",
  },
];

const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

function TrailCard({ item }) {
  const [hasLocalImg, setHasLocalImg] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{
        opacity: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
      }}
      style={{
        left: item.x,
        top: item.y,
        x: "-50%",
        y: "-50%",
      }}
      className={`absolute z-[15] pointer-events-none w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 overflow-hidden ${item.bg}`}
    >
      <div className="relative w-full h-full p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
        {item.motif === "typo" && (
          <div
            aria-hidden="true"
            className={`absolute -right-3 top-6 font-display text-5xl font-semibold tracking-tighter opacity-20 select-none leading-none ${item.fg}`}
          >
            {item.title}
            <br />
            {item.title}
          </div>
        )}
        {item.motif === "orb" && (
          <div
            aria-hidden="true"
            className={`absolute -right-6 -bottom-6 w-28 h-28 rounded-full opacity-20 ${item.accent}`}
          />
        )}
        {item.motif === "arch" && (
          <div
            aria-hidden="true"
            className={`absolute right-4 top-1/2 -translate-y-1/2 w-20 h-24 rounded-t-full opacity-15 ${item.accent}`}
          />
        )}
        {item.motif === "stripe" && (
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-5 flex gap-2 opacity-20"
          >
            <span className={`w-2 h-full ${item.accent}`} />
            <span className={`w-1 h-full ${item.accent}`} />
          </div>
        )}
        {item.motif === "grid" && (
          <div
            aria-hidden="true"
            className="absolute right-4 top-1/2 -translate-y-1/2 grid grid-cols-2 gap-1.5 opacity-20"
          >
            <span className={`w-7 h-7 ${item.accent}`} />
            <span className={`w-7 h-7 ${item.accent}`} />
            <span className={`w-7 h-7 ${item.accent}`} />
            <span className={`w-7 h-7 ${item.accent}`} />
          </div>
        )}

        <div className="relative z-10 flex items-center justify-between">
          <span
            className={`font-mono-editorial text-[10px] font-medium tracking-[0.18em] opacity-75 ${item.fg}`}
          >
            {item.id}
          </span>
          <span
            className={`font-mono-editorial text-[9px] font-medium tracking-[0.18em] uppercase opacity-75 ${item.fg}`}
          >
            {item.tag}
          </span>
        </div>

        <div className="relative z-10">
          <p
            className={`font-display text-xl sm:text-2xl font-medium leading-none tracking-tight ${item.fg}`}
          >
            {item.title}
          </p>
          <p
            className={`font-mono-editorial text-[9px] tracking-[0.12em] uppercase mt-2 opacity-75 ${item.fg}`}
          >
            {item.subtitle}
          </p>
        </div>
      </div>

      <img
        src={item.localImg}
        alt={item.title}
        onLoad={() => setHasLocalImg(true)}
        onError={() => setHasLocalImg(false)}
        className={`absolute inset-0 z-20 w-full h-full object-cover object-top transition-opacity duration-200 ${
          hasLocalImg ? "opacity-100" : "opacity-0"
        }`}
      />
    </motion.div>
  );
}

export default function App() {
  const [fillProgress, setFillProgress] = useState(-18);
  const [stage, setStage] = useState("filling");
  const [trail, setTrail] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  const heroTrackRef = useRef(null);
  const heroSurfaceRef = useRef(null);
  const lastPosRef = useRef({ x: -999, y: -999 });
  const indexRef = useRef(0);
  const idCounterRef = useRef(0);

  const isHeroReady = stage === "hero";

  // Track 185svh: selama scroll 0 -> 85svh, Hero tetap terkunci di layar (sticky)
  // sementara tirai diagonal #0b0b0c naik menyapu dari bawah ke atas
  const { scrollYProgress } = useScroll({
    target: heroTrackRef,
    offset: ["start start", "end end"],
  });

  // Hero tetap diam di tempat (hanya menyusut sangat tipis 1 -> 0.965 tanpa naik ke navbar)
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);
  const heroDimOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.42]);

  // Sudut miring diagonal tirai: kiri lebih tinggi (0px), kanan lebih rendah (115px), lalu melurus (0px) di puncak
  const slantPx = useTransform(scrollYProgress, [0, 0.82, 1], [115, 115, 0]);
  const curtainClipPath = useMotionTemplate`polygon(0px 0px, 100% ${slantPx}px, 100% 100%, 0px 100%)`;

  useEffect(() => {
    if (!isHeroReady) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isHeroReady]);

  useEffect(() => {
    let startTime = null;
    let rafId = null;
    let holdTimer = null;
    const fillDuration = 1100;

    const animateFill = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const raw = Math.min(1, elapsed / fillDuration);
      const eased =
        raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;

      setFillProgress(-18 + eased * 118);

      if (raw < 1) {
        rafId = requestAnimationFrame(animateFill);
      } else {
        setFillProgress(100);
        setStage("hold");
        holdTimer = setTimeout(() => {
          setStage("hero");
        }, 320);
      }
    };

    rafId = requestAnimationFrame(animateFill);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, []);

  const spawnTrailCard = useCallback((clientX, clientY) => {
    const surfaceEl = heroSurfaceRef.current;
    if (!surfaceEl) return;

    const rect = surfaceEl.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;

    const dx = localX - lastPosRef.current.x;
    const dy = localY - lastPosRef.current.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 125) return;

    lastPosRef.current = { x: localX, y: localY };
    const template = TRAIL_ITEMS[indexRef.current % TRAIL_ITEMS.length];
    indexRef.current += 1;
    idCounterRef.current += 1;

    const uid = idCounterRef.current;
    const newCard = {
      ...template,
      uid,
      x: localX,
      y: localY,
    };

    setTrail((prev) => [...prev.slice(-2), newCard]);

    setTimeout(() => {
      setTrail((prev) => prev.filter((item) => item.uid !== uid));
    }, 680);
  }, []);

  const handleHeroMouseMove = (e) => {
    if (!isHeroReady) return;
    spawnTrailCard(e.clientX, e.clientY);
  };

  const handleHeroTouchMove = (e) => {
    if (!isHeroReady || !e.touches[0]) return;
    spawnTrailCard(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry dari ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\nPesan:\n${formData.message}`
    );
    window.open(
      `mailto:faqihiqih@gmail.com?subject=${subject}&body=${body}`,
      "_blank"
    );
    setFormSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setFormSent(false), 4000);
  };

  const titleFillStyle =
    stage === "filling"
      ? {
          backgroundImage: `linear-gradient(90deg, #ffffff 0%, #ffffff ${fillProgress.toFixed(
            2
          )}%, rgba(255, 255, 255, 0.18) ${(fillProgress + 18).toFixed(
            2
          )}%, rgba(255, 255, 255, 0.18) 100%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
        }
      : { color: "#ffffff" };

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white selection:bg-white selection:text-[#0b0b0c]">
      {/* MINIMALIST EDITORIAL NAVBAR */}
      <motion.header
        initial={{ opacity: 0, y: -8 }}
        animate={isHeroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: 0.65, delay: 0.06, ease: EDITORIAL_EASE }}
        className="fixed top-0 inset-x-0 z-40 px-6 md:px-10 py-6 grid grid-cols-3 items-center mix-blend-difference"
      >
        <a
          href="#home"
          className="justify-self-start font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.03em] text-white uppercase hover:opacity-70 transition-opacity"
        >
          ACHMAD FAQIHUDDIN
        </a>

        <nav className="justify-self-center flex items-center gap-5 sm:gap-8 font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.03em] text-white uppercase">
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

        <span className="justify-self-end hidden sm:inline-block font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.02em] text-white">
          ©2026
        </span>
      </motion.header>

      {/* PINNED STICKY HERO TRACK (185svh: terkunci penuh selama sapuan tirai diagonal) */}
      <div ref={heroTrackRef} id="home" className="relative w-full h-[185svh]">
        <section
          ref={heroSurfaceRef}
          onMouseMove={handleHeroMouseMove}
          onTouchMove={handleHeroTouchMove}
          className="sticky top-0 w-full h-[100svh] overflow-hidden select-none hero-studio-surface"
        >
          <motion.div
            style={isHeroReady ? { scale: heroScale } : undefined}
            className="relative w-full h-full will-change-transform"
          >
            <AnimatePresence>
              {trail.map((item) => (
                <TrailCard key={item.uid} item={item} />
              ))}
            </AnimatePresence>

            <div className="absolute inset-0 z-20 flex items-center justify-center px-4 pt-3 pointer-events-none">
              <motion.h1
                initial={{ scale: 0.62 }}
                animate={{ scale: isHeroReady ? 1 : 0.62 }}
                transition={{
                  duration: 0.78,
                  ease: EDITORIAL_EASE,
                }}
                style={titleFillStyle}
                className="font-display font-medium text-[clamp(2.35rem,9.5vw,10.8rem)] leading-[0.95] tracking-[-0.035em] whitespace-nowrap text-center will-change-transform"
              >
                Achmad Faqihuddin
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={
                isHeroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
              }
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="absolute bottom-10 md:bottom-14 inset-x-0 z-10 px-4 pointer-events-none text-center"
            >
              <p className="max-w-[490px] mx-auto font-display text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.015em] text-white/95 leading-[1.38]">
                JAKARTA-BASED FULLSTACK DEVELOPER &amp; CREATIVE DESIGNER
                <br className="hidden sm:inline" /> FOCUSING ON WEB SYSTEMS,
                UI/UX &amp; BRAND IDENTITY IN
                <br className="hidden sm:inline" /> EXPRESSIVE FORMS.
              </p>
            </motion.div>
          </motion.div>

          {/* Lapisan peredup halus saat tirai diagonal naik menutupi Hero */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: heroDimOpacity }}
            className="absolute inset-0 z-25 bg-black pointer-events-none"
          />
        </section>
      </div>

      {/* DIAGONAL SLANTED CURTAIN WIPE CONTENT (Menyapu naik di atas Hero yang diam) */}
      <motion.main
        style={{ clipPath: curtainClipPath }}
        className="relative z-30 -mt-[85svh] bg-[#0b0b0c] pt-24 will-change-[clip-path]"
      >
        {/* Garis batas diagonal 1px presisi mengikuti tepi atas tirai */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 inset-x-0 w-full h-[120px] z-40"
        >
          <motion.line
            x1="0"
            y1="1"
            x2="1000"
            y2={slantPx}
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* 01. WORK SHOWCASE (PARTICLE CARDS) */}
        <motion.div
          id="work"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="relative z-10"
        >
          <ParticleWorkCards />
        </motion.div>

        {/* 02. ABOUT & CAPABILITIES */}
        <section
          id="about"
          className="w-full max-w-6xl mx-auto px-5 md:px-10 py-24 border-t border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="lg:col-span-5"
            >
              <span className="font-mono-editorial text-[11px] tracking-[0.2em] text-white/45 uppercase block mb-3">
                (02) PROFILE &amp; DISCIPLINE
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-base sm:text-lg text-white/80 leading-relaxed font-normal">
                Lulusan Sarjana Teknik Informatika (UHAMKA) dengan spesialisasi
                pada pengembangan aplikasi web{" "}
                <span className="text-white font-medium">
                  Full-Stack (PHP, MySQL, React)
                </span>{" "}
                dan perancangan identitas visual{" "}
                <span className="text-white font-medium">
                  (UI/UX &amp; Brand Design)
                </span>
                . Berfokus membangun sistem digital yang terstruktur, cepat, dan
                memiliki karakter visual yang kuat.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                {CAPABILITIES.map((group, idx) => (
                  <motion.div
                    key={group.index}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1 + idx * 0.07,
                      ease: EDITORIAL_EASE,
                    }}
                    className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/25 transition-colors"
                  >
                    <span className="font-mono-editorial text-[11px] text-white/40 block mb-2">
                      {group.index}
                    </span>
                    <h3 className="font-display text-base font-semibold text-white mb-4">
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
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 03. CREDENTIALS & EXPERIENCE */}
        <section
          id="credentials"
          className="w-full max-w-6xl mx-auto px-5 md:px-10 py-24 border-t border-white/10"
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="mb-12"
          >
            <span className="font-mono-editorial text-[11px] tracking-[0.2em] text-white/45 uppercase block mb-3">
              (03) CREDENTIALS &amp; RECORD
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Certificates &amp; Experience
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATES.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="p-6 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/25 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-editorial text-[10px] tracking-widest text-white/45 mb-5">
                    <span>{cert.tag}</span>
                    <span>{cert.year}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white leading-snug mb-1.5">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-white/55 mb-4">{cert.issuer}</p>
                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 04. CONTACT SECTION */}
        <section
          id="contact"
          className="w-full max-w-6xl mx-auto px-5 md:px-10 py-24 border-t border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="lg:col-span-6"
            >
              <span className="font-mono-editorial text-[11px] tracking-[0.2em] text-white/45 uppercase block mb-3">
                (04) GET IN TOUCH
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-tight mb-8">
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EDITORIAL_EASE }}
              className="lg:col-span-6 flex flex-col justify-end"
            >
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
                  className="w-full px-4 py-3.5 rounded-lg bg-[#0b0b0c] border border-white/15 text-sm text-white placeholder-white/35 focus:outline-none focus:border-white/50 transition-colors"
                />

                <input
                  type="email"
                  required
                  placeholder="Alamat Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-lg bg-[#0b0b0c] border border-white/15 text-sm text-white placeholder-white/35 focus:outline-none focus:border-white/50 transition-colors"
                />

                <textarea
                  rows="4"
                  required
                  placeholder="Detail proyek, kolaborasi, atau tawaran posisi..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3.5 rounded-lg bg-[#0b0b0c] border border-white/15 text-sm text-white placeholder-white/35 focus:outline-none focus:border-white/50 transition-colors"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-white text-[#0b0b0c] font-mono-editorial text-xs font-semibold tracking-[0.16em] uppercase hover:bg-white/90 transition-colors"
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
            </motion.div>
          </div>
        </section>
      </motion.main>

      {/* MINIMALIST EDITORIAL FOOTER */}
      <footer className="relative z-30 bg-[#0b0b0c] w-full max-w-6xl mx-auto px-5 md:px-10 py-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-display text-[11px] font-semibold tracking-[0.04em] text-white/50 uppercase">
        <span>ACHMAD FAQIHUDDIN</span>
        <span>JAKARTA, ID — ©2026</span>
      </footer>
    </div>
  );
}