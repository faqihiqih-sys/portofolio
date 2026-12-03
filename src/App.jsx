import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, RotateCw, Sparkles, Check } from "lucide-react";

const PROJECTS = [
  {
    id: "01",
    code: "SYS // MBG-01",
    title: "SPPG DAPUR MBG",
    category: "OPERATIONAL SYSTEM",
    year: "2026",
    stack: ["PHP", "MySQL", "Chart Analytics", "PDF/Excel Export"],
    summary:
      "Sistem kendali operasional dapur skala besar dengan dashboard monitoring harian, manajemen relawan, dan ekspor laporan otomatis.",
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.28)",
    bg: "linear-gradient(145deg, #0f2927 0%, #091313 55%, #060909 100%)",
  },
  {
    id: "02",
    code: "STD // NXS-02",
    title: "NEOXS CREATIVE",
    category: "DIGITAL STUDIO & BRAND",
    year: "2026",
    stack: ["React", "Tailwind CSS", "Brand System", "UI/UX"],
    summary:
      "Platform identitas studio kreatif independen untuk layanan pengembangan web full-stack, desain antarmuka, dan sistem visual.",
    accent: "#f472b6",
    glow: "rgba(244, 114, 182, 0.28)",
    bg: "linear-gradient(145deg, #2b1122 0%, #140910 55%, #090608 100%)",
  },
  {
    id: "03",
    code: "LOG // LUM-03",
    title: "LUMEA DEPOT",
    category: "CONTAINER LOGISTICS",
    year: "2025",
    stack: ["Vite", "GSAP Motion", "Lenis Scroll", "UI Architecture"],
    summary:
      "Situs korporat logistik depo kontainer maritim dengan koreografi scroll sinematik dan visualisasi alur penyimpanan.",
    accent: "#fbbf24",
    glow: "rgba(251, 191, 36, 0.26)",
    bg: "linear-gradient(145deg, #2a1d09 0%, #140f07 55%, #090705 100%)",
  },
  {
    id: "04",
    code: "LUX // NCT-04",
    title: "NOCTIS PERFUME",
    category: "INTERACTIVE FRAGRANCE",
    year: "2026",
    stack: ["Interactive Web", "Motion Choreography", "Dark Luxury UI"],
    summary:
      "Pengalaman etalase parfum mewah interaktif dengan transisi berlapis dan tipografi editorial berkarakter.",
    accent: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.28)",
    bg: "linear-gradient(145deg, #1f143d 0%, #100b1f 55%, #07060d 100%)",
  },
  {
    id: "05",
    code: "ARC // FQH-05",
    title: "FQH STUDIO 3D",
    category: "3D APPAREL SHOWCASE",
    year: "2026",
    stack: ["Three.js", "Vite", "3D Clothing Rack", "Streetwear"],
    summary:
      "Etalase digital UMKM streetwear dengan rak pakaian 3D interaktif, partikel kustom, dan estetika monokrom kontras tinggi.",
    accent: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.28)",
    bg: "linear-gradient(145deg, #10233f 0%, #091220 55%, #060910 100%)",
  },
];

const MANIFESTO_WORDS = [
  "MERANCANG",
  "SISTEM",
  "WEB",
  "PRESISI",
  "DENGAN",
  "EKSPLORASI",
  "TIPOGRAFI",
  "DAN",
  "INTERAKSI",
  "BERKARAKTER.",
];

const CREDENTIALS = [
  {
    tag: "2025 // DEGREE",
    title: "S.T. Teknik Informatika",
    place: "Universitas Muhammadiyah Prof. DR. HAMKA",
    detail: "Rekayasa Perangkat Lunak, Sistem Informasi & UI/UX",
    span: "md:col-span-7",
  },
  {
    tag: "2024 // CERTIFIED",
    title: "MOS Excel® Specialist",
    place: "Microsoft / Certiport",
    detail: "Sertifikasi Internasional Analisis Data & Spreadsheet",
    span: "md:col-span-5",
  },
  {
    tag: "2022–2025 // RECORD",
    title: "Staf Administrasi & Tata Usaha",
    place: "MTs Imadun Najah",
    detail: "Pengelolaan Data Institusi & Operasional",
    span: "md:col-span-5",
  },
  {
    tag: "2022 // MBKM",
    title: "IT Call Center & Layanan Informasi",
    place: "BPTI UHAMKA",
    detail: "Magang Kampus Merdeka — Predikat Sangat Memuaskan",
    span: "md:col-span-7",
  },
];

