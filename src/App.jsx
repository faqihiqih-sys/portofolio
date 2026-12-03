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
  Plus,
  Minus,
  Globe,
  Play,
  Eye,
} from "lucide-react";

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
    accent: "#ccff00",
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
    accent: "#38bdf8",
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

const ABOUT_LINES = [
  "SAYA MERANCANG SISTEM WEB PRESISI",
  "YANG MENYATUKAN REKAYASA DATA,",
  "ARSITEKTUR FULL-STACK, DAN",
  "ANTARMUKA DIGITAL BERKARAKTER.",
];

const CLI_RESPONSES = {
  help: [
    "Available commands:",
    "  whoami          -> Profil singkat & spesialisasi",
    "  projects        -> Daftar 5 website live demo",
    "  skills          -> Bahasa, framework & tools",
    "  certifications  -> Sertifikasi resmi (MOS & TOEFL)",
    "  experience      -> Riwayat kerja & pendidikan",
    "  contact         -> WhatsApp, Email & GitHub",
    "  clear           -> Bersihkan layar terminal",
  ],
  whoami: [
    "NAME     : Achmad Faqihuddin, S.T. (Faqih)",
    "DEGREE   : Sarjana Teknik Informatika — UHAMKA (2025)",
    "BASED IN : Jakarta, Indonesia",
    "ROLE     : Full-Stack Web Developer, UI/UX Designer & Operational Admin",
    "STUDIO   : NEOXS CREATIVE",
  ],
  projects: [
    "01. SPPG Dapur MBG   -> https://dapurbabali-demo.42web.io",
    "02. NEOXS CREATIVE   -> https://neoxscreative.netlify.app/",
    "03. Lumea Depo       -> https://lumea-depo.netlify.app/",
    "04. Fashionable      -> https://fashionable-alpha.vercel.app/",
    "05. Noctis Perfume   -> https://noctis-perfume-pi.vercel.app/",
  ],
  skills: [
    "[WEB & BACKEND]  PHP, MySQL, JavaScript (ES6+), React, TypeScript, Express.js, SQL, Supabase",
    "[UI/UX & DESIGN] Figma, Tailwind CSS, Adobe Photoshop, Canva, Brand Identity",
    "[OFFICE & TOOLS] Microsoft Excel (MOS Certified), Word, PowerPoint, Git, GitHub, Vercel, Netlify",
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

const LEDGER_RECORDS = [
  {
    index: "01",
    tag: "DEGREE // 2025",
    title: "Sarjana Teknik (S.T.) — Teknik Informatika",
    org: "Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA)",
    metric: "FULL-STACK & UI/UX",
    desc: "Fokus pada pengembangan aplikasi web full-stack, perancangan sistem informasi, manajemen basis data SQL/MySQL, dan rekayasa antarmuka pengguna.",
  },
  {
    index: "02",
    tag: "CERTIFIED // 2024",
    title: "Microsoft Office Specialist (MOS) — Excel® 2016",
    org: "Microsoft / Certiport Official",
    metric: "CERTIFIED SPECIALIST",
    desc: "Sertifikasi internasional untuk pengolahan data skala besar, formula analitik tingkat lanjut, otomatisasi tabel, dan pelaporan operasional.",
  },
  {
    index: "03",
    tag: "LANGUAGE // 2024",
    title: "ITP TOEFL® Prediction — Skor 630",
    org: "Centre of Language Improvement",
    metric: "SCORE 630 / 677",
    desc: "Capaian skor tinggi pada Listening Comprehension (63), Structure & Written Expression (60), dan Reading Comprehension (66).",
  },
  {
    index: "04",
    tag: "EXPERIENCE // 2026",
    title: "Administrasi SPPG Kayu Putih",
    org: "Dapur MBG Kayu Putih • Jakarta Timur",
    metric: "OPERATIONAL ADMIN",
    desc: "Mengelola administrasi operasional unit, pendataan tenaga kerja, koordinasi rekrutmen, serta digitalisasi pelaporan harian.",
  },
  {
    index: "05",
    tag: "EXPERIENCE // 2022–2025",
    title: "Staf Tata Usaha & Administrasi",
    org: "MTs Imadun Najah",
    metric: "3 YEARS TENURE",
    desc: "Bertanggung jawab atas pengelolaan arsip digital institusi, administrasi akademik, serta penyusunan laporan berkala.",
  },
  {
    index: "06",
    tag: "INTERNSHIP // 2021–2022",
    title: "MBKM IT Support & Layanan Informasi",
    org: "BPTI UHAMKA",
    metric: "SANGAT MEMUASKAN",
    desc: "Magang Kampus Merdeka di Badan Pengembangan Teknologi Informasi UHAMKA dalam dukungan teknis infrastruktur dan layanan digital kampus.",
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
    <div className="relative w-full h-full bg-[#0b0b0f] overflow-hidden select-none">
      {!imgLoaded && !failedAll && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0d12] animate-pulse">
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
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0d0d12]">
          <Globe size={28} style={{ color: project.accent }} className="mb-3" />
          <p className="font-brutal font-bold text-xl text-white uppercase">{project.title}</p>
          <p className="font-mono-tech text-xs text-white/50 mt-1">{project.domain}</p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-black/45" />
    </div>
  );
}

// 3D DECK CARD: SUPPORTS BOTH TAP-TO-FLIP AND HORIZONTAL SWIPE-TO-ROTATE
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
    // Horizontal swipe (> 35px) flips the card in 3D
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
        {/* FRONT FACE (0deg -> 180deg) */}
        <motion.div
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            pointerEvents: flipped ? "none" : "auto",
          }}
          className="absolute inset-0 rounded-3xl border border-white/25 overflow-hidden bg-[#08080a] shadow-[0_30px_90px_rgba(0,0,0,0.92)]"
        >
          <WebsiteScreenshot project={project} />

          <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
            <span
              style={{ backgroundColor: project.accent }}
              className="px-3 py-1 rounded-full text-[#050505] font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase"
            >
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

        {/* BACK FACE (-180deg -> 0deg) */}
        <motion.div
          initial={false}
          animate={{ rotateY: flipped ? 0 : -180 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            pointerEvents: flipped ? "auto" : "none",
          }}
          className="absolute inset-0 rounded-3xl border border-white/25 bg-[#09090c] p-6 sm:p-9 flex flex-col justify-between shadow-[0_30px_90px_rgba(0,0,0,0.92)]"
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
              style={{ backgroundColor: project.accent }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[#050505] font-mono-tech text-xs font-bold tracking-[0.15em] uppercase hover:opacity-90 transition-opacity"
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

// LIQUID INK FILL LINE THAT FILLS 100% ON SCROLL
function LiquidFillLine({ text, index, total, progress }) {
  const step = 0.82 / total;
  const start = index * step;
  const end = Math.min(0.92, start + step * 1.35);

  const bgSize = useTransform(progress, [start, end], ["0% 100%", "100% 100%"]);

  return (
    <div className="relative block overflow-visible">
      <span className="block font-brutal font-extrabold text-[clamp(1.3rem,4.5vw,3.35rem)] uppercase leading-[1.15] text-white/15 select-none">
        {text}
      </span>
      <motion.span
        style={{
          backgroundImage: "linear-gradient(90deg, #ccff00 0%, #ffffff 35%, #ffffff 100%)",
          backgroundRepeat: "no-repeat",
          backgroundSize: bgSize,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
        className="absolute inset-0 block font-brutal font-extrabold text-[clamp(1.3rem,4.5vw,3.35rem)] uppercase leading-[1.15] will-change-transform"
      >
        {text}
      </motion.span>
    </div>
  );
}

// INTERACTIVE CLI TERMINAL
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
    <div className="mt-14 rounded-2xl bg-[#08080a] border border-white/15 overflow-hidden">
      <div className="px-4 sm:px-6 py-3 bg-[#101014] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ccff00]" />
          <span className="ml-2 font-mono-tech text-[11px] text-white/60">
            faqih@jakarta:~/system — bash
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#ccff00] uppercase flex items-center gap-1.5">
          <Terminal size={12} /> INTERACTIVE CLI
        </span>
      </div>

      <div className="px-4 sm:px-6 py-3 bg-[#0b0b0f] border-b border-white/10 flex flex-wrap gap-2">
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
            className="px-3 py-1.5 rounded-md bg-white/[0.04] hover:bg-[#ccff00] hover:text-[#050505] border border-white/10 font-mono-tech text-[11px] text-[#ccff00] font-semibold transition-colors inline-flex items-center gap-1.5"
          >
            <Play size={10} /> {cmd}
          </button>
        ))}
      </div>

      <div
        ref={scrollBoxRef}
        className="p-4 sm:p-6 h-60 overflow-y-auto font-mono-tech text-xs sm:text-[13px] space-y-4"
      >
        {history.length === 0 && (
          <p className="text-white/40">
            Terminal bersih. Klik perintah di atas atau ketik{" "}
            <span className="text-[#ccff00]">help</span>.
          </p>
        )}
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center gap-2 text-[#ccff00]">
              <span>faqih@jakarta:~$</span>
              <span className="text-white font-semibold">{entry.cmd}</span>
            </div>
            <div className="pl-3 border-l border-[#ccff00]/40 space-y-1 text-white/85">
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
        className="px-4 sm:px-6 py-3 bg-[#0b0b0f] border-t border-white/10 flex items-center gap-2 font-mono-tech text-xs"
      >
        <span className="text-[#ccff00] shrink-0">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik perintah (help, projects, skills)..."
          className="w-full bg-transparent text-white focus:outline-none placeholder:text-white/30"
        />
        <button
          type="submit"
          className="px-3 py-1 rounded bg-[#ccff00] text-[#050505] font-bold text-[10px] uppercase shrink-0"
        >
          RUN
        </button>
      </form>
    </div>
  );
}

