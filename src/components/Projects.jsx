import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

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
    tech: ["Laravel", "MySQL", "DBML", "Tailwind CSS"],
    isCompleted: true,
    isFeatured: true,
  },
  {
    id: 2,
    title: "COBIT IT Governance Assessment: Kedai Inn",
    year: "2026",
    role: "IT Governance Analyst",
    description:
      "Evaluasi tata kelola operasional sistem POS tablet dan transaksi pembayaran QRIS menggunakan kerangka kerja COBIT untuk peningkatan kontrol layanan.",
    architecture:
      "Pemetaan proses transaksi kasir dengan BPMN yang diselaraskan pada domain kontrol operasional dan audit rekonsiliasi pembayaran digital.",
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
    tech: ["PHP", "Laravel", "MySQL", "Bootstrap"],
    isCompleted: false,
    isFeatured: false,
  },
];

const filters = [
  { id: "all", label: "Semua", test: () => true },
  { id: "done", label: "Selesai", test: (p) => p.isCompleted },
  { id: "wip", label: "Dalam pengembangan", test: (p) => !p.isCompleted },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const visible = projects.filter(filters.find((f) => f.id === filter).test);

  // Saat modal terbuka: Escape menutup modal, dan halaman di belakangnya tidak ikut ter-scroll
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="proyek" className="animate-rise space-y-6 py-14 [animation-delay:240ms]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="flex items-baseline gap-4 font-serif text-5xl text-ink">
            <span className="text-2xl text-ochre">02</span>
            Proyek
          </h2>
          <p className="mt-1 text-sm text-ink/65">
            Menampilkan {visible.length} dari {projects.length} proyek
          </p>
        </div>

        <div role="group" aria-label="Filter proyek" className="inline-flex rounded-lg border border-ink/10 bg-white p-1">
          {filters.map((f) => {
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(f.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isActive ? "bg-teal text-white" : "text-ink/70 hover:bg-paper hover:text-ink"
                }`}
              >
                {f.label} ({projects.filter(f.test).length})
              </button>
            );
          })}
        </div>
      </div>

      <ul className="space-y-4">
        {visible.map((project, index) => {
          // Proyek utama tampil dengan latar teal sebagai titik fokus section ini
          const featured = project.isFeatured;
          return (
            <li
              key={project.id}
              className={`reveal relative overflow-hidden rounded-xl border p-6 transition duration-200 hover:-translate-y-0.5 sm:p-7 ${
                featured
                  ? "border-teal bg-teal text-white shadow-xl shadow-teal/20"
                  : "border-ink/10 bg-white hover:border-teal/40 hover:shadow-md hover:shadow-teal/10"
              }`}
            >
              {featured && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/20 blur-3xl"
                />
              )}

              <div className="relative flex items-start gap-5">
                <span
                  aria-hidden="true"
                  className={`hidden font-serif text-4xl leading-none sm:block ${
                    featured ? "text-gold" : "text-ink/25"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                    <span className={`font-semibold ${featured ? "text-white/70" : "text-ink/60"}`}>
                      {project.year}
                    </span>
                    <span className={featured ? "text-white/40" : "text-ink/30"} aria-hidden="true">·</span>
                    <span
                      className={`font-semibold ${
                        featured ? "text-white/85" : project.isCompleted ? "text-teal" : "text-amber-800"
                      }`}
                    >
                      {project.isCompleted ? "Selesai" : "Dalam pengembangan"}
                    </span>
                    {featured && (
                      <span className="rounded bg-gold px-2 py-0.5 font-semibold text-teal">Proyek utama</span>
                    )}
                  </div>

                  <h3 className={`mt-3 font-bold leading-snug ${featured ? "text-2xl text-white" : "text-xl text-ink"}`}>
                    {project.title}
                  </h3>
                  <p className={`mt-1 text-sm font-semibold ${featured ? "text-gold" : "text-teal"}`}>
                    {project.role}
                  </p>

                  <p className={`mt-3 max-w-2xl text-sm leading-relaxed ${featured ? "text-white/80" : "text-ink/75"}`}>
                    {project.description}
                  </p>

                  <div
                    className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
                      featured ? "border-white/15" : "border-ink/10"
                    }`}
                  >
                    <ul className="flex flex-wrap gap-2" aria-label="Teknologi">
                      {project.tech.map((item) => (
                        <li
                          key={item}
                          className={`rounded px-2.5 py-1 text-xs font-medium ${
                            featured ? "bg-white/10 text-white/90" : "bg-paper text-ink/75"
                          }`}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                        featured
                          ? "bg-gold text-teal hover:bg-white"
                          : "border border-teal/30 text-teal hover:bg-teal hover:text-white"
                      }`}
                    >
                      Lihat detail
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Modal dirender ke <body> lewat portal: section ini punya animasi transform,
          yang membuat position: fixed di dalamnya terkurung di section, bukan menutup layar */}
      {selectedProject && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedProject(null)}
          className="animate-fade fixed inset-0 z-50 flex items-center justify-center bg-teal/40 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-rise max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border-t-4 border-gold bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-ink/60">{selectedProject.year}</p>
                <h3 id="modal-title" className="mt-1 font-serif text-3xl leading-tight text-ink">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-teal">{selectedProject.role}</p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail proyek"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-lg text-ink/70 hover:bg-paper hover:text-ink"
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed">
              <div>
                <h4 className="font-semibold text-ink">Ringkasan</h4>
                <p className="mt-1 text-ink/80">{selectedProject.description}</p>
              </div>
              <div>
                <h4 className="font-semibold text-ink">Catatan arsitektur</h4>
                <p className="mt-1 text-ink/80">{selectedProject.architecture}</p>
              </div>
              <div>
                <h4 className="font-semibold text-ink">Teknologi</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <li key={t} className="rounded bg-paper px-2.5 py-1 text-xs font-medium text-ink/80">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
