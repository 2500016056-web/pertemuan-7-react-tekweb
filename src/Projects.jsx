import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "HRIS Recruitment Management System",
    year: "2026",
    role: "Full-Stack Developer",
    description:
      "Aplikasi manajemen rekrutmen karyawan berbasis Laravel dan MySQL dengan implementasi skema DBML, Two-Phase Locking, serta Optimistic Concurrency Control.",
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
  const visible = projects.filter(filters.find((f) => f.id === filter).test);

  return (
    <section id="proyek" className="space-y-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-3xl">Proyek</h2>
          <p className="text-sm text-ink/60">
            {visible.length} dari {projects.length} proyek terdokumentasi
          </p>
        </div>
        <div role="group" aria-label="Filter proyek" className="flex gap-1 rounded-lg bg-ink/5 p-1">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                filter === f.id ? "bg-teal text-white" : "text-ink/70 hover:text-ink"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <ul className="space-y-4">
        {visible.map((project) => (
          <li
            key={project.id}
            className={`rounded-xl border border-ink/10 border-t-[3px] bg-white p-5 transition-shadow hover:shadow-md ${
              project.isFeatured ? "border-t-gold" : "border-t-ink/10"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-ink/60">{project.year}</span>
              <span className="flex gap-2 font-semibold">
                {project.isFeatured && <span className="rounded-full bg-gold px-2.5 py-0.5 text-teal">Featured</span>}
                <span
                  className={`rounded-full px-2.5 py-0.5 ${
                    project.isCompleted ? "bg-teal/10 text-teal" : "bg-ink/5 text-ink/70"
                  }`}
                >
                  {project.isCompleted ? "Selesai" : "Dalam Pengembangan"}
                </span>
              </span>
            </div>
            <h3 className="mt-2 text-lg font-semibold leading-snug">{project.title}</h3>
            <p className="text-sm font-medium text-teal">{project.role}</p>
            <p className="mt-2 text-ink/80">{project.description}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((item) => (
                <li key={item} className="rounded-md bg-paper px-2 py-0.5 text-xs text-ink/70">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}