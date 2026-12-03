import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const PROJECTS = [
  {
    id: "01",
    title: "SPPG DAPUR MBG",
    role: "OPERATIONAL SYSTEM • PHP / MYSQL",
    year: "2026",
    desc: "Sistem manajemen operasional dapur skala besar dengan dashboard analitik real-time dan ekspor laporan terformat.",
    accent: "#2dd4bf",
    surface: "radial-gradient(circle at 80% 20%, #134e4a 0%, #091514 70%)",
  },
  {
    id: "02",
    title: "NEOXS CREATIVE",
    role: "STUDIO & BRAND ARCHITECTURE",
    year: "2026",
    desc: "Identitas visual, arahan kreatif digital, dan sistem antarmuka web modern untuk agensi kreatif independen.",
    accent: "#f472b6",
    surface: "radial-gradient(circle at 20% 80%, #50173a 0%, #12080e 70%)",
  },
  {
    id: "03",
    title: "LUMEA DEPOT",
    role: "MARITIME CONTAINER LOGISTICS",
    year: "2025",
    desc: "Platform logistik depo kontainer maritim dengan animasi scroll sinematik dan pelacakan inventaris terpadu.",
    accent: "#fbbf24",
    surface: "radial-gradient(circle at 80% 70%, #452c0c 0%, #120d06 70%)",
  },
  {
    id: "04",
    title: "NOCTIS PERFUME",
    role: "INTERACTIVE LUXURY EXPERIENCE",
    year: "2026",
    desc: "Eksplorasi produk parfum mewah berbasis web interaktif dengan koreografi scroll presisi dan atmosfer gelap.",
    accent: "#a78bfa",
    surface: "radial-gradient(circle at 30% 20%, #2e1d59 0%, #0c0914 70%)",
  },
  {
    id: "05",
    title: "FQH STUDIO",
    role: "3D STREETWEAR & ARCHIVE",
    year: "2026",
    desc: "Etalase streetwear interaktif dengan rak pakaian 3D Three.js, tipografi gothic-modern, dan katalog digital.",
    accent: "#60a5fa",
    surface: "radial-gradient(circle at 75% 30%, #17335c 0%, #080d17 70%)",
  },
];

const MANIFESTO_WORDS = [
  "MEMBANGUN",
  "SISTEM",
  "DIGITAL",
  "PRESISI",
  "YANG",
  "MENYATUKAN",
  "LOGIKA",
  "REKAYASA",
  "DAN",
  "KARAKTER",
  "TIPOGRAFI",
  "EKSPERIMENTAL.",
];