// INTERACTIVE KINETIC LEDGER
function KineticLedgerSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
        <div>
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-[#ccff00] uppercase block mb-1">
            (03) VERIFIED DOSSIER &amp; TRACK RECORD
          </span>
          <h3 className="font-brutal font-extrabold text-2xl sm:text-4xl uppercase text-white">
            CREDENTIALS &amp; EXPERIENCE
          </h3>
        </div>
        <span className="font-mono-tech text-[10px] text-white/50 uppercase">
          TAP ROW TO EXPAND DOSSIER
        </span>
      </div>

      <div className="border-t border-white/15 divide-y divide-white/15">
        {LEDGER_RECORDS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 28, rotateX: -12 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className={`group cursor-pointer transition-colors duration-300 ${
                isOpen ? "bg-[#ccff00] text-[#050505]" : "hover:bg-white/[0.04] text-white"
              }`}
            >
              <div className="px-4 sm:px-6 py-5 sm:py-6 flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-4 sm:gap-7 min-w-0">
                  <span
                    className={`font-mono-tech text-xs sm:text-sm font-bold shrink-0 ${
                      isOpen ? "text-[#050505]" : "text-[#ccff00]"
                    }`}
                  >
                    /{item.index}
                  </span>
                  <div className="min-w-0">
                    <span
                      className={`font-mono-tech text-[10px] tracking-[0.18em] uppercase block mb-1 ${
                        isOpen ? "text-[#050505]/75" : "text-white/45"
                      }`}
                    >
                      {item.tag}
                    </span>
                    <h4 className="font-brutal font-extrabold text-lg sm:text-2xl uppercase leading-tight truncate">
                      {item.title}
                    </h4>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`hidden md:inline-block px-3 py-1 rounded-full font-mono-tech text-[10px] font-bold uppercase ${
                      isOpen
                        ? "bg-[#050505] text-[#ccff00]"
                        : "bg-white/10 text-white/75"
                    }`}
                  >
                    {item.metric}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center border transition-transform ${
                      isOpen
                        ? "border-[#050505] bg-[#050505] text-[#ccff00]"
                        : "border-white/20 text-white"
                    }`}
                  >
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-6 pb-6 pt-1 sm:pl-16 border-t border-[#050505]/15">
                      <p className="font-mono-tech text-xs font-bold uppercase tracking-[0.12em] text-[#050505]/80 mb-2">
                        {item.org} — [{item.metric}]
                      </p>
                      <p className="text-sm sm:text-base font-medium text-[#050505]/90 max-w-3xl leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 45 });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const heroRef = useRef(null);
  const deckRef = useRef(null);
  const aboutRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let current = 0;
    const timer = setInterval(() => {
      current += Math.floor(Math.random() * 19) + 11;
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
    }, 36);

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
  const heroSkew = useTransform(smoothHero, [0, 1], [0, -6]);
  const heroLeftX = useTransform(smoothHero, [0, 1], ["0%", "-18%"]);
  const heroRightX = useTransform(smoothHero, [0, 1], ["0%", "18%"]);
  const heroOpacity = useTransform(smoothHero, [0, 0.85], [1, 0]);

  const { scrollYProgress: deckScroll } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const smoothDeck = useSpring(deckScroll, {
    stiffness: 155,
    damping: 26,
    mass: 0.25,
  });

  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start 85%", "center 40%"],
  });
  const smoothAbout = useSpring(aboutScroll, { stiffness: 140, damping: 24 });

  const { scrollYProgress: footerScroll } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const layer1X = useTransform(footerScroll, [0, 1], ["-8%", "0%"]);
  const layer2X = useTransform(footerScroll, [0, 1], ["8%", "0%"]);
  const layer3Y = useTransform(footerScroll, [0, 1], [24, 0]);

  const handleHeroPointer = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    setSpot({
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
    });
  };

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
    <div className="min-h-screen bg-[#050505] text-[#f5f5f7] selection:bg-[#ccff00] selection:text-[#050505]">
      {/* 5-COLUMN STAGGERED ARCHITECTURAL PRELOADER */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="stagger-loader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-[100] pointer-events-auto flex"
          >
            {[0, 1, 2, 3, 4].map((col) => (
              <motion.div
                key={col}
                exit={{ y: col % 2 === 0 ? "-100%" : "100%" }}
                transition={{
                  duration: 0.72,
                  delay: col * 0.055,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="flex-1 h-full bg-[#08080a] border-r border-white/10 last:border-r-0"
              />
            ))}

            <motion.div
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            >
              <span className="font-mono-tech text-[10px] tracking-[0.28em] text-[#ccff00] uppercase mb-3">
                SYSTEM CALIBRATION
              </span>
              <div className="font-brutal font-extrabold text-5xl sm:text-8xl tracking-tighter text-white">
                FAQIH<span className="text-[#ccff00]">.</span>
              </div>
              <div className="mt-5 w-48 sm:w-64 h-[2px] bg-white/15 overflow-hidden">
                <div
                  style={{ width: `${count}%` }}
                  className="h-full bg-[#ccff00] transition-all duration-75"
                />
              </div>
              <span className="mt-2.5 font-mono-tech text-xs text-white/60">
                [{String(count).padStart(3, "0")}%]
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING BRUTALIST CAPSULE NAVBAR */}
      <header className="fixed top-4 inset-x-0 z-50 px-3 flex justify-center pointer-events-none">
        <nav className="pointer-events-auto flex items-center gap-4 sm:gap-7 px-5 py-2.5 rounded-full bg-[#0c0c0f]/90 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase shadow-2xl">
          <a href="#home" className="font-bold text-[#ccff00]">
            FAQIH.
          </a>
          <a href="#work" className="text-white/75 hover:text-white transition-colors">
            WORK
          </a>
          <a href="#about" className="text-white/75 hover:text-white transition-colors">
            ABOUT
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
        onMouseMove={handleHeroPointer}
        onTouchMove={handleHeroPointer}
        className="relative w-full h-[100svh] overflow-hidden brutal-grid flex flex-col justify-between pt-20 pb-0"
      >
        <div
          style={{
            background: `radial-gradient(circle 260px at ${spot.x}% ${spot.y}%, rgba(204, 255, 0, 0.16), transparent 75%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />

        <div className="relative z-10 px-4 sm:px-10 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-white/55 uppercase">
          <span>[00] ACHMAD FAQIHUDDIN, S.T.</span>
          <span className="text-[#ccff00]">JKT // 2026</span>
        </div>

        <motion.div
          style={{ opacity: heroOpacity, skewY: heroSkew }}
          className="relative z-10 my-auto px-4 sm:px-10 max-w-6xl w-full mx-auto will-change-transform"
        >
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-[#ccff00] text-[#050505] font-mono-tech text-[10px] font-bold tracking-[0.18em] uppercase">
              FULL-STACK DEVELOPER
            </span>
            <span className="px-3 py-1 border border-white/20 text-white/80 font-mono-tech text-[10px] tracking-[0.18em] uppercase">
              UI/UX ARCHITECT
            </span>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={loaded ? { y: "0%" } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              style={{ x: heroLeftX }}
              className="font-brutal font-extrabold text-[clamp(3.2rem,14vw,11.5rem)] leading-[0.86] uppercase text-white"
            >
              FAQIH<span className="text-[#ccff00]">.</span>
            </motion.h1>
          </div>

          <div className="overflow-hidden mt-1">
            <motion.p
              initial={{ y: "100%" }}
              animate={loaded ? { y: "0%" } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
              style={{ x: heroRightX }}
              className="font-brutal font-extrabold text-[clamp(1.65rem,7.2vw,6.2rem)] leading-[0.94] uppercase text-stroke-white"
            >
              DIGITAL SYSTEMS
            </motion.p>
          </div>

          <div className="mt-7 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-white/70 max-w-md leading-relaxed">
              Membangun aplikasi web full-stack, sistem operasional berbasis data, dan
              pengalaman antarmuka modern di bawah{" "}
              <span className="text-white font-semibold">NEOXS CREATIVE</span>.
            </p>
            <a
              href="#work"
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-3 bg-white text-[#050505] font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-[#ccff00] transition-colors"
            >
              EXPLORE 05 LIVE WEBSITES <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        <div className="relative z-10 bg-[#ccff00] text-[#050505] py-2.5 overflow-hidden select-none border-t border-black">
          <div className="animate-tape font-mono-tech text-[11px] font-bold tracking-[0.2em] uppercase">
            <span className="mx-4">
              SPPG DAPUR MBG • NEOXS CREATIVE • LUMEA DEPO • FASHIONABLE • NOCTIS
              PERFUME • TAP OR SWIPE CARD TO FLIP •
            </span>
            <span className="mx-4">
              SPPG DAPUR MBG • NEOXS CREATIVE • LUMEA DEPO • FASHIONABLE • NOCTIS
              PERFUME • TAP OR SWIPE CARD TO FLIP •
            </span>
          </div>
        </div>
      </section>

      {/* 2. PINNED 3D INTERACTIVE CARD DECK */}
      <section ref={deckRef} id="work" className="relative w-full h-[430svh] bg-[#050505]">
        <div className="sticky top-0 w-full h-[100svh] overflow-hidden brutal-grid flex flex-col justify-between py-20">
          <div className="max-w-5xl w-full mx-auto px-4 sm:px-8 flex items-end justify-between">
            <div>
              <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-[#ccff00] uppercase block mb-1">
                (01) DEPLOYED WEB ARCHIVE
              </span>
              <h2 className="font-brutal font-extrabold text-2xl sm:text-5xl uppercase text-white">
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

      {/* 3. ABOUT: 100% LIQUID TEXT FILL + CLI TERMINAL + INTERACTIVE KINETIC LEDGER */}
      <section
        ref={aboutRef}
        id="about"
        className="relative z-20 bg-[#08080a] border-y border-white/15 py-24 sm:py-32 px-4 sm:px-10"
      >
        <div className="max-w-5xl mx-auto">
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-[#ccff00] uppercase block mb-6">
            (02) ABOUT &amp; ENGINEERING DISCIPLINE
          </span>

          <div className="space-y-1">
            {ABOUT_LINES.map((line, idx) => (
              <LiquidFillLine
                key={idx}
                text={line}
                index={idx}
                total={ABOUT_LINES.length}
                progress={smoothAbout}
              />
            ))}
          </div>

          <InteractiveCliTerminal />

          <KineticLedgerSection />
        </div>
      </section>

      {/* 4. CONTACT & MONUMENTAL 3-LAYER "FAQIH" TYPOGRAPHY FOOTER */}
      <footer
        id="contact"
        ref={footerRef}
        className="relative z-20 bg-[#050505] pt-20 pb-10 px-4 sm:px-10 overflow-hidden"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 pb-20">
          <div className="lg:col-span-6">
            <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-[#ccff00] uppercase block mb-2">
              (04) INITIATE PROJECT
            </span>
            <h2 className="font-brutal font-extrabold text-3xl sm:text-5xl uppercase text-white leading-[0.96] mb-7">
              LET&apos;S BUILD YOUR NEXT WEB SYSTEM.
            </h2>

            <div className="divide-y divide-white/15 border-y border-white/15">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="py-3.5 flex items-center justify-between hover:px-2.5 hover:bg-[#ccff00] hover:text-[#050505] transition-all group"
                >
                  <span className="font-mono-tech text-[11px] text-white/50 group-hover:text-[#050505]/75">
                    {s.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                    {s.value}{" "}
                    <ArrowUpRight
                      size={14}
                      className="text-[#ccff00] group-hover:text-[#050505]"
                    />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-end">
            <form
              onSubmit={handleSubmit}
              className="p-6 rounded-2xl bg-[#0c0c10] border border-white/15 space-y-3.5"
            >
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#ccff00] uppercase block">
                DIRECT DISPATCH
              </span>
              <input
                type="text"
                required
                placeholder="Nama / Perusahaan"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-[#ccff00]"
              />
              <input
                type="email"
                required
                placeholder="Email Anda"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-[#ccff00]"
              />
              <textarea
                rows="3"
                required
                placeholder="Detail proyek website, UI/UX, atau kolaborasi..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-white/15 text-sm text-white focus:outline-none focus:border-[#ccff00]"
              />
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#ccff00] text-[#050505] font-mono-tech text-xs font-bold tracking-[0.16em] uppercase hover:opacity-90 transition-opacity"
              >
                SEND INQUIRY
              </motion.button>
              {sent && (
                <p className="flex items-center gap-2 font-mono-tech text-xs text-[#ccff00]">
                  <Check size={14} /> Membuka aplikasi email...
                </p>
              )}
            </form>
          </div>
        </div>

        {/* MONUMENTAL 3-LAYER KINETIC "FAQIH" TYPOGRAPHIC SCULPTURE */}
        <div className="max-w-5xl mx-auto pt-10 border-t border-white/15 overflow-hidden select-none">
          <div className="relative py-2 flex flex-col items-center justify-center">
            <motion.div
              style={{ x: layer1X }}
              aria-hidden="true"
              className="font-brutal font-extrabold text-[clamp(4.8rem,23vw,18rem)] leading-[0.82] uppercase text-stroke-lime opacity-45 will-change-transform"
            >
              FAQIH
            </motion.div>

            <motion.div
              style={{ y: layer3Y }}
              className="-mt-[0.58em] font-brutal font-extrabold text-[clamp(4.8rem,23vw,18rem)] leading-[0.82] uppercase text-white will-change-transform"
            >
              FAQIH<span className="text-[#ccff00]">.</span>
            </motion.div>

            <motion.div
              style={{ x: layer2X }}
              aria-hidden="true"
              className="-mt-[0.56em] font-brutal font-extrabold text-[clamp(4.8rem,23vw,18rem)] leading-[0.82] uppercase text-stroke-white opacity-30 will-change-transform"
            >
              FAQIH
            </motion.div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono-tech text-[10px] tracking-[0.18em] text-white/50 uppercase">
            <span>ACHMAD FAQIHUDDIN • NEOXS CREATIVE</span>
            <span>JAKARTA, ID — ©2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
