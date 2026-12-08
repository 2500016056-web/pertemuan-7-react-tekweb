import { useEffect, useState } from "react";

const fullName = "M. Rafli Mukhsin";
const initials = "RM";
const tagline = "Information Systems Undergraduate & Full-Stack Web Developer";
const location = "Yogyakarta, Indonesia";
const photo = "bg.jpg";

const sections = [
  { id: "tentang", number: "01", label: "Tentang", meta: "Profil & kompetensi" },
  { id: "proyek", number: "02", label: "Proyek", meta: "Studi kasus terpilih" },
];

export default function Header() {
  const [active, setActive] = useState("tentang");
  const [photoOk, setPhotoOk] = useState(true);

  // Scroll-spy: tandai section yang sedang dibaca di navigasi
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
    <header className="flex flex-col gap-10 bg-gradient-to-b from-teal to-[#0a2b31] px-6 py-10 text-white md:px-12 lg:sticky lg:top-0 lg:h-screen lg:justify-between lg:border-r-4 lg:border-gold lg:px-10">
      <div className="animate-rise space-y-6">
        {photoOk ? (
          <img
            src={photo}
            alt={`Foto ${fullName}`}
            width="112"
            height="112"
            onError={() => setPhotoOk(false)}
            className="h-28 w-28 rounded-2xl object-cover ring-2 ring-gold ring-offset-4 ring-offset-teal"
          />
        ) : (
          <div
            role="img"
            aria-label={`Avatar ${fullName}`}
            className="grid h-28 w-28 place-items-center rounded-2xl bg-gold font-serif text-4xl text-teal"
          >
            {initials}
          </div>
        )}

        <div className="space-y-3">
          <h1 className="font-serif text-5xl leading-[1.05] text-white">{fullName}</h1>
          <span aria-hidden="true" className="block h-0.5 w-12 rounded-full bg-gold" />
          <p className="text-sm leading-relaxed text-white/85">{tagline}</p>
          <p className="text-sm text-white/70">{location}</p>
        </div>
      </div>

      <div className="space-y-8">
        <nav aria-label="Navigasi utama">
          <ul className="space-y-1">
            {sections.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`group flex items-baseline gap-4 rounded-lg px-3 py-2.5 transition-colors ${
                      isActive ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span
                      className={`font-serif text-lg transition-colors ${
                        isActive ? "text-gold" : "text-white/50 group-hover:text-gold"
                      }`}
                    >
                      {s.number}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{s.label}</span>
                      <span className="block text-xs text-white/60">{s.meta}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href="#proyek"
          className="inline-block rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-teal transition-colors hover:bg-white"
        >
          Lihat proyek saya
        </a>
      </div>
    </header>
  );
}
