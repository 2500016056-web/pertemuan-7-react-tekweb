import { useEffect, useState } from "react";

const fullName = "M. Rafli Mukhsin";
const initials = "RM";
const tagline = "Information Systems Undergraduate & Full-Stack Web Developer";
const location = "Yogyakarta, Indonesia";
const photo = "bg.jpg";

const sections = [
  { id: "tentang", label: "Tentang", meta: "Profil & Kompetensi" },
  { id: "proyek", label: "Proyek", meta: "Studi Kasus Terpilih" },
];

export default function Header({ scrollProgress = 0 }) {
  const [active, setActive] = useState("tentang");
  const [photoOk, setPhotoOk] = useState(true);
  const [clock, setClock] = useState("");
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  // Jam real-time WIB
  useEffect(() => {
    const updateTime = () => {
      const formatted = new Intl.DateTimeFormat("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(new Date());
      setClock(`${formatted} WIB`);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Scroll-spy antar section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Kalkulasi 3D tilt pada foto profil
  const handleAvatarMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 20,
      rotateY: (x - 0.5) * 20,
      glareX: x * 100,
      glareY: y * 100,
    });
  };

  const resetAvatarTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <header className="relative flex flex-col gap-8 overflow-hidden bg-teal px-6 py-8 text-white md:px-12 lg:sticky lg:top-0 lg:h-screen lg:justify-between lg:px-10">
      {/* Pendaran cahaya latar */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-white/5 blur-3xl"
      />

      {/* Bar telemetri atas */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4 text-[11px] font-medium tracking-wider text-white/60">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          {clock || "YOGYAKARTA"}
        </span>
        <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-gold">
          READ {String(scrollProgress).padStart(2, "0")}%
        </span>
      </div>

      {/* Profil & Avatar 3D */}
      <div className="relative z-10 space-y-5">
        <div
          onMouseMove={handleAvatarMove}
          onMouseLeave={resetAvatarTilt}
          style={{
            transform: `perspective(700px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          }}
          className="group relative inline-block transition-transform duration-200 ease-out"
        >
          <span
            aria-hidden="true"
            className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-gold/70 via-gold/10 to-transparent opacity-75 blur-xs transition-opacity duration-300 group-hover:opacity-100"
          />
          {photoOk ? (
            <div className="relative overflow-hidden rounded-2xl ring-2 ring-gold/80">
              <img
                src={photo}
                alt={`Foto ${fullName}`}
                onError={() => setPhotoOk(false)}
                className="h-28 w-28 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.35), transparent 65%)`,
                }}
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </div>
          ) : (
            <div
              role="img"
              aria-label={`Avatar ${fullName}`}
              className="relative grid h-20 w-20 place-items-center rounded-2xl bg-gold font-serif text-3xl text-teal shadow-lg shadow-black/25"
            >
              {initials}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h1 className="font-serif text-4xl leading-tight tracking-tight text-white">
            {fullName}
          </h1>
          <p className="text-sm leading-relaxed text-white/80">{tagline}</p>
          <p className="flex items-center gap-1.5 pt-0.5 text-xs font-medium text-white/65">
            <svg
              viewBox="0 0 16 16"
              className="h-4 w-4 text-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M8 14s5-4.2 5-8A5 5 0 0 0 3 6c0 3.8 5 8 5 8Z" />
              <circle cx="8" cy="6" r="1.8" />
            </svg>
            {location}
          </p>
        </div>
      </div>

      {/* Navigasi Utama */}
      <nav aria-label="Navigasi utama" className="relative z-10">
        <ul className="space-y-2">
          {sections.map((s, index) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`group flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-300 ${
                    isActive
                      ? "border-gold/40 bg-white/10 text-white shadow-sm"
                      : "border-transparent text-white/60 hover:border-white/10 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-serif text-sm ${
                        isActive ? "text-gold" : "text-white/40 group-hover:text-gold"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-none">{s.label}</p>
                      <p className="mt-1 text-[11px] text-white/50">{s.meta}</p>
                    </div>
                  </div>
                  <span
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? "w-6 bg-gold" : "w-1.5 bg-white/25 group-hover:w-3"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Tombol CTA Ringkas */}
      <div className="relative z-10">
        <a
          href="#proyek"
          className="group inline-flex items-center gap-2 rounded-xl border border-gold/40 bg-gold/10 px-4 py-2.5 text-xs font-semibold tracking-wide text-gold transition-all duration-200 hover:border-gold hover:bg-gold hover:text-teal active:scale-95"
        >
          <span>Lihat proyek</span>
          <span
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-y-0.5"
          >
            ↓
          </span>
        </a>
      </div>
    </header>
  );
}