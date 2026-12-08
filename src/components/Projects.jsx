import { useEffect, useState } from "react";

const projects = [
  {
    id: 1,
    title: "HRIS Recruitment Management System",
    year: "2026",
    role: "Full-Stack Developer",
    description:
      "Aplikasi manajemen rekrutmen karyawan berbasis Laravel dan MySQL dengan implementasi skema DBML, Two-Phase Locking, serta Optimistic Concurrency Control.",
    architecture:
      "Menggunakan mekanisme penguncian transaksi berlapis untuk mencegah race condition saat pemrosesan seleksi kandidat secara bersamaan.",
    metrics: ["Zero Race-Condition", "DBML Normalized", "Role-Based Access"],
    tech: ["Laravel", "MySQL", "DBML", "Bootstrap"],
    isCompleted: true,
    isFeatured: true,
  },
  {
    id: 2,
    title: "COBIT IT Governance Assessment — Kedai Inn",
    year: "2026",
    role: "IT Governance Analyst",
    description:
      "Evaluasi tata kelola operasional sistem POS tablet dan transaksi pembayaran QRIS menggunakan kerangka kerja COBIT untuk peningkatan kontrol layanan.",
    architecture:
      "Pemetaan proses transaksi kasir dengan BPMN yang diselaraskan pada domain kontrol operasional dan audit rekonsiliasi pembayaran digital.",
    metrics: ["POS & QRIS Audit", "BPMN Process Map", "Control Matrix"],
    tech: ["COBIT", "BPMN", "System Audit"],
    isCompleted: true,
    isFeatured: false,
  },
  {
    id: 3,
    title: "Task Tracker CRUD Web Application",
    year: "2026",
    role: "Web Developer",
    description:
      "Aplikasi pencatatan dan pelacakan progres tugas harian dengan fitur manajemen status prioritas, validasi form, dan antarmuka responsif.",
    architecture:
      "Arsitektur MVC dengan validasi sisi server, filter status dinamis, serta komponen antarmuka ringan berbasis utility-first CSS.",
    metrics: ["MVC Pattern", "Server Validation", "Responsive UI"],
    tech: ["PHP", "Laravel", "MySQL", "Tailwind CSS"],
    isCompleted: false,
    isFeatured: false,
  },
];

