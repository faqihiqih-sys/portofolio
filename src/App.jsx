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
  Globe,
  Play,
  Eye,
  Zap,
  Copy,
  ChevronDown,
  Maximize2,
  X,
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

const ABOUT_EXPAND_CARDS = [
  {
    counter: "01 / 04",
    title: "Profile",
    subtitle: "Achmad Faqihuddin, S.T.",
    previewUrl: "https://dapurbabali-demo.42web.io",
    accent: "#e2e8f0",
    summary:
      "Sarjana Teknik Informatika (UHAMKA, 2025) berbasis di Jakarta yang membangun aplikasi web full-stack, antarmuka modern, dan alur kerja data yang terstruktur.",
    highlights: [
      "S.T. Teknik Informatika — UHAMKA",
      "Full-Stack Web & UI/UX Development",
      "Berbasis di Jakarta, Indonesia",
    ],
  },
  {
    counter: "02 / 04",
    title: "Systems",
    subtitle: "Web & Database Stack",
    previewUrl: "https://lumea-depo.netlify.app/",
    accent: "#38bdf8",
    summary:
      "Mengembangkan sistem informasi operasional, dashboard data, dan website responsif dengan PHP, MySQL, JavaScript, React, TypeScript, Express.js, serta Supabase.",
    highlights: [
      "PHP, MySQL, SQL & Supabase",
      "JavaScript, React, TypeScript & Express.js",
      "Git, GitHub, Vercel & Netlify",
    ],
  },
  {
    counter: "03 / 04",
    title: "Data",
    subtitle: "MOS Excel & Reporting",
    previewUrl: "https://fashionable-alpha.vercel.app/",
    accent: "#fbbf24",
    summary:
      "Memiliki sertifikasi Microsoft Office Specialist (MOS) Excel 2016 serta pengalaman administrasi operasional, pengolahan data, dan penyusunan laporan terformat.",
    highlights: [
      "Microsoft Office Specialist (MOS) Excel 2016",
      "Administrasi SPPG Kayu Putih & Staf TU",
      "Pengolahan data & rekap laporan presisi",
    ],
  },
  {
    counter: "04 / 04",
    title: "English",
    subtitle: "ITP TOEFL Score 630",
    previewUrl: "https://noctis-perfume-pi.vercel.app/",
    accent: "#c084fc",
    summary:
      "Mencapai skor ITP TOEFL Prediction 630 dengan pemahaman dokumentasi teknis, bacaan akademik, dan komunikasi terstruktur.",
    highlights: [
      "ITP TOEFL Prediction: 630",
      "Listening 63 • Structure 60 • Reading 66",
      "Dokumentasi & riset teknis berbahasa Inggris",
    ],
  },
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

const DOSSIER_ITEMS = [
  {
    index: "01",
    code: "DEG // 2025",
    title: "Sarjana Teknik (S.T.) — Teknik Informatika",
    org: "Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA)",
    badge: "FULL-STACK & UI/UX",
    desc: "Fokus pada pengembangan aplikasi web full-stack, perancangan sistem informasi, manajemen basis data SQL/MySQL, dan rekayasa antarmuka pengguna.",
  },
  {
    index: "02",
    code: "MOS // 2024",
    title: "Microsoft Office Specialist (MOS) — Excel® 2016",
    org: "Microsoft / Certiport Official",
    badge: "CERTIFIED SPECIALIST",
    desc: "Sertifikasi internasional untuk pengolahan data skala besar, formula analitik tingkat lanjut, otomatisasi tabel, dan pelaporan operasional.",
  },
  {
    index: "03",
    code: "TOEFL // 630",
    title: "ITP TOEFL® Prediction — Skor 630",
    org: "Centre of Language Improvement",
    badge: "SCORE 630 / 677",
    desc: "Capaian skor tinggi pada Listening Comprehension (63), Structure & Written Expression (60), dan Reading Comprehension (66).",
  },
  {
    index: "04",
    code: "OPS // 2026",
    title: "Administrasi SPPG Kayu Putih",
    org: "Dapur MBG Kayu Putih • Jakarta Timur",
    badge: "OPERATIONAL ADMIN",
    desc: "Mengelola administrasi operasional unit, pendataan tenaga kerja, koordinasi rekrutmen, serta digitalisasi pelaporan harian.",
  },
  {
    index: "05",
    code: "ADM // 22–25",
    title: "Staf Tata Usaha & Administrasi",
    org: "MTs Imadun Najah",
    badge: "3 YEARS TENURE",
    desc: "Bertanggung jawab atas pengelolaan arsip digital institusi, administrasi akademik, serta penyusunan laporan berkala.",
  },
  {
    index: "06",
    code: "IT // 21–22",
    title: "MBKM IT Support & Layanan Informasi",
    org: "BPTI UHAMKA",
    badge: "SANGAT MEMUASKAN",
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

function StarfieldCanvas({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 2.2 + (i % 4) * 1.1,
      vx: (Math.random() - 0.5) * 1.05,
      vy: (Math.random() - 0.5) * 1.05,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.045,
      alpha: 0.25 + Math.random() * 0.65,
    }));

    const drawFourPointStar = (cx, cy, outerR, rot, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.beginPath();
      const innerR = outerR * 0.24;
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / 4;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(248, 250, 252, ${alpha})`;
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.x += s.vx;
        s.y += s.vy;
        s.angle += s.spin;
        if (s.x < -20) s.x = canvas.width + 20;
        if (s.x > canvas.width + 20) s.x = -20;
        if (s.y < -20) s.y = canvas.height + 20;
        if (s.y > canvas.height + 20) s.y = -20;
        drawFourPointStar(s.x, s.y, s.r * 2.2, s.angle, s.alpha);
      }
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}

function InstantLogoAsset({ className = "w-28 h-28" }) {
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
        // Keep direct path if canvas read is restricted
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
        className={`${className} object-contain drop-shadow-[0_14px_34px_rgba(255,255,255,0.28)] select-none`}
        draggable={false}
      />
    );
  }

  return <span className="font-sharp-metal text-6xl text-white select-none">F</span>;
}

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

// EXPANDING HORIZONTAL INDEX CARDS (INSPIRED BY FRAMER 01/04–04/04 DECK, DARK/MONOCHROME THEME)
function ExpandingAboutCards() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalCard, setModalCard] = useState(null);

  return (
    <div className="mt-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
            (02) ABOUT &amp; PROFILE OVERVIEW
          </span>
          <h2 className="font-brutal font-extrabold text-2xl sm:text-4xl uppercase chrome-text">
            ACHMAD FAQIHUDDIN, S.T.
          </h2>
        </div>
        <span className="font-mono-tech text-[10px] text-white/55 uppercase">
          TAP CARD TO EXPAND • TAP ↗ FOR FULL VIEW
        </span>
      </div>

      {/* Horizontal Expanding Strip on Desktop & Scrollable Row on Mobile */}
      <div className="flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory">
        {ABOUT_EXPAND_CARDS.map((card, idx) => {
          const isExpanded = activeIdx === idx;
          const shotUrl = `https://s0.wp.com/mshots/v1/${encodeURIComponent(
            card.previewUrl
          )}?w=800&h=500`;

          return (
            <motion.div
              key={card.counter}
              layout
              onClick={() => setActiveIdx(idx)}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className={`snap-start shrink-0 rounded-2xl border overflow-hidden cursor-pointer select-none flex flex-col justify-between transition-colors ${
                isExpanded
                  ? "w-[78vw] sm:w-[390px] bg-[#101218] border-white/35 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                  : "w-[44vw] sm:w-[195px] bg-[#090a0e] border-white/15 hover:border-white/30"
              }`}
            >
              {/* Top Header Row (01 / 04 + Expand Button) */}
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
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white hover:text-[#050507] text-white/80 flex items-center justify-center transition-colors"
                >
                  <Maximize2 size={12} />
                </button>
              </div>

              {/* Media Frame */}
              <div className="relative h-36 sm:h-40 w-full bg-[#06070a] overflow-hidden border-y border-white/10">
                <img
                  src={shotUrl}
                  alt={card.title}
                  draggable={false}
                  className={`w-full h-full object-cover object-top transition-all duration-500 ${
                    isExpanded ? "opacity-90 scale-100" : "opacity-55 scale-105"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101218] via-black/30 to-transparent" />
              </div>

              {/* Bottom Copy */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-brutal font-extrabold text-xl sm:text-2xl text-white leading-tight">
                    {card.title}
                  </h3>
                  <p
                    style={{ color: card.accent }}
                    className="font-mono-tech text-[10px] uppercase tracking-[0.12em] mt-0.5"
                  >
                    {card.subtitle}
                  </p>

                  {isExpanded && (
                    <p className="text-xs text-white/80 leading-relaxed mt-3">
                      {card.summary}
                    </p>
                  )}
                </div>

                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] text-white/55">
                  <span>{isExpanded ? "ACTIVE" : "SELECT"}</span>
                  <span>+</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Detail Modal when Maximize Button Clicked */}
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

              <ul className="space-y-2 pt-2 border-t border-white/15 font-mono-tech text-xs text-white/85">
                {modalCard.highlights.map((pt, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-white">✦</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// INTERACTIVE CLI TERMINAL (RUN & CLEAR)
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
    <div className="mt-12 rounded-3xl chrome-bevel border border-white/20 overflow-hidden">
      <div className="px-4 sm:px-6 py-3 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-white" />
          <span className="ml-2 font-mono-tech text-[11px] text-white/60">
            faqih@jakarta:~/system — bash
          </span>
        </div>
        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-slate-300 uppercase flex items-center gap-1.5">
          <Terminal size={12} /> INTERACTIVE CLI
        </span>
      </div>

      <div className="px-4 sm:px-6 py-3 bg-[#07080b] border-b border-white/10 flex flex-wrap gap-2">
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
            className="px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white hover:text-[#050507] border border-white/15 font-mono-tech text-[11px] text-slate-200 font-semibold transition-colors inline-flex items-center gap-1.5"
          >
            <Play size={10} /> {cmd}
          </button>
        ))}
      </div>

      <div
        ref={scrollBoxRef}
        className="p-4 sm:p-6 h-56 overflow-y-auto font-mono-tech text-xs sm:text-[13px] space-y-4"
      >
        {history.length === 0 && (
          <p className="text-white/40">
            Terminal bersih. Klik perintah di atas atau ketik{" "}
            <span className="text-white">help</span>.
          </p>
        )}
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center gap-2 text-slate-300">
              <span>faqih@jakarta:~$</span>
              <span className="text-white font-semibold">{entry.cmd}</span>
            </div>
            <div className="pl-3 border-l border-white/30 space-y-1 text-white/85">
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
        className="px-4 sm:px-6 py-3 bg-[#07080b] border-t border-white/10 flex items-center gap-2 font-mono-tech text-xs"
      >
        <span className="text-white shrink-0">✦</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ketik perintah (help, projects, skills, clear)..."
          className="w-full bg-transparent text-white focus:outline-none placeholder:text-white/30"
        />
        <button
          type="submit"
          className="px-3.5 py-1 rounded-full bg-white text-[#050507] font-bold text-[10px] uppercase shrink-0"
        >
          RUN
        </button>
      </form>
    </div>
  );
}