const CREDENTIALS = [
  {
    code: "DEG // 2025",
    title: "S.T. Teknik Informatika",
    org: "Universitas Muhammadiyah Prof. DR. HAMKA",
    note: "Full-Stack Web Engineering, Sistem Informasi & UI/UX",
  },
  {
    code: "MOS // 2024",
    title: "Microsoft Office Specialist — Excel®",
    org: "Microsoft / Certiport",
    note: "Sertifikasi Internasional Analisis Data & Otomasi",
  },
  {
    code: "EXP // 2022–2025",
    title: "Staf Administrasi & Tata Usaha",
    org: "MTs Imadun Najah",
    note: "Manajemen Data Operasional & Administrasi Institusi",
  },
  {
    code: "MBKM // 2022",
    title: "IT Call Center & Layanan Informasi",
    org: "BPTI UHAMKA",
    note: "Magang Kampus Merdeka — Predikat Sangat Memuaskan",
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

function ScrubWord({ word, index, total, progress }) {
  const start = index / total;
  const end = Math.min(1, start + 1 / total + 0.08);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const y = useTransform(progress, [start, end], [10, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block mr-[0.28em] will-change-transform"
    >
      {word}
    </motion.span>
  );
}

function EditorialProjectRow({ project, index }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const cardScale = useTransform(smooth, [0, 0.45, 1], [0.9, 1, 0.96]);
  const numberX = useTransform(smooth, [0, 1], [40, -40]);

  return (
    <motion.article
      ref={rowRef}
      style={{ scale: cardScale, background: project.surface }}
      className="relative rounded-3xl border border-white/15 overflow-hidden p-6 sm:p-12 min-h-[68svh] flex flex-col justify-between will-change-transform"
    >
      {/* GIANT PARALLAX INDEX NUMBER */}
      <motion.span
        style={{ x: numberX, color: project.accent }}
        className="pointer-events-none select-none absolute -right-4 -bottom-10 font-brutal font-extrabold text-[11rem] sm:text-[18rem] leading-none opacity-15"
      >
        {project.id}
      </motion.span>

      <div className="relative z-10 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.2em] uppercase">
        <span style={{ color: project.accent }}>
          PROJECT // {project.id}
        </span>
        <span className="px-3 py-1 rounded-full border border-white/15 text-white/75">
          {project.year}
        </span>
      </div>

      <div className="relative z-10 my-10 max-w-3xl">
        <p
          className="font-mono-tech text-xs tracking-[0.18em] uppercase mb-3"
          style={{ color: project.accent }}
        >
          {project.role}
        </p>
        <h3 className="font-brutal font-extrabold text-4xl sm:text-7xl uppercase text-white leading-[0.94] mb-5">
          {project.title}
        </h3>
        <p className="text-sm sm:text-lg text-white/75 max-w-xl leading-relaxed">
          {project.desc}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-5 border-t border-white/15">
        <span className="font-mono-tech text-[11px] tracking-[0.16em] text-white/55 uppercase">
          CASE ARCHIVE #{index + 1}
        </span>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.15em] text-white hover:opacity-70 transition-opacity"
        >
          REQUEST DEMO <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.article>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const stageRef = useRef(null);
  const manifestoRef = useRef(null);
  const footerRef = useRef(null);

  // 1. BRUTALIST COUNTER PRELOADER (0 -> 100%)
  useEffect(() => {
    document.body.style.overflow = "hidden";
    let current = 0;
    const timer = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 7;
      if (current >= 100) {
        current = 100;
        setCount(100);
        clearInterval(timer);
        setTimeout(() => {
          setLoaded(true);
          document.body.style.overflow = "";
        }, 320);
      } else {
        setCount(current);
      }
    }, 45);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "";
    };
  }, []);

  // 2. SCROLL ZOOM-THROUGH HERO STAGE
  const { scrollYProgress: stageProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const smoothStage = useSpring(stageProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.25,
  });

  const heroScale = useTransform(smoothStage, [0, 0.65], [1, 3.6]);
  const heroOpacity = useTransform(smoothStage, [0.35, 0.62], [1, 0]);
  const layer2Scale = useTransform(smoothStage, [0.42, 0.85], [0.82, 1]);
  const layer2Opacity = useTransform(smoothStage, [0.42, 0.68], [0, 1]);

  // 3. MANIFESTO WORD-BY-WORD SCRUB
  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 75%", "end 35%"],
  });

  // 4. GIANT FOOTER WORDMARK SCROLL SHIFT
  const { scrollYProgress: footerProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const footerX = useTransform(footerProgress, [0, 1], ["-14%", "0%"]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry — ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.open(`mailto:faqihiqih@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-white selection:bg-white selection:text-[#08080a]">
      {/* SPLIT-CURTAIN COUNTER PRELOADER */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="preloader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-[100] pointer-events-auto flex flex-col justify-between"
          >
            {/* TOP SHUTTER */}
            <motion.div
              exit={{ y: "-100%" }}
              transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
              className="w-full h-1/2 bg-[#050507] border-b border-white/15 px-6 pt-6 flex items-start justify-between"
            >
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-white/50 uppercase">
                ACHMAD FAQIHUDDIN // SYSTEM BOOT
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-white/50">
                JKT — 2026
              </span>
            </motion.div>

            {/* BOTTOM SHUTTER WITH GIANT COUNTER */}
            <motion.div
              exit={{ y: "100%" }}
              transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
              className="w-full h-1/2 bg-[#050507] px-6 pb-8 flex items-end justify-between"
            >
              <div className="w-40 sm:w-64 h-[2px] bg-white/15 overflow-hidden">
                <div
                  style={{ width: `${count}%` }}
                  className="h-full bg-white transition-all duration-75"
                />
              </div>
              <span className="font-brutal font-extrabold text-6xl sm:text-9xl leading-none tracking-tighter text-white">
                {String(count).padStart(3, "0")}%
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING MINIMAL DOCK NAVBAR */}
      <header className="fixed top-4 inset-x-0 z-50 px-4 flex justify-center pointer-events-none">
        <nav className="pointer-events-auto flex items-center gap-5 sm:gap-8 px-5 py-2.5 rounded-full bg-[#111115]/85 backdrop-blur-md border border-white/15 font-mono-tech text-[11px] tracking-[0.16em] uppercase">
          <a href="#home" className="font-bold text-white">
            FAQIH.
          </a>
          <a href="#work" className="text-white/65 hover:text-white transition-colors">
            WORK
          </a>
          <a href="#manifesto" className="text-white/65 hover:text-white transition-colors">
            PROFILE
          </a>
          <a href="#contact" className="text-white/65 hover:text-white transition-colors">
            CONTACT
          </a>
        </nav>
      </header>

      {/* 1. PINNED SCROLL ZOOM-THROUGH HERO (240SVH) */}
      <div ref={stageRef} id="home" className="relative w-full h-[230svh]">
        <section className="sticky top-0 w-full h-[100svh] overflow-hidden noise-overlay flex items-center justify-center">
          {/* LAYER 1: GIANT TYPOGRAPHY THAT ZOOMS THROUGH VIEWPORT */}
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity }}
            className="relative z-20 text-center px-4 will-change-transform pointer-events-none"
          >
            <p className="font-mono-tech text-[10px] sm:text-xs tracking-[0.28em] text-white/50 uppercase mb-4">
              FULLSTACK ENGINEER &amp; VISUAL ARCHITECT
            </p>
            <h1 className="font-brutal font-extrabold text-[clamp(3.1rem,13vw,12rem)] leading-[0.86] uppercase text-white">
              ACHMAD
              <span className="block text-outline">FAQIHUDDIN</span>
            </h1>
            <p className="mt-6 font-mono-tech text-[10px] sm:text-xs tracking-[0.24em] text-white/60 uppercase">
              [ SCROLL TO ENTER ARCHIVE ↓ ]
            </p>
          </motion.div>

          {/* LAYER 2: REVEALED BEHIND ZOOM-THROUGH */}
          <motion.div
            style={{ scale: layer2Scale, opacity: layer2Opacity }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center will-change-transform pointer-events-none"
          >
            <span className="font-mono-tech text-xs tracking-[0.26em] text-teal-300 uppercase mb-4">
              // JAKARTA, INDONESIA
            </span>
            <h2 className="font-brutal font-extrabold text-3xl sm:text-6xl uppercase max-w-4xl leading-[0.98] text-white">
              CRAFTING HIGH-IMPACT WEB SYSTEMS &amp; BOLD DIGITAL IDENTITIES.
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-2 font-mono-tech text-[11px] text-white/70">
              <span className="px-3 py-1 rounded-full border border-white/15">REACT</span>
              <span className="px-3 py-1 rounded-full border border-white/15">PHP &amp; MYSQL</span>
              <span className="px-3 py-1 rounded-full border border-white/15">UI/UX DESIGN</span>
              <span className="px-3 py-1 rounded-full border border-white/15">THREE.JS</span>
            </div>
          </motion.div>
        </section>
      </div>

      {/* 2. SCROLL-SCRUBBED KINETIC MANIFESTO */}
      <section
        id="manifesto"
        ref={manifestoRef}
        className="relative z-30 bg-[#08080a] border-y border-white/10 py-28 sm:py-36 px-5 md:px-12"
      >
        <div className="max-w-6xl mx-auto">
          <span className="font-mono-tech text-[11px] tracking-[0.24em] text-white/45 uppercase block mb-8">
            (01) DESIGN &amp; ENGINEERING PHILOSOPHY
          </span>
          <p className="font-brutal font-extrabold text-3xl sm:text-6xl uppercase leading-[1.06] text-white">
            {MANIFESTO_WORDS.map((word, idx) => (
              <ScrubWord
                key={idx}
                word={word}
                index={idx}
                total={MANIFESTO_WORDS.length}
                progress={manifestoProgress}
              />
            ))}
          </p>
        </div>
      </section>

      {/* 3. ASYMMETRIC EDITORIAL WORK SHOWCASE */}
      <section id="work" className="relative z-30 bg-[#08080a] py-24 px-5 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.24em] text-white/45 uppercase block mb-3">
                (02) SELECTED ARCHIVE
              </span>
              <h2 className="font-brutal font-extrabold text-4xl sm:text-6xl uppercase text-white">
                FEATURED WORK
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-white/50 uppercase">
              05 CURATED SYSTEMS
            </span>
          </div>

          <div className="space-y-10">
            {PROJECTS.map((project, index) => (
              <EditorialProjectRow
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CREDENTIALS STRIP */}
      <section className="relative z-30 bg-[#0c0c0f] border-y border-white/10 py-24 px-5 md:px-12">
        <div className="max-w-6xl mx-auto">
          <span className="font-mono-tech text-[11px] tracking-[0.24em] text-white/45 uppercase block mb-3">
            (03) VERIFIED RECORD
          </span>
          <h2 className="font-brutal font-extrabold text-3xl sm:text-5xl uppercase text-white mb-12">
            EDUCATION &amp; CREDENTIALS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CREDENTIALS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#08080a] border border-white/10 hover:border-white/30 transition-colors"
              >
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-teal-300 block mb-3">
                  {item.code}
                </span>
                <h3 className="font-brutal font-bold text-xl sm:text-2xl text-white mb-1">
                  {item.title}
                </h3>
                <p className="font-mono-tech text-xs text-white/50 mb-3">{item.org}</p>
                <p className="text-sm text-white/75">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT & GIANT KINETIC FOOTER */}
      <footer
        id="contact"
        ref={footerRef}
        className="relative z-30 bg-[#08080a] pt-24 pb-10 px-5 md:px-12 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[11px] tracking-[0.24em] text-white/45 uppercase block mb-3">
              (04) INITIATE COLLABORATION
            </span>
            <h2 className="font-brutal font-extrabold text-4xl sm:text-6xl uppercase leading-[0.95] text-white mb-8">
              LET&apos;S BUILD NEXT.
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
                  <span className="font-mono-tech text-xs text-white/45">{s.label}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-white">
                    {s.value} <ArrowUpRight size={14} />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-[#0e0e12] border border-white/15 space-y-4"
            >
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-white/55 uppercase block">
                DIRECT DISPATCH
              </span>
              <input
                type="text"
                required
                placeholder="Nama / Perusahaan"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#08080a] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
              />
              <input
                type="email"
                required
                placeholder="Email Anda"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#08080a] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
              />
              <textarea
                rows="3"
                required
                placeholder="Detail proyek atau kebutuhan..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-[#08080a] border border-white/15 text-sm text-white focus:outline-none focus:border-white"
              />
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-white text-[#08080a] font-mono-tech text-xs font-bold tracking-[0.18em] uppercase hover:bg-white/90 transition-colors"
              >
                SEND INQUIRY
              </button>
              {sent && (
                <p className="flex items-center gap-2 font-mono-tech text-xs text-teal-300">
                  <Check size={14} /> Membuka aplikasi email...
                </p>
              )}
            </form>
          </div>
        </div>

        {/* GIANT SCROLL-LINKED WORDMARK */}
        <div className="border-t border-white/10 pt-8 overflow-hidden select-none">
          <motion.div
            style={{ x: footerX }}
            className="font-brutal font-extrabold text-[15vw] leading-[0.82] uppercase whitespace-nowrap text-white/90 will-change-transform"
          >
            FAQIHUDDIN —
          </motion.div>
          <div className="mt-6 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-white/45 uppercase">
            <span>ACHMAD FAQIHUDDIN</span>
            <span>JAKARTA, ID • ©2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
