import { useEffect, useState } from "react";

const fullName = "M. Rafli Mukhsin";
const initials = "RM";
const tagline = "Information Systems Undergraduate & Full-Stack Web Developer";
const location = "Yogyakarta, Indonesia";
const isOpenToWork = true;
const photo = "bg.jpg"; // simpan fotomu di my-first-react/public/foto.jpg

const sections = [
  { id: "tentang", label: "Tentang" },
  { id: "proyek", label: "Proyek" },
];

export default function Header() {
  const [active, setActive] = useState("tentang");
  const [photoOk, setPhotoOk] = useState(true); // false jika file foto tidak ditemukan

  // tandai bagian yang sedang dibaca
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

  return (
    <header className="flex flex-col gap-8 bg-teal px-6 py-10 text-white md:px-12 lg:sticky lg:top-0 lg:h-screen lg:justify-between lg:px-10">
      <div className="space-y-5">
        {photoOk ? (
          <img
            src={photo}
            alt={`Foto ${fullName}`}
            onError={() => setPhotoOk(false)}
            className="h-28 w-28 rounded-2xl object-cover ring-2 ring-gold ring-offset-4 ring-offset-teal"
          />
        ) : (
          <div
            role="img"
            aria-label={`Avatar ${fullName}`}
            className="grid h-16 w-16 place-items-center rounded-2xl bg-gold font-serif text-2xl text-teal"
          >
            {initials}
          </div>
        )}
        <div className="space-y-2">
          <h1 className="font-serif text-4xl leading-tight">{fullName}</h1>
          <p className="text-sm text-white/75">{tagline}</p>
          <p className="flex items-center gap-1.5 text-sm text-white/75">
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M8 14s5-4.2 5-8A5 5 0 0 0 3 6c0 3.8 5 8 5 8Z" />
              <circle cx="8" cy="6" r="1.8" />
            </svg>
            {location}
          </p>
        </div>
        {isOpenToWork && (
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-gold opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            Available for Internship
          </p>
        )}
      </div>

      <nav aria-label="Navigasi utama">
        <ul className="space-y-1">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "location" : undefined}
                className={`flex items-center gap-3 py-1.5 text-sm transition-colors ${
                  active === s.id ? "font-semibold text-white" : "text-white/60 hover:text-white"
                }`}
              >
                <span className={`h-px transition-all ${active === s.id ? "w-8 bg-gold" : "w-4 bg-white/40"}`} />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a
        href="#proyek"
        className="inline-block self-start rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-teal transition-colors hover:bg-white"
      >
        Lihat proyek
      </a>
    </header>
  );
}
