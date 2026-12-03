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
  Award,
  Briefcase,
  GraduationCap,
  Sparkles,
  Globe,
  ExternalLink,
  Play,
} from "lucide-react";

const PROJECTS = [
  {
    id: "01",
    code: "WEB // SPPG-01",
    title: "SPPG DAPUR MBG BABALI",
    category: "OPERATIONAL SYSTEM & ANALYTICS",
    year: "2026",
    domain: "dapurbabali-demo.42web.io",
    url: "https://dapurbabali-demo.42web.io",
    stack: ["PHP", "MySQL", "Data Charts", "Excel & PDF Export"],
    summary:
      "Aplikasi web manajemen operasional dapur SPPG Babali dengan antarmuka publik, dashboard admin, visualisasi data distribusi, serta ekspor laporan Excel & PDF terformat.",
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.28)",
    bg: "linear-gradient(155deg, #0d2624 0%, #091313 55%, #050808 100%)",
    uiType: "dashboard",
  },
  {
    id: "02",
    code: "WEB // NXS-02",
    title: "NEOXS CREATIVE",
    category: "WEB DEVELOPMENT & DESIGN STUDIO",
    year: "2026",
    domain: "neoxscreative.netlify.app",
    url: "https://neoxscreative.netlify.app/",
    stack: ["HTML5 / CSS3", "JavaScript", "UI/UX Design", "Netlify"],
    summary:
      "Website resmi studio kreatif independen untuk layanan pembuatan website UMKM, desain antarmuka modern, poster digital, dan identitas visual brand.",
    accent: "#f472b6",
    glow: "rgba(244, 114, 182, 0.28)",
    bg: "linear-gradient(155deg, #281020 0%, #130810 55%, #070507 100%)",
    uiType: "agency",
  },
  {
    id: "03",
    code: "WEB // LUM-03",
    title: "LUMEA DEPO",
    category: "MARITIME CONTAINER LOGISTICS",
    year: "2026",
    domain: "lumea-depo.netlify.app",
    url: "https://lumea-depo.netlify.app/",
    stack: ["Vite", "Parallax Motion", "UI Architecture", "Netlify"],
    summary:
      "Platform korporat logistik depo kontainer maritim dengan struktur tata letak presisi, transisi scroll halus, dan visualisasi alur penyimpanan.",
    accent: "#fbbf24",
    glow: "rgba(251, 191, 36, 0.26)",
    bg: "linear-gradient(155deg, #271b09 0%, #130e06 55%, #070604 100%)",
    uiType: "logistics",
  },
  {
    id: "04",
    code: "WEB // FSH-04",
    title: "FASHIONABLE",
    category: "MODERN APPAREL STOREFRONT",
    year: "2026",
    domain: "fashionable-alpha.vercel.app",
    url: "https://fashionable-alpha.vercel.app/",
    stack: ["React", "Vite", "Tailwind CSS", "Vercel"],
    summary:
      "Katalog dan etalase fashion digital modern dengan tampilan editorial responsif, eksplorasi koleksi interaktif, dan performa cepat.",
    accent: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.28)",
    bg: "linear-gradient(155deg, #0f213d 0%, #08111f 55%, #05080e 100%)",
    uiType: "fashion",
  },
  {
    id: "05",
    code: "WEB // NCT-05",
    title: "NOCTIS PERFUME",
    category: "INTERACTIVE LUXURY SHOWCASE",
    year: "2026",
    domain: "noctis-perfume-pi.vercel.app",
    url: "https://noctis-perfume-pi.vercel.app/",
    stack: ["Scroll Choreography", "Vite", "Editorial UI", "Vercel"],
    summary:
      "Eksplorasi katalog parfum mewah berbasis web interaktif dengan koreografi transisi berlapis, tipografi besar, dan atmosfer gelap.",
    accent: "#c084fc",
    glow: "rgba(192, 132, 252, 0.28)",
    bg: "linear-gradient(155deg, #20123b 0%, #10091e 55%, #06050b 100%)",
    uiType: "perfume",
  },
];