// EXPANDABLE INDEX ROWS WITH SHARED LAYOUTID
function ExpandableDossierList() {
  const [openIndex, setOpenIndex] = useState("01");

  return (
    <div className="mt-20">
      <div className="mb-8">
        <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
          (03) EXPANDABLE DOSSIER INDEX
        </span>
        <h3 className="font-brutal font-extrabold text-2xl sm:text-4xl uppercase chrome-text">
          CREDENTIALS &amp; EXPERIENCE
        </h3>
      </div>

      <div className="border-t border-white/20 divide-y divide-white/20">
        {DOSSIER_ITEMS.map((item) => {
          const isOpen = openIndex === item.index;
          return (
            <div key={item.index} className="relative bg-[#07080b]">
              {isOpen && (
                <motion.div
                  layoutId="activeDossierMarker"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-white"
                />
              )}

              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? "" : item.index)}
                className="w-full py-5 px-3 sm:px-5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono-tech text-xs font-bold text-slate-400 shrink-0">
                    /{item.index}
                  </span>
                  <span className="font-brutal font-extrabold text-lg sm:text-2xl uppercase text-white truncate">
                    {item.title}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="hidden sm:inline-block font-mono-tech text-[10px] tracking-[0.16em] text-white/60 uppercase">
                    {item.code}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-white transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-12 pb-6 pt-1 space-y-3 border-t border-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono-tech text-xs text-slate-300 uppercase tracking-[0.1em]">
                          {item.org}
                        </p>
                        <span className="px-2.5 py-0.5 rounded-full bg-white text-[#050507] font-mono-tech text-[9.5px] font-bold uppercase">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-sm text-white/80 leading-relaxed max-w-3xl">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EditorialContactSplit({ formData, setFormData, handleSubmit, sent }) {
  const [copiedKey, setCopiedKey] = useState("");

  const copyText = (key, val) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16">
      <div className="lg:col-span-6">
        <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-2">
          (04) DIRECT DISPATCH
        </span>
        <h2 className="font-brutal font-extrabold text-3xl sm:text-5xl uppercase chrome-text leading-[0.96] mb-6">
          LET&apos;S BUILD YOUR NEXT WEB SYSTEM.
        </h2>

        <div className="divide-y divide-white/15 border-t border-white/15">
          {SOCIALS.map((s, idx) => (
            <div
              key={s.label}
              className="py-3 flex items-center justify-between gap-2 group"
            >
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex-1 flex items-center justify-between hover:pl-2 transition-all"
              >
                <span className="font-mono-tech text-[11px] text-white/50 group-hover:text-white transition-colors">
                  0{idx + 1} / {s.label}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 group-hover:text-white">
                  {s.value}
                  <ArrowUpRight size={14} className="text-slate-400 group-hover:text-white" />
                </span>
              </a>

              {(s.label === "WHATSAPP" || s.label === "EMAIL") && (
                <button
                  type="button"
                  onClick={() => copyText(s.label, s.value)}
                  title={`Salin ${s.label}`}
                  className="ml-2 p-1.5 rounded-lg border border-white/15 hover:border-white text-white/60 hover:text-white transition-colors"
                >
                  {copiedKey === s.label ? <Check size={12} /> : <Copy size={12} />}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-6 flex flex-col justify-end lg:border-l lg:border-white/15 lg:pl-10">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[11px] tracking-[0.2em] text-slate-300 uppercase">
              TRANSMIT BRIEF
            </span>
            <span className="font-mono-tech text-[10px] text-white/45 uppercase">
              FAQIH@JAKARTA
            </span>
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
              03 // DETAIL KEBUTUHAN PROYEK
            </label>
            <textarea
              rows="3"
              required
              placeholder="Web aplikasi, dashboard operasional, UI/UX, atau kolaborasi..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full py-2.5 bg-transparent border-b border-white/25 text-sm text-white focus:outline-none focus:border-white placeholder:text-white/25 transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-xl bg-white text-[#050507] font-mono-tech text-xs font-bold tracking-[0.2em] uppercase hover:bg-slate-200 transition-colors flex items-center justify-between px-5"
          >
            <span>SEND DISPATCH</span>
            <span>↗</span>
          </button>

          {sent && (
            <p className="flex items-center gap-2 font-mono-tech text-xs text-white">
              <Check size={14} /> Membuka aplikasi email...
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

function SharpMetalCrownFooter() {
  const [burst, setBurst] = useState(false);

  const triggerBurst = () => {
    setBurst(true);
    setTimeout(() => setBurst(false), 550);
  };

  return (
    <div className="max-w-5xl mx-auto pt-8 border-t border-white/20 overflow-hidden select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-6 font-mono-tech text-[10px] tracking-[0.18em] text-white/55 uppercase">
        <span>ACHMAD FAQIHUDDIN, S.T. • NEOXS CREATIVE • FQH STUDIO</span>
        <div className="flex items-center gap-3">
          <span>JAKARTA — ©2026</span>
          <button
            type="button"
            onClick={triggerBurst}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-white/25 hover:bg-white hover:text-[#050507] text-white transition-colors"
          >
            <Zap size={10} /> GLITCH
          </button>
        </div>
      </div>

      <div
        onClick={triggerBurst}
        className="relative py-4 w-full flex items-center justify-center text-center cursor-pointer"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center font-sharp-metal text-[clamp(5.2rem,25vw,14.5rem)] leading-[0.82] glitch-rapid-cyan ${
            burst ? "opacity-95 -translate-x-2" : ""
          }`}
        >
          Faqih.
        </div>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center font-sharp-metal text-[clamp(5.2rem,25vw,14.5rem)] leading-[0.82] glitch-rapid-rose ${
            burst ? "opacity-95 translate-x-2" : ""
          }`}
        >
          Faqih.
        </div>

        <div
          className={`relative z-10 w-full font-sharp-metal text-[clamp(5.2rem,25vw,14.5rem)] leading-[0.82] chrome-text glitch-rapid-master ${
            burst ? "skew-x-12" : ""
          } transition-transform duration-100`}
        >
          Faqih.
        </div>
      </div>
    </div>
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
      current += Math.floor(Math.random() * 9) + 6;
      if (current >= 100) {
        setCount(100);
        clearInterval(timer);
        setTimeout(() => {
          setLoaded(true);
          document.body.style.overflow = "";
        }, 320);
      } else {
        setCount(current);
      }
    }, 55);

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

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 180, damping: 24 });
  const heroClipBottom = useTransform(smoothHero, [0, 1], [0, 38]);
  const heroClipPath = useTransform(
    heroClipBottom,
    (b) => `inset(0 0 ${b}% 0)`
  );
  const rulerWidth = useTransform(smoothHero, [0, 1], ["20%", "100%"]);

  const { scrollYProgress: deckScroll } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const smoothDeck = useSpring(deckScroll, {
    stiffness: 155,
    damping: 26,
    mass: 0.25,
  });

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
    <div className="min-h-screen bg-[#050507] text-[#f4f4f6] selection:bg-white selection:text-[#050507]">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="starfield-loader"
            initial={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-[#050507] flex flex-col items-center justify-center px-6 text-center select-none will-change-[clip-path]"
          >
            <StarfieldCanvas active={!loaded} />

            <div className="relative z-10 flex flex-col items-center">
              <InstantLogoAsset className="w-28 h-28 sm:w-32 sm:h-32 mb-4" />
              <div className="font-mono-tech text-xs sm:text-sm tracking-[0.28em] text-white font-bold">
                ✦ {String(count).padStart(3, "0")}%
              </div>
              <div className="mt-3 w-48 sm:w-64 h-[2px] bg-white/15 overflow-hidden">
                <div
                  style={{ width: `${count}%` }}
                  className="h-full bg-white transition-all duration-75"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="fixed top-4 inset-x-0 z-50 px-3 flex justify-center pointer-events-none">
        <nav
          className={`pointer-events-auto flex items-center gap-4 sm:gap-7 px-5 py-2.5 rounded-full backdrop-blur-md border font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase transition-all duration-300 ${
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
          <a href="#contact" className="text-white/65 hover:text-white transition-colors">
            CONTACT
          </a>
          <span className="pl-2 border-l border-white/15 text-slate-300 font-bold">
            {String(scrollPct).padStart(2, "0")}%
          </span>
        </nav>
      </header>

      <section
        ref={heroRef}
        id="home"
        className="relative w-full h-[100svh] overflow-hidden obsidian-mesh flex flex-col justify-between pt-20 pb-0"
      >
        <div className="relative z-10 px-4 sm:px-10 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-white/55 uppercase">
          <span>[00] ACHMAD FAQIHUDDIN, S.T.</span>
          <span className="text-slate-300">JKT // {String(scrollPct).padStart(3, "0")}%</span>
        </div>

        <motion.div
          style={{ clipPath: heroClipPath }}
          className="relative z-10 my-auto px-4 sm:px-10 max-w-6xl w-full mx-auto will-change-[clip-path]"
        >
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-white text-[#050507] font-mono-tech text-[10px] font-bold tracking-[0.18em] uppercase">
              FULL-STACK DEVELOPER
            </span>
            <span className="px-3 py-1 border border-white/20 text-white/80 font-mono-tech text-[10px] tracking-[0.18em] uppercase">
              UI/UX ARCHITECT
            </span>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={loaded ? { clipPath: "inset(0 0 0% 0)" } : {}}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="font-brutal font-extrabold text-[clamp(3.4rem,15vw,12rem)] leading-[0.85] uppercase chrome-text"
            >
              FAQIH<span className="text-white">.</span>
            </motion.h1>
          </div>

          <div className="overflow-hidden mt-2 flex flex-wrap items-baseline gap-3">
            <motion.span
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={loaded ? { clipPath: "inset(0 0 0% 0)" } : {}}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
              className="font-sharp-metal text-[clamp(2rem,7.8vw,6rem)] leading-[0.95] text-white"
            >
              Digital
            </motion.span>
            <motion.p
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={loaded ? { clipPath: "inset(0 0 0% 0)" } : {}}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
              className="font-brutal font-extrabold text-[clamp(1.5rem,6.5vw,5.5rem)] leading-[0.94] uppercase text-stroke-chrome"
            >
              SYSTEMS
            </motion.p>
          </div>

          <div className="mt-6 w-full h-[1px] bg-white/15 overflow-hidden">
            <motion.div
              style={{ width: rulerWidth }}
              className="h-full bg-white will-change-transform"
            />
          </div>

          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-white/70 max-w-md leading-relaxed">
              Membangun aplikasi web full-stack, sistem operasional berbasis data, dan
              pengalaman antarmuka presisi di bawah{" "}
              <span className="text-white font-semibold">NEOXS CREATIVE</span>.
            </p>
            <a
              href="#work"
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#050507] font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-slate-200 transition-colors"
            >
              EXPLORE 05 LIVE WEBSITES <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        <div className="relative z-10 bg-gradient-to-r from-slate-200 via-white to-slate-200 text-[#050507] py-2.5 overflow-hidden select-none border-t border-white">
          <div className="animate-tape font-mono-tech text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase">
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

      <section
        id="about"
        className="relative z-20 bg-[#07080b] border-y border-white/15 py-24 sm:py-32 px-4 sm:px-10"
      >
        <div className="max-w-5xl mx-auto">
          <ExpandingAboutCards />

          <InteractiveCliTerminal />

          <ExpandableDossierList />
        </div>
      </section>

      <footer
        id="contact"
        className="relative z-20 bg-[#050507] pt-20 pb-10 px-4 sm:px-10 overflow-hidden"
      >
        <EditorialContactSplit
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          sent={sent}
        />

        <SharpMetalCrownFooter />
      </footer>
    </div>
  );
}