const SOCIALS = [
  { label: "WHATSAPP", value: "+62 859-3041-1943", href: "https://wa.me/6285930411943" },
  { label: "EMAIL", value: "faqihiqih@gmail.com", href: "mailto:faqihiqih@gmail.com" },
  { label: "GITHUB", value: "@faqihiqih-sys", href: "https://github.com/faqihiqih-sys" },
  { label: "LINKEDIN", value: "achmad-faqihuddin", href: "https://www.linkedin.com/in/achmad-faqihuddin-117336386/" },
  { label: "FASTWORK", value: "FQH Studio", href: "https://fastwork.id/user/fqh.qih" },
  { label: "INSTAGRAM", value: "@neoxs_creative", href: "https://www.instagram.com/neoxs_creative/" },
];

function DeckCard({ project, index, total, progress }) {
  const [flipped, setFlipped] = useState(false);

  const step = 1 / total;
  const start = index * step;
  const end = start + step;

  // Kartu muncul dari tumpukan bawah, tegak di tengah, lalu terlempar miring 3D ke atas
  const y = useTransform(
    progress,
    [Math.max(0, start - step), start, end, Math.min(1, end + step)],
    [260, index * 10, -340, -520]
  );
  const scale = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [0.86, 1 - index * 0.015, 0.88]
  );
  const rotateZ = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [index % 2 === 0 ? 5 : -5, 0, index % 2 === 0 ? -11 : 11]
  );
  const rotateX = useTransform(
    progress,
    [Math.max(0, start - step), start, end],
    [16, 0, -18]
  );
  const opacity = useTransform(
    progress,
    [Math.max(0, start - step * 1.1), start, end - step * 0.15, end],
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
        style={{ boxShadow: `0 25px 70px -15px ${project.glow}` }}
        className="relative w-full max-w-2xl h-[430px] sm:h-[460px] rounded-3xl preserve-3d"
      >
        {/* SISI DEPAN KARTU */}
        <div
          style={{ background: project.bg }}
          className="absolute inset-0 backface-hidden rounded-3xl border border-white/20 p-6 sm:p-10 flex flex-col justify-between overflow-hidden"
        >
          {/* ORNAMEN LINGKARAN CAHAYA */}
          <div
            style={{ background: project.accent }}
            className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20"
          />

          <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] uppercase">
            <span style={{ color: project.accent }}>{project.code}</span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-white/80">
              {project.year}
            </span>
          </div>

          <div className="my-auto py-4">
            <span
              className="font-mono-tech text-[11px] tracking-[0.22em] uppercase block mb-2"
              style={{ color: project.accent }}
            >
              {project.category}
            </span>
            <h3 className="font-brutal font-extrabold text-3xl sm:text-5xl uppercase text-white leading-[0.96] mb-4">
              {project.title}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-black/40 border border-white/10 font-mono-tech text-[10px] text-white/75"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-white/65 uppercase">
            <span>CARD {project.id} / 05</span>
            <span className="inline-flex items-center gap-1.5 text-white">
              <RotateCw size={13} style={{ color: project.accent }} /> TAP TO FLIP
            </span>
          </div>
        </div>

        {/* SISI BELAKANG KARTU (3D FLIP) */}
        <div
          style={{
            background: project.bg,
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 backface-hidden rounded-3xl border border-white/25 p-6 sm:p-10 flex flex-col justify-between"
        >
          <div className="flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] uppercase">
            <span style={{ color: project.accent }}>ARCHITECTURE SPEC</span>
            <span className="text-white/60">#{project.id}</span>
          </div>

          <div className="my-auto">
            <h4 className="font-brutal font-bold text-2xl sm:text-3xl text-white uppercase mb-4">
              {project.title}
            </h4>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-6">
              {project.summary}
            </p>
            <a
              href="#contact"
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: project.accent }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[#060608] font-mono-tech text-xs font-bold tracking-[0.14em] uppercase"
            >
              INQUIRE PROJECT <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="pt-4 border-t border-white/15 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-white/60 uppercase">
            <span>FQH STUDIO ARCHIVE</span>
            <span className="inline-flex items-center gap-1.5 text-white">
              <RotateCw size={13} /> TAP TO RETURN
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
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  const scale = useTransform(progress, [start, end], [0.96, 1]);

  return (
    <motion.span
      style={{ opacity, scale }}
      className="inline-block mr-[0.26em] will-change-transform"
    >
      {word}
    </motion.span>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const heroRef = useRef(null);
  const deckRef = useRef(null);
  const manifestoRef = useRef(null);

  // 1. BRUTALIST COUNTER PRELOADER (000 -> 100%)
  useEffect(() => {
    document.body.style.overflow = "hidden";
    let n = 0;
    const interval = setInterval(() => {
      n += Math.floor(Math.random() * 16) + 8;
      if (n >= 100) {
        setCount(100);
        clearInterval(interval);
        setTimeout(() => {
          setLoaded(true);
          document.body.style.overflow = "";
        }, 300);
      } else {
        setCount(n);
      }
    }, 45);
    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  // 2. HERO HORIZON SPLIT SCROLL
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 160, damping: 26 });
  const topLineX = useTransform(smoothHero, [0, 1], ["0%", "-24%"]);
  const bottomLineX = useTransform(smoothHero, [0, 1], ["0%", "24%"]);
  const heroFade = useTransform(smoothHero, [0, 0.85], [1, 0]);
  const heroScale = useTransform(smoothHero, [0, 1], [1, 1.15]);

  // 3. 3D STICKY CARD DECK SCROLL
  const { scrollYProgress: deckScroll } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const smoothDeck = useSpring(deckScroll, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  // 4. MANIFESTO SCRUB
  const { scrollYProgress: manifestoScroll } = useScroll({
    target: manifestoRef,
    offset: ["start 78%", "end 38%"],
  });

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
    <div className="min-h-screen bg-[#060608] text-white selection:bg-teal-300 selection:text-[#060608]">
      {/* SPLIT SHUTTER PRELOADER */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="loader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between"
          >
            <motion.div
              exit={{ y: "-100%" }}
              transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
              className="w-full h-1/2 bg-[#040406] border-b border-white/15 px-5 pt-6 flex justify-between items-start"
            >
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-white/50 uppercase">
                FQH // ARCHIVE INIT
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.22em] text-teal-300">
                JKT — 2026
              </span>
            </motion.div>
            <motion.div
              exit={{ y: "100%" }}
              transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
              className="w-full h-1/2 bg-[#040406] px-5 pb-8 flex justify-between items-end"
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

      {/* FLOATING CAPSULE NAVBAR */}
      <header className="fixed top-4 inset-x-0 z-50 px-3 flex justify-center pointer-events-none">
        <nav className="pointer-events-auto flex items-center gap-4 sm:gap-7 px-4 sm:px-6 py-2.5 rounded-full bg-[#0d0d12]/85 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase">
          <a href="#home" className="font-bold text-teal-300">
            FAQIH.
          </a>
          <a href="#work" className="text-white/70 hover:text-white transition-colors">
            DECK
          </a>
          <a href="#about" className="text-white/70 hover:text-white transition-colors">
            ABOUT
          </a>
          <a href="#contact" className="text-white/70 hover:text-white transition-colors">
            CONTACT
          </a>
        </nav>
      </header>

      {/* 1. HERO: RESPONSIVE SPLIT-HORIZON TYPOGRAPHY */}
      <section
        ref={heroRef}
        id="home"
        className="relative w-full h-[100svh] overflow-hidden architectural-grid flex flex-col justify-between px-4 sm:px-10 pt-20 pb-8"
      >
        <div className="flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-white/45 uppercase">
          <span>[00] FULLSTACK &amp; UI/UX</span>
          <span>6.2088° S, 106.8456° E</span>
        </div>

        <motion.div
          style={{ opacity: heroFade, scale: heroScale }}
          className="my-auto text-center will-change-transform"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-300/30 bg-teal-300/10 font-mono-tech text-[10px] tracking-[0.2em] text-teal-300 uppercase mb-5">
            <Sparkles size={12} /> PORTFOLIO ARCHIVE 2026
          </div>

          <div className="overflow-hidden">
            <motion.h1
              style={{ x: topLineX }}
              className="font-brutal font-extrabold text-[clamp(2.5rem,12vw,10.5rem)] leading-[0.9] uppercase text-white"
            >
              ACHMAD
            </motion.h1>
          </div>

          <div className="my-2 sm:my-3 flex items-center justify-center gap-3 max-w-4xl mx-auto">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-teal-300/60 to-white/30" />
            <span className="font-mono-tech text-[9px] sm:text-[11px] tracking-[0.24em] text-white/60 uppercase">
              JAKARTA — INDONESIA
            </span>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-teal-300/60 to-white/30" />
          </div>

          <div className="overflow-hidden">
            <motion.p
              style={{ x: bottomLineX }}
              className="font-brutal font-extrabold text-[clamp(1.75rem,8.4vw,7.8rem)] leading-[0.94] uppercase text-stroke-white"
            >
              FAQIHUDDIN
            </motion.p>
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-white/55 uppercase">
          <span>WEB SYSTEMS • BRAND IDENTITY • 3D</span>
          <span className="text-teal-300">SCROLL TO DEAL 3D DECK ↓</span>
        </div>
      </section>

      {/* 2. PINNED 3D CARD DECK (420SVH STICKY STAGE) */}
      <section ref={deckRef} id="work" className="relative w-full h-[420svh] bg-[#060608]">
        <div className="sticky top-0 w-full h-[100svh] overflow-hidden architectural-grid flex flex-col justify-between py-20">
          <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex items-end justify-between">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-teal-300 uppercase block mb-1">
                (01) INTERACTIVE 3D ARCHIVE
              </span>
              <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase text-white">
                SELECTED WORK
              </h2>
            </div>
            <span className="font-mono-tech text-[10px] sm:text-xs text-white/50 uppercase">
              SCROLL / TAP CARD
            </span>
          </div>

          {/* 3D CARD STAGE */}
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

          <div className="text-center font-mono-tech text-[10px] tracking-[0.2em] text-white/40 uppercase">
            KEEP SCROLLING TO CYCLE ALL 05 CARDS
          </div>
        </div>
      </section>

      {/* 3. SCRUBBED MANIFESTO (RESPONSIVE FIT) */}
      <section
        ref={manifestoRef}
        id="about"
        className="relative z-20 bg-[#08080b] border-y border-white/10 py-24 sm:py-32 px-5 sm:px-10"
      >
        <div className="max-w-5xl mx-auto">
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-teal-300 uppercase block mb-6">
            (02) PHILOSOPHY &amp; DISCIPLINE
          </span>
          <p className="font-brutal font-extrabold text-[clamp(1.65rem,5.2vw,3.85rem)] uppercase leading-[1.12] text-white break-words">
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

          {/* ASYMMETRIC CREDENTIALS BENTO */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-4">
            {CREDENTIALS.map((item) => (
              <div
                key={item.title}
                className={`${item.span} p-6 rounded-2xl bg-[#0d0d12] border border-white/10 hover:border-teal-300/40 transition-colors`}
              >
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-teal-300 block mb-2">
                  {item.tag}
                </span>
                <h3 className="font-brutal font-bold text-xl text-white mb-1">
                  {item.title}
                </h3>
                <p className="font-mono-tech text-xs text-white/50 mb-2">{item.place}</p>
                <p className="text-sm text-white/75">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONTACT & FOOTER */}
      <footer
        id="contact"
        className="relative z-20 bg-[#060608] pt-20 pb-10 px-5 sm:px-10 overflow-hidden"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-teal-300 uppercase block mb-2">
              (03) DIRECT CHANNEL
            </span>
            <h2 className="font-brutal font-extrabold text-3xl sm:text-5xl uppercase text-white leading-[0.98] mb-7">
              LET&apos;S BUILD SOMETHING ICONIC.
            </h2>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 flex items-center justify-between hover:px-2 transition-all"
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
              className="p-6 rounded-2xl bg-[#0d0d12] border border-white/15 space-y-3.5"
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
                className="w-full px-4 py-3 rounded-xl bg-[#060608] border border-white/15 text-sm text-white focus:outline-none focus:border-teal-300"
              />
              <input
                type="email"
                required
                placeholder="Email Anda"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#060608] border border-white/15 text-sm text-white focus:outline-none focus:border-teal-300"
              />
              <textarea
                rows="3"
                required
                placeholder="Detail proyek atau kolaborasi..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#060608] border border-white/15 text-sm text-white focus:outline-none focus:border-teal-300"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-teal-300 text-[#060608] font-mono-tech text-xs font-bold tracking-[0.16em] uppercase hover:bg-teal-200 transition-colors"
              >
                DISPATCH MESSAGE
              </button>
              {sent && (
                <p className="flex items-center gap-2 font-mono-tech text-xs text-teal-300">
                  <Check size={14} /> Membuka aplikasi email...
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="max-w-5xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-white/45 uppercase">
          <span>ACHMAD FAQIHUDDIN</span>
          <span>JAKARTA, ID — ©2026</span>
        </div>
      </footer>
    </div>
  );
}