const MANIFESTO_WORDS = [
  "MEMBANGUN",
  "SISTEM",
  "WEB",
  "PRESISI",
  "YANG",
  "MENYATUKAN",
  "REKAYASA",
  "DATA",
  "DAN",
  "ANTARMUKA",
  "BERKARAKTER.",
];

const CLI_RESPONSES = {
  help: [
    "Available commands:",
    "  whoami          -> Profil singkat & spesialisasi",
    "  skills          -> Daftar bahasa, framework & tools",
    "  projects        -> Daftar 5 website live demo",
    "  certifications  -> Sertifikasi resmi (MOS & TOEFL)",
    "  experience      -> Riwayat kerja & pendidikan",
    "  contact         -> WhatsApp, Email & GitHub",
    "  clear           -> Bersihkan layar terminal",
  ],
  whoami: [
    "NAME     : Achmad Faqihuddin, S.T.",
    "DEGREE   : Sarjana Teknik Informatika — UHAMKA (2025)",
    "BASED IN : Jakarta, Indonesia",
    "ROLE     : Full-Stack Web Developer, UI/UX Designer & Operational Admin",
    "STUDIO   : NEOXS CREATIVE",
  ],
  skills: [
    "[WEB & BACKEND]  PHP, MySQL, JavaScript (ES6+), React, TypeScript, Express.js, SQL, Supabase",
    "[UI/UX & DESIGN] Figma, Tailwind CSS, Adobe Photoshop, Canva, Brand Identity",
    "[OFFICE & TOOLS] Microsoft Excel (MOS Certified), Word, PowerPoint, Git, GitHub, Vercel, Netlify",
  ],
  projects: [
    "01. SPPG Dapur MBG   -> https://dapurbabali-demo.42web.io",
    "02. NEOXS CREATIVE   -> https://neoxscreative.netlify.app/",
    "03. Lumea Depo       -> https://lumea-depo.netlify.app/",
    "04. Fashionable      -> https://fashionable-alpha.vercel.app/",
    "05. Noctis Perfume   -> https://noctis-perfume-pi.vercel.app/",
  ],
  certifications: [
    "1. Microsoft Office Specialist (MOS) — Excel® 2016 (Certiport)",
    "2. ITP TOEFL® Prediction — Score 630 (Listening 63 | Structure 60 | Reading 66)",
  ],
  experience: [
    "• [2026] Administrasi SPPG Kayu Putih — Dapur MBG Kayu Putih, Jakarta Timur",
    "• [2026] Picker Logistics — PT Maersk",
    "• [2022–2025] Staf Tata Usaha & Administrasi — MTs Imadun Najah",
    "• [2021–2022] MBKM IT Support & Layanan Informasi — BPTI UHAMKA",
  ],
  contact: [
    "WHATSAPP : +62 859-3041-1943",
    "TELEPON  : 0896-0912-9926",
    "EMAIL    : faqihiqih@gmail.com",
    "GITHUB   : https://github.com/faqihiqih-sys",
    "STUDIO   : https://neoxscreative.netlify.app/",
  ],
};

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