const filters = [
  { id: "all", label: "Semua", test: () => true },
  { id: "featured", label: "Featured", test: (p) => p.isFeatured },
  { id: "done", label: "Selesai", test: (p) => p.isCompleted },
  { id: "wip", label: "Pengembangan", test: (p) => !p.isCompleted },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const visible = projects.filter(filters.find((f) => f.id === filter).test);

  // Tutup modal dengan tombol Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Pelacakan kursor per kartu untuk efek spotlight
  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--card-x", `${x}px`);
    e.currentTarget.style.setProperty("--card-y", `${y}px`);
  };

  return (
    <section id="proyek" className="space-y-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-teal/70">
            02 // Selected Engineering Works
          </span>
          <h2 className="mt-1 font-serif text-4xl text-ink">Proyek</h2>
          <p className="mt-1 text-xs text-ink/60">
            Menampilkan {visible.length} dari {projects.length} karya — klik kartu untuk bedah arsitektur
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter proyek"
          className="flex flex-wrap gap-1.5 rounded-xl border border-ink/10 bg-white/90 p-1.5 shadow-xs backdrop-blur-xs"
        >
          {filters.map((f) => {
            const count = projects.filter(f.test).length;
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(f.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                  isActive
                    ? "bg-teal text-white shadow-sm"
                    : "text-ink/70 hover:bg-paper hover:text-ink"
                }`}
              >
                <span>{f.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    isActive ? "bg-white/20 text-white" : "bg-ink/10 text-ink/60"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Daftar Kartu Proyek */}
      <ul className="space-y-5">
        {visible.map((project, index) => (
          <li
            key={`${filter}-${project.id}`}
            onPointerMove={handleCardPointerMove}
            onClick={() => setSelectedProject(project)}
            style={{ animationDelay: `${index * 95}ms` }}
            className="animate-fade-up group relative cursor-pointer overflow-hidden rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-teal/40 hover:shadow-2xl hover:shadow-teal/15"
          >
            {/* Spotlight radial mengikuti kursor di dalam kartu */}
            <div
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(360px circle at var(--card-x, 50%) var(--card-y, 50%), rgba(14, 59, 67, 0.06), transparent 70%)",
              }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Garis aksen atas */}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-500 ${
                project.isFeatured
                  ? "scale-x-100 bg-gradient-to-r from-gold via-amber-400 to-teal"
                  : "scale-x-0 bg-gradient-to-r from-teal to-gold group-hover:scale-x-100"
              }`}
            />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl leading-none text-ink/20 transition-colors duration-300 group-hover:text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="h-3.5 w-px bg-ink/15" />
                <span className="font-mono text-xs font-semibold text-ink/55">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                {project.isFeatured && (
                  <span className="rounded-full bg-gold/25 px-3 py-0.5 text-teal ring-1 ring-gold/50">
                    Featured
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 ${
                    project.isCompleted
                      ? "bg-teal/10 text-teal"
                      : "bg-amber-500/10 text-amber-800"
                  }`}
                >
                  <span className="relative flex h-1.5 w-1.5">
                    {!project.isCompleted && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                        project.isCompleted ? "bg-teal" : "bg-gold"
                      }`}
                    />
                  </span>
                  {project.isCompleted ? "Selesai" : "Dalam Pengembangan"}
                </span>
              </div>
            </div>

            <div className="relative z-10 mt-4">
              <h3 className="flex items-start justify-between gap-3 text-xl font-bold leading-snug text-ink transition-colors group-hover:text-teal">
                <span>{project.title}</span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-ink/10 bg-paper px-2.5 py-1 text-xs font-semibold text-ink/60 transition-all group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                  Bedah ↗
                </span>
              </h3>
              <p className="mt-1 text-sm font-semibold text-teal/80">{project.role}</p>
            </div>

            <p className="relative z-10 mt-3 text-sm leading-relaxed text-ink/75">
              {project.description}
            </p>

            {/* Indikator keunggulan teknis */}
            <div className="relative z-10 mt-4 flex flex-wrap gap-2">
              {project.metrics.map((metric) => (
                <span
                  key={metric}
                  className="inline-flex items-center gap-1.5 rounded-md bg-teal/5 px-2.5 py-1 text-[11px] font-semibold text-teal"
                >
                  <span className="text-gold">✦</span>
                  {metric}
                </span>
              ))}
            </div>

            <ul className="relative z-10 mt-4 flex flex-wrap gap-2 border-t border-ink/5 pt-4">
              {project.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-ink/10 bg-paper/80 px-2.5 py-1 text-xs font-medium text-ink/75 transition-colors group-hover:border-teal/25 group-hover:bg-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      {/* Modal Bedah Arsitektur Proyek */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative w-full max-w-xl overflow-hidden rounded-3xl border border-ink/10 bg-white p-6 shadow-2xl sm:p-8"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-teal via-gold to-teal"
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-bold text-teal">
                  CASE STUDY // {selectedProject.year}
                </span>
                <h3
                  id="modal-title"
                  className="mt-1 font-serif text-3xl leading-tight text-ink"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-teal">
                  {selectedProject.role}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-ink/10 bg-paper text-sm font-bold text-ink/70 transition-colors hover:bg-teal hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50">
                  Ringkasan Sistem
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/80">
                  {selectedProject.description}
                </p>
              </div>

              <div className="rounded-2xl border border-teal/15 bg-paper p-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal">
                  Catatan Arsitektur & Kontrol
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/85">
                  {selectedProject.architecture}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-ink/50">
                  Tech Stack & Kerangka Kerja
                </h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-lg bg-teal px-3 py-1 text-xs font-semibold text-white"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}