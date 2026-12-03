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

const ABOUT_LINES = [
  "SAYA MERANCANG SISTEM WEB PRESISI",
  "YANG MENYATUKAN REKAYASA DATA,",
  "ARSITEKTUR FULL-STACK, DAN",
  "ESTETIKA DIGITAL BERKARAKTER.",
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
    "STUDIO   : NEOXS CREATIVE & FQH Studio",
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
    shortLabel: "S.T. INFORMATIKA",
    title: "Sarjana Teknik (S.T.) — Teknik Informatika",
    org: "Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA)",
    badge: "FULL-STACK & UI/UX",
    desc: "Fokus pada pengembangan aplikasi web full-stack, perancangan sistem informasi, manajemen basis data SQL/MySQL, dan rekayasa antarmuka pengguna.",
  },
  {
    index: "02",
    code: "MOS // 2024",
    shortLabel: "MOS EXCEL 2016",
    title: "Microsoft Office Specialist (MOS) — Excel® 2016",
    org: "Microsoft / Certiport Official",
    badge: "CERTIFIED SPECIALIST",
    desc: "Sertifikasi internasional untuk pengolahan data skala besar, formula analitik tingkat lanjut, otomatisasi tabel, dan pelaporan operasional.",
  },
  {
    index: "03",
    code: "TOEFL // 630",
    shortLabel: "ITP TOEFL 630",
    title: "ITP TOEFL® Prediction — Skor 630",
    org: "Centre of Language Improvement",
    badge: "SCORE 630 / 677",
    desc: "Capaian skor tinggi pada Listening Comprehension (63), Structure & Written Expression (60), dan Reading Comprehension (66).",
  },
  {
    index: "04",
    code: "OPS // 2026",
    shortLabel: "ADMIN SPPG",
    title: "Administrasi SPPG Kayu Putih",
    org: "Dapur MBG Kayu Putih • Jakarta Timur",
    badge: "OPERATIONAL ADMIN",
    desc: "Mengelola administrasi operasional unit, pendataan tenaga kerja, koordinasi rekrutmen, serta digitalisasi pelaporan harian.",
  },
  {
    index: "05",
    code: "ADM // 22–25",
    shortLabel: "STAF TATA USAHA",
    title: "Staf Tata Usaha & Administrasi",
    org: "MTs Imadun Najah",
    badge: "3 YEARS TENURE",
    desc: "Bertanggung jawab atas pengelolaan arsip digital institusi, administrasi akademik, serta penyusunan laporan berkala.",
  },
  {
    index: "06",
    code: "IT // 21–22",
    shortLabel: "BPTI UHAMKA",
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

// STARFIELD PARTICLE CANVAS FOR PRELOADER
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
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.04,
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

// INSTANT LOGO FROM public/assets/img/Logo.png + AUTO-CROPPED OBSIDIAN FAVICON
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

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040406] via-[#040406]/35 to-black/45" />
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
            <span className="px-3 py-1 rounded-full bg-white text-[#040406] font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase">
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#040406] font-mono-tech text-xs font-bold tracking-[0.15em] uppercase hover:bg-slate-200 transition-colors"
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

// LIQUID SILVER FILL + COUNTER-ROTATION & LATERAL SCROLL KINEMATICS
function KineticAboutLine({ text, index, total, progress }) {
  const step = 0.82 / total;
  const start = index * step;
  const end = Math.min(0.92, start + step * 1.35);

  const bgSize = useTransform(progress, [start, end], ["0% 100%", "100% 100%"]);
  const shiftX = useTransform(
    progress,
    [0, 0.5, 1],
    [index % 2 === 0 ? -36 : 36, 0, index % 2 === 0 ? 24 : -24]
  );
  const rotZ = useTransform(
    progress,
    [0, 0.5, 1],
    [index % 2 === 0 ? -1.4 : 1.4, 0, index % 2 === 0 ? 0.9 : -0.9]
  );

  return (
    <motion.div
      style={{ x: shiftX, rotateZ: rotZ }}
      className="relative block overflow-visible will-change-transform"
    >
      <span className="block font-brutal font-extrabold text-[clamp(1.2rem,4.3vw,3.2rem)] uppercase leading-[1.15] text-white/15 select-none">
        {text}
      </span>
      <motion.span
        style={{
          backgroundImage:
            "linear-gradient(90deg, #94a3b8 0%, #ffffff 30%, #e2e8f0 70%, #ffffff 100%)",
          backgroundRepeat: "no-repeat",
          backgroundSize: bgSize,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
        className="absolute inset-0 block font-brutal font-extrabold text-[clamp(1.2rem,4.3vw,3.2rem)] uppercase leading-[1.15] will-change-transform"
      >
        {text}
      </motion.span>
    </motion.div>
  );
}

// SCROLL-DRIVEN CLI TERMINAL
function InteractiveCliTerminal({ scrollProgress }) {
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      lines: CLI_RESPONSES.whoami,
    },
  ]);
  const [input, setInput] = useState("");
  const scrollBoxRef = useRef(null);

  const cliRotateX = useTransform(scrollProgress, [0.1, 0.55, 0.95], [10, 0, -6]);
  const cliScale = useTransform(scrollProgress, [0.1, 0.55, 0.95], [0.92, 1.02, 0.97]);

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
    <div style={{ perspective: "1200px" }} className="mt-14">
      <motion.div
        style={{ rotateX: cliRotateX, scale: cliScale }}
        className="chrome-bevel border-l-4 border-white overflow-hidden will-change-transform"
      >
        <div className="px-4 sm:px-6 py-3 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-white/30 rotate-45" />
            <span className="w-2.5 h-2.5 bg-white/60 rotate-45" />
            <span className="w-2.5 h-2.5 bg-white rotate-45" />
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
              className="px-3 py-1.5 bg-white/[0.04] hover:bg-white hover:text-[#040406] border border-white/15 font-mono-tech text-[11px] text-slate-200 font-semibold transition-colors inline-flex items-center gap-1.5"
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
            placeholder="Ketik perintah (help, projects, skills)..."
            className="w-full bg-transparent text-white focus:outline-none placeholder:text-white/30"
          />
          <button
            type="submit"
            className="px-3 py-1 bg-white text-[#040406] font-bold text-[10px] uppercase shrink-0"
          >
            RUN
          </button>
        </form>
      </motion.div>
    </div>
  );
}

// SCROLL-DRIVEN KINETIC STACK & INDEX RAIL (NO MERE FADE)
function KineticDossierStack() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const stackSectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: stackSectionRef,
    offset: ["start end", "end start"],
  });
  const smoothStack = useSpring(scrollYProgress, { stiffness: 170, damping: 24 });

  // Continuous scroll-linked transforms across the dossier block
  const railX = useTransform(smoothStack, [0, 0.5, 1], [-28, 0, 28]);
  const cardRotateX = useTransform(smoothStack, [0, 0.5, 1], [12, 0, -10]);
  const cardRotateZ = useTransform(smoothStack, [0, 0.5, 1], [-2.5, 0, 2.5]);
  const cardScale = useTransform(smoothStack, [0, 0.5, 1], [0.93, 1.02, 0.95]);
  const ghostOffsetY = useTransform(smoothStack, [0, 1], [48, -48]);

  const activeItem = DOSSIER_ITEMS[selectedIdx];

  return (
    <div ref={stackSectionRef} className="mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
        <div>
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-1">
            (03) SCROLL-LINKED KINETIC STACK
          </span>
          <h3 className="font-brutal font-extrabold text-2xl sm:text-4xl uppercase chrome-text">
            CREDENTIALS &amp; EXPERIENCE
          </h3>
        </div>
        <span className="font-mono-tech text-[10px] text-white/50 uppercase">
          SCROLL TO WARP • SELECT NODE 01–06
        </span>
      </div>

      {/* Horizontal Index Strip Driven by Scroll */}
      <motion.div
        style={{ x: railX }}
        className="flex flex-wrap sm:grid sm:grid-cols-6 gap-2 mb-6 will-change-transform"
      >
        {DOSSIER_ITEMS.map((item, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <motion.button
              key={item.index}
              type="button"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSelectedIdx(idx)}
              className={`px-3.5 py-3 text-left border-b-2 transition-colors ${
                isSelected
                  ? "bg-white text-[#040406] border-white"
                  : "bg-white/[0.02] text-white border-white/15 hover:border-white/50"
              }`}
            >
              <div className="font-mono-tech text-[10px] font-bold opacity-70">
                /{item.index}
              </div>
              <div className="font-brutal font-extrabold text-xs sm:text-sm uppercase truncate mt-0.5">
                {item.shortLabel}
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Stacked Depth Plates Driven by Scroll */}
      <div style={{ perspective: "1300px" }} className="relative">
        {/* Back Ghost Depth Layer */}
        <motion.div
          style={{ y: ghostOffsetY, rotateZ: -2 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 -bottom-3 h-full border border-white/10 bg-white/[0.015] will-change-transform"
        />

        <motion.div
          style={{
            rotateX: cardRotateX,
            rotateZ: cardRotateZ,
            scale: cardScale,
          }}
          className="relative chrome-bevel border-t-2 border-white p-6 sm:p-9 will-change-transform"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.index}
              initial={{ opacity: 0, x: 26, rotateY: -6 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -26, rotateY: 6 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-white/15 pb-4 md:pb-0 md:pr-6">
                <div className="font-brutal font-extrabold text-5xl sm:text-6xl chrome-text leading-none">
                  {activeItem.index}
                </div>
                <div className="font-mono-tech text-[10px] tracking-[0.22em] text-slate-400 uppercase mt-2">
                  {activeItem.code}
                </div>
                <div className="mt-3 inline-block px-2.5 py-1 bg-white text-[#040406] font-mono-tech text-[10px] font-bold uppercase">
                  {activeItem.badge}
                </div>
              </div>

              <div className="md:col-span-8">
                <h4 className="font-brutal font-extrabold text-2xl sm:text-3xl uppercase text-white leading-tight">
                  {activeItem.title}
                </h4>
                <p className="font-mono-tech text-xs text-slate-300 uppercase tracking-[0.12em] mt-1.5 mb-4">
                  {activeItem.org}
                </p>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  {activeItem.desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

// EDITORIAL SPLIT CONTACT (NO GENERIC BOXED TEMPLATE)
function EditorialContactSplit({ formData, setFormData, handleSubmit, sent, scrollProgress }) {
  const [copiedKey, setCopiedKey] = useState("");
  const rightColumnY = useTransform(scrollProgress, [0, 1], [36, -18]);

  const copyText = (key, val) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16">
      {/* Left: Direct Channels */}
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
                  className="ml-2 p-1.5 border border-white/15 hover:border-white text-white/60 hover:text-white transition-colors"
                >
                  {copiedKey === s.label ? <Check size={12} /> : <Copy size={12} />}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right: Open Editorial Form with Bottom-Line Brutalist Inputs */}
      <motion.div
        style={{ y: rightColumnY }}
        className="lg:col-span-6 flex flex-col justify-end lg:border-l lg:border-white/15 lg:pl-10 will-change-transform"
      >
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

          <motion.button
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.96 }}
            type="submit"
            className="w-full py-4 bg-white text-[#040406] font-mono-tech text-xs font-bold tracking-[0.2em] uppercase hover:bg-slate-200 transition-colors flex items-center justify-between px-5"
          >
            <span>SEND DISPATCH</span>
            <span>↗</span>
          </motion.button>

          {sent && (
            <p className="flex items-center gap-2 font-mono-tech text-xs text-white">
              <Check size={14} /> Membuka aplikasi email...
            </p>
          )}
        </form>
      </motion.div>
    </div>
  );
}

// MONUMENTAL ASYMMETRIC FOOTER WITH SHARP-METAL FONT & FAST GLITCH
function MonumentalGlitchFooter({ footerScroll }) {
  const [burst, setBurst] = useState(false);

  const scaleVal = useTransform(footerScroll, [0, 1], [0.9, 1.05]);
  const shiftX = useTransform(footerScroll, [0, 1], [-28, 14]);

  const triggerBurst = () => {
    setBurst(true);
    setTimeout(() => setBurst(false), 550);
  };

  return (
    <div className="max-w-5xl mx-auto pt-10 border-t border-white/20 overflow-hidden select-none">
      <div className="flex flex-col-reverse lg:flex-row lg:items-end justify-between gap-8">
        {/* Sharp Gothic/Metal Glitch Wordmark */}
        <motion.div
          style={{ scale: scaleVal, x: shiftX }}
          onClick={triggerBurst}
          className="relative py-3 cursor-pointer will-change-transform"
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 flex items-center font-sharp-metal text-[clamp(4.6rem,22vw,13rem)] leading-[0.84] glitch-fast-cyan ${
              burst ? "opacity-95 -translate-x-2" : ""
            }`}
          >
            Faqih.
          </div>

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 flex items-center font-sharp-metal text-[clamp(4.6rem,22vw,13rem)] leading-[0.84] glitch-fast-rose ${
              burst ? "opacity-95 translate-x-2" : ""
            }`}
          >
            Faqih.
          </div>

          <div
            className={`relative z-10 font-sharp-metal text-[clamp(4.6rem,22vw,13rem)] leading-[0.84] chrome-text glitch-fast-master ${
              burst ? "skew-x-12 scale-[1.04]" : ""
            } transition-transform duration-100`}
          >
            Faqih.
          </div>
        </motion.div>

        {/* Right Editorial Colophon */}
        <div className="flex flex-col lg:items-end justify-between gap-4 font-mono-tech text-[10px] tracking-[0.18em] text-white/55 uppercase">
          <button
            type="button"
            onClick={triggerBurst}
            className="self-start lg:self-end inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/25 hover:bg-white hover:text-[#040406] text-white transition-colors"
          >
            <Zap size={11} /> TRIGGER GLITCH
          </button>

          <div className="lg:text-right space-y-1">
            <p className="text-white font-semibold">ACHMAD FAQIHUDDIN, S.T.</p>
            <p>NEOXS CREATIVE • FQH STUDIO</p>
            <p>JAKARTA, INDONESIA — ©2026</p>
          </div>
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

  // HERO KINETIC SCROLL CHOREOGRAPHY
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHero = useSpring(heroScroll, { stiffness: 175, damping: 24 });
  const heroTitleX = useTransform(smoothHero, [0, 1], ["0%", "-20%"]);
  const heroSubX = useTransform(smoothHero, [0, 1], ["0%", "20%"]);
  const heroSkew = useTransform(smoothHero, [0, 1], [0, -9]);
  const heroScale = useTransform(smoothHero, [0, 1], [1, 0.9]);
  const railMetaY = useTransform(smoothHero, [0, 1], [0, -45]);
  const heroOpacity = useTransform(smoothHero, [0, 0.85], [1, 0]);

  // 3D CARD DECK SCROLL
  const { scrollYProgress: deckScroll } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });
  const smoothDeck = useSpring(deckScroll, {
    stiffness: 155,
    damping: 26,
    mass: 0.25,
  });

  // ABOUT SCROLL PROGRESS
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start 85%", "center 40%"],
  });
  const smoothAbout = useSpring(aboutScroll, { stiffness: 140, damping: 24 });

  // FOOTER SCROLL PROGRESS
  const { scrollYProgress: footerScroll } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const smoothFooter = useSpring(footerScroll, { stiffness: 160, damping: 24 });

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
    <div className="min-h-screen bg-[#040406] text-[#f4f4f6] selection:bg-white selection:text-[#040406]">
      {/* STARFIELD & SHUTTER PRELOADER */}
      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="shutter-loader"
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
                className="flex-1 h-full bg-[#06070a] border-r border-white/10 last:border-r-0"
              />
            ))}

            <StarfieldCanvas active={!loaded} />

            <motion.div
              exit={{ scale: 1.15, rotate: 6, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6 text-center"
            >
              <InstantLogoAsset className="w-24 h-24 sm:w-28 sm:h-28 mb-4" />
              <div className="font-mono-tech text-xs sm:text-sm tracking-[0.28em] text-white font-bold">
                ✦ {String(count).padStart(3, "0")}%
              </div>
              <div className="mt-3 w-44 sm:w-60 h-[1.5px] bg-white/15 overflow-hidden">
                <div
                  style={{ width: `${count}%` }}
                  className="h-full bg-white transition-all duration-75"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SCROLL-REACTIVE FLOATING CAPSULE NAVBAR */}
      <header className="fixed top-4 inset-x-0 z-50 px-3 flex justify-center pointer-events-none">
        <nav
          className={`pointer-events-auto flex items-center gap-4 sm:gap-7 px-5 py-2.5 rounded-full backdrop-blur-md border font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] uppercase transition-all duration-300 ${
            scrolledNav
              ? "bg-[#11131a]/95 border-white/30 shadow-[0_12px_35px_rgba(0,0,0,0.85)] scale-[0.98]"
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

      {/* 1. SPLIT KINETIC TYPOGRAPHY HERO */}
      <section
        ref={heroRef}
        id="home"
        className="relative w-full h-[100svh] overflow-hidden obsidian-mesh flex flex-col justify-between pt-20 pb-0"
      >
        <div className="relative z-10 px-4 sm:px-10 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-white/55 uppercase">
          <span>[00] ACHMAD FAQIHUDDIN, S.T.</span>
          <span className="text-slate-300">SCROLL // {String(scrollPct).padStart(3, "0")}%</span>
        </div>

        <motion.div
          style={{
            opacity: heroOpacity,
            skewY: heroSkew,
            scale: heroScale,
          }}
          className="relative z-10 my-auto px-4 sm:px-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 items-end gap-8 will-change-transform"
        >
          <div className="lg:col-span-9">
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={loaded ? { y: "0%" } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
                style={{ x: heroTitleX }}
                className="font-brutal font-extrabold text-[clamp(3.4rem,15vw,12rem)] leading-[0.85] uppercase chrome-text will-change-transform"
              >
                FAQIH<span className="text-white">.</span>
              </motion.h1>
            </div>

            <div className="overflow-hidden mt-2 flex flex-wrap items-baseline gap-3">
              <motion.span
                initial={{ y: "100%" }}
                animate={loaded ? { y: "0%" } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.18 }}
                style={{ x: heroSubX }}
                className="font-sharp-metal text-[clamp(2rem,7.8vw,6rem)] leading-[0.95] text-white will-change-transform"
              >
                Digital
              </motion.span>
              <motion.p
                initial={{ y: "100%" }}
                animate={loaded ? { y: "0%" } : {}}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
                style={{ x: heroSubX }}
                className="font-brutal font-extrabold text-[clamp(1.5rem,6.5vw,5.5rem)] leading-[0.94] uppercase text-stroke-chrome will-change-transform"
              >
                SYSTEMS
              </motion.p>
            </div>
          </div>

          {/* Right Editorial Coordinate & Action Rail */}
          <motion.div
            style={{ y: railMetaY }}
            className="lg:col-span-3 flex flex-col justify-between lg:items-end lg:text-right border-t lg:border-t-0 lg:border-l border-white/15 pt-4 lg:pt-0 lg:pl-6 gap-4 will-change-transform"
          >
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-white/55 uppercase space-y-1">
              <p className="text-white font-semibold">JAKARTA, ID</p>
              <p>06°12&apos;S 106°50&apos;E</p>
              <p>NEOXS CREATIVE</p>
            </div>

            <a
              href="#work"
              className="self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 bg-white text-[#040406] font-mono-tech text-[11px] font-bold tracking-[0.16em] uppercase hover:bg-slate-200 transition-colors"
            >
              05 LIVE WEBSITES <ArrowUpRight size={15} />
            </a>
          </motion.div>
        </motion.div>

        <div className="relative z-10 bg-gradient-to-r from-slate-200 via-white to-slate-200 text-[#040406] py-2.5 overflow-hidden select-none border-t border-white">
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

      {/* 2. PINNED 3D INTERACTIVE CARD DECK */}
      <section ref={deckRef} id="work" className="relative w-full h-[430svh] bg-[#040406]">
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

      {/* 3. ABOUT: KINETIC COUNTER-SHIFT + SCROLL CLI + SCROLL-LINKED KINETIC STACK */}
      <section
        ref={aboutRef}
        id="about"
        className="relative z-20 bg-[#07080b] border-y border-white/15 py-24 sm:py-32 px-4 sm:px-10"
      >
        <div className="max-w-5xl mx-auto">
          <span className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-400 uppercase block mb-6">
            (02) ABOUT &amp; ENGINEERING DISCIPLINE
          </span>

          <div className="space-y-1">
            {ABOUT_LINES.map((line, idx) => (
              <KineticAboutLine
                key={idx}
                text={line}
                index={idx}
                total={ABOUT_LINES.length}
                progress={smoothAbout}
              />
            ))}
          </div>

          <InteractiveCliTerminal scrollProgress={smoothAbout} />

          <KineticDossierStack />
        </div>
      </section>

      {/* 4. EDITORIAL CONTACT & MONUMENTAL SHARP-METAL GLITCH FOOTER */}
      <footer
        id="contact"
        ref={footerRef}
        className="relative z-20 bg-[#040406] pt-20 pb-12 px-4 sm:px-10 overflow-hidden"
      >
        <EditorialContactSplit
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          sent={sent}
          scrollProgress={smoothFooter}
        />

        <MonumentalGlitchFooter footerScroll={smoothFooter} />
      </footer>
    </div>
  );
}