// LIVE MINIATURE BROWSER FRAME FOR WEB PROJECTS
function BrowserPreviewFrame({ project }) {
  return (
    <div className="w-full rounded-xl bg-black/50 border border-white/15 overflow-hidden">
      <div className="px-3 py-2 bg-white/[0.04] border-b border-white/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-400/80" />
          <span className="w-2 h-2 rounded-full bg-amber-400/80" />
          <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex-1 mx-1 px-2.5 py-0.5 rounded bg-black/50 border border-white/10 font-mono-tech text-[9px] text-white/70 truncate flex items-center gap-1.5">
          <Globe size={9} style={{ color: project.accent }} className="shrink-0" />
          <span className="truncate">{project.domain}</span>
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          style={{ color: project.accent }}
          className="inline-flex items-center gap-1 font-mono-tech text-[9px] font-bold uppercase shrink-0 hover:underline"
        >
          DEMO <ExternalLink size={10} />
        </a>
      </div>

      <div className="p-3 h-24 flex flex-col justify-between relative overflow-hidden">
        {project.uiType === "dashboard" && (
          <div className="h-full flex items-end gap-2 pt-2">
            {[42, 74, 58, 92, 68, 98, 76, 88].map((v, i) => (
              <div
                key={i}
                style={{
                  height: `${v}%`,
                  backgroundColor: i % 2 === 0 ? project.accent : "rgba(255,255,255,0.2)",
                }}
                className="flex-1 rounded-t-sm"
              />
            ))}
          </div>
        )}
        {project.uiType === "agency" && (
          <div className="h-full flex items-center justify-between px-2">
            <div className="space-y-1.5">
              <span
                style={{ color: project.accent }}
                className="font-mono-tech text-[9px] tracking-[0.2em] uppercase block"
              >
                NEOXS.STUDIO
              </span>
              <div className="font-brutal font-extrabold text-base text-white leading-none">
                WEB &amp; UI/UX
              </div>
              <div className="w-20 h-1.5 rounded bg-white/20" />
            </div>
            <div
              style={{ borderColor: project.accent }}
              className="w-14 h-14 rounded-full border border-dashed flex items-center justify-center font-mono-tech text-[9px] text-white/80"
            >
              LIVE
            </div>
          </div>
        )}
        {project.uiType === "logistics" && (
          <div className="h-full grid grid-cols-4 gap-1.5 items-center">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                style={{
                  backgroundColor:
                    i === 1 || i === 6 ? project.accent : "rgba(255,255,255,0.08)",
                }}
                className="h-7 rounded-sm opacity-80"
              />
            ))}
          </div>
        )}
        {project.uiType === "fashion" && (
          <div className="h-full grid grid-cols-3 gap-2 items-center">
            {["LOOK 01", "DROP 02", "EDIT 03"].map((tag, idx) => (
              <div
                key={tag}
                style={{
                  borderColor: idx === 1 ? project.accent : "rgba(255,255,255,0.14)",
                }}
                className="h-full rounded-lg border bg-white/[0.03] flex flex-col items-center justify-center font-mono-tech text-[9px] text-white/80"
              >
                <span style={{ color: idx === 1 ? project.accent : "#fff" }}>
                  {tag}
                </span>
              </div>
            ))}
          </div>
        )}
        {project.uiType === "perfume" && (
          <div className="h-full flex items-center justify-center gap-3">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                style={{
                  borderColor: n === 2 ? project.accent : "rgba(255,255,255,0.16)",
                  height: n === 2 ? "66px" : "46px",
                }}
                className="w-8 rounded-md border bg-white/[0.03]"
              />
            ))}
          </div>
        )}
      </div>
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
        className="relative w-full max-w-xl h-[475px] sm:h-[500px] rounded-3xl preserve-3d"
      >
        {/* FRONT FACE */}
        <div
          style={{ background: project.bg }}
          className="absolute inset-0 backface-hidden rounded-3xl card-glass-border p-5 sm:p-8 flex flex-col justify-between overflow-hidden"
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

          <div className="my-2">
            <BrowserPreviewFrame project={project} />
          </div>

          <div>
            <span
              className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase block mb-1"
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

          <div className="pt-3.5 border-t border-white/15 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.14em] text-white/75 uppercase">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: project.accent }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[#050507] font-bold"
            >
              OPEN DEMO <ArrowUpRight size={13} />
            </a>
            <span className="inline-flex items-center gap-1.5 text-white font-semibold">
              <RotateCw size={12} style={{ color: project.accent }} /> TAP CARD TO FLIP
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
            <span style={{ color: project.accent }}>ARCHITECTURE &amp; DEMO</span>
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
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{ backgroundColor: project.accent }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[#050507] font-mono-tech text-xs font-bold tracking-[0.14em] uppercase"
            >
              LAUNCH LIVE DEMO <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="pt-3.5 border-t border-white/15 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-white/60 uppercase">
            <span>{project.domain}</span>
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
      className="inline-block mr-[0.24em] will-change-transform"
    >
      {word}
    </motion.span>
  );
}

// INTERACTIVE CLI TERMINAL COMPONENT
function InteractiveCliTerminal() {
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      lines: CLI_RESPONSES.whoami,
    },
  ]);
  const [input, setInput] = useState("");
  const scrollBoxRef = useRef(null);

  const runCommand = (rawCmd) => {
    const clean = rawCmd.trim().toLowerCase();
    if (!clean) return;
    if (clean === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const output = CLI_RESPONSES[clean] || [
      `Command not found: '${clean}'. Ketik 'help' atau klik tombol perintah di atas.`,
    ];
    setHistory((prev) => [...prev, { cmd: clean, lines: output }]);
    setInput("");
  };

  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div className="mt-14 rounded-3xl bg-[#09090d] border border-white/15 overflow-hidden shadow-2xl">
      <div className="px-4 sm:px-6 py-3.5 bg-[#0f0f15] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono-tech text-[11px] text-white/60">
            faqih@jakarta:~/profile — bash
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-teal-300 uppercase flex items-center gap-1.5">
          <Terminal size={12} /> INTERACTIVE CLI
        </span>
      </div>

      <div className="px-4 sm:px-6 py-3 bg-[#0c0c12] border-b border-white/10 flex flex-wrap gap-2">
        {[
          "whoami",
          "projects",
          "skills",
          "certifications",
          "experience",
          "contact",
          "clear",
        ].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => runCommand(cmd)}
            className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-teal-300 hover:text-[#050507] border border-white/10 font-mono-tech text-[11px] text-teal-300 transition-colors inline-flex items-center gap-1.5"
          >
            <Play size={10} /> {cmd}
          </button>
        ))}
      </div>

      <div
        ref={scrollBoxRef}
        className="p-4 sm:p-6 h-64 overflow-y-auto font-mono-tech text-xs sm:text-[13px] space-y-4"
      >
        {history.length === 0 && (
          <p className="text-white/40">
            Terminal dibersihkan. Klik tombol perintah di atas atau ketik{" "}
            <span className="text-teal-300">help</span>.
          </p>
        )}
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center gap-2 text-teal-300">
              <span>faqih@jakarta:~$</span>
              <span className="text-white font-semibold">{entry.cmd}</span>
            </div>
            <div className="pl-3 border-l border-teal-300/30 space-y-1 text-white/80">
              {entry.lines.map((line, lIdx) => (
                <p key={lIdx} className="leading-relaxed break-words">
                  {line}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
        }}
        className="px-4 sm:px-6 py-3 bg-[#0c0c12] border-t border-white/10 flex items-center gap-2 font-mono-tech text-xs"
      >
        <span className="text-teal-300 shrink-0">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik perintah (help, projects, skills)..."
          className="w-full bg-transparent text-white focus:outline-none placeholder:text-white/30"
        />
        <button
          type="submit"
          className="px-3 py-1 rounded bg-teal-300 text-[#050507] font-bold text-[10px] uppercase shrink-0"
        >
          RUN
        </button>
      </form>
    </div>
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
  const timelineRef = useRef(null);
  const footerRef = useRef(null);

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

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 160, damping: 26 });
  const topWordX = useTransform(smoothHero, [0, 1], ["0%", "-22%"]);
  const bottomWordX = useTransform(smoothHero, [0, 1], ["0%", "22%"]);
  const heroFade = useTransform(smoothHero, [0, 0.85], [1, 0]);
  const heroScale = useTransform(smoothHero, [0, 1], [1, 1.12]);

  const { scrollYProgress: deckScroll } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const smoothDeck = useSpring(deckScroll, {
    stiffness: 155,
    damping: 26,
    mass: 0.25,
  });

  const { scrollYProgress: manifestoScroll } = useScroll({
    target: manifestoRef,
    offset: ["start 80%", "end 40%"],
  });

  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const spineScaleY = useSpring(timelineScroll, { stiffness: 140, damping: 26 });

  const { scrollYProgress: footerScroll } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const footerX = useTransform(footerScroll, [0, 1], ["-6%", "0%"]);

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
                BOOTING WORKSPACE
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
            TERMINAL
          </a>
          <a href="#contact" className="text-white/75 hover:text-white transition-colors">
            CONTACT
          </a>
        </nav>
      </header>

      {/* 1. HERO STAGE */}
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
            <Sparkles size={11} /> WEB ENGINEER &amp; UI/UX DESIGNER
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
              NEOXS CREATIVE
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

        <div className="relative z-10 space-y-1.5 overflow-hidden border-y border-white/10 py-2.5 bg-[#050507]/75 backdrop-blur-sm select-none">
          <div className="animate-marquee-fast font-mono-tech text-[10px] sm:text-xs tracking-[0.22em] text-white/75 uppercase">
            <span className="mx-4">
              SPPG DAPUR MBG • NEOXS CREATIVE • LUMEA DEPO • FASHIONABLE • NOCTIS
              PERFUME • FULLSTACK WEB ENGINEERING •
            </span>
            <span className="mx-4">
              SPPG DAPUR MBG • NEOXS CREATIVE • LUMEA DEPO • FASHIONABLE • NOCTIS
              PERFUME • FULLSTACK WEB ENGINEERING •
            </span>
          </div>
          <div className="animate-marquee-reverse font-mono-tech text-[10px] sm:text-xs tracking-[0.22em] text-teal-300 uppercase">
            <span className="mx-4">
              SCROLL DOWN TO DEAL 05 LIVE WEB DEMOS ↓ • TOUCH OR MOVE TO ROTATE
              SPHERE • TAP CARD TO FLIP •
            </span>
            <span className="mx-4">
              SCROLL DOWN TO DEAL 05 LIVE WEB DEMOS ↓ • TOUCH OR MOVE TO ROTATE
              SPHERE • TAP CARD TO FLIP •
            </span>
          </div>
        </div>
      </section>

      {/* 2. PINNED 3D INTERACTIVE CARD DECK (05 DEPLOYED WEBSITES) */}
      <section ref={deckRef} id="work" className="relative w-full h-[430svh] bg-[#050507]">
        <div className="sticky top-0 w-full h-[100svh] overflow-hidden studio-grid flex flex-col justify-between py-20">
          <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex items-end justify-between">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-teal-300 uppercase block mb-1">
                (01) DEPLOYED WEB ARCHIVE
              </span>
              <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase text-white">
                LIVE WEBSITES
              </h2>
            </div>
            <span className="font-mono-tech text-[10px] sm:text-xs text-white/55 uppercase">
              05 LIVE DEMOS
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
            TAP &ldquo;OPEN DEMO&rdquo; ON ANY CARD TO VISIT WEBSITE
          </div>
        </div>
      </section>

      {/* 3. MANIFESTO + INTERACTIVE CLI TERMINAL + SCROLL-LINKED TIMELINE */}
      <section
        ref={manifestoRef}
        id="about"
        className="relative z-20 bg-[#07070a] border-y border-white/10 py-24 sm:py-32 px-4 sm:px-10"
      >
        <div className="max-w-5xl mx-auto">
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-teal-300 uppercase block mb-6">
            (02) ENGINEERING &amp; SYSTEM TERMINAL
          </span>

          <p className="font-brutal font-extrabold text-[clamp(1.32rem,4.6vw,3.4rem)] uppercase leading-[1.16] text-white">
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

          <InteractiveCliTerminal />

          <div ref={timelineRef} className="mt-16 relative pl-6 sm:pl-10">
            <div className="absolute left-1.5 sm:left-3 top-2 bottom-2 w-[2px] bg-white/10 rounded-full" />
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

      {/* 4. CONTACT & GIANT WORDMARK FOOTER */}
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

        <div className="max-w-5xl mx-auto pt-8 border-t border-white/10 overflow-hidden select-none">
          <motion.div
            style={{ x: footerX }}
            className="font-brutal font-extrabold text-[clamp(2rem,10.5vw,7.5rem)] leading-[0.88] uppercase whitespace-nowrap text-white/90 will-change-transform"
          >
            FAQIHUDDIN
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
