import { useState } from "react";

const skills = [
  { id: 1, name: "React & JSX", category: "Frontend", detail: "Component architecture, hooks, state management" },
  { id: 2, name: "Tailwind CSS", category: "Styling", detail: "Responsive design system, custom tokens" },
  { id: 3, name: "Laravel & PHP", category: "Backend", detail: "REST API, Eloquent ORM, concurrency control" },
  { id: 4, name: "MySQL & DBML", category: "Database", detail: "Relational schema modeling, indexing, transactions" },
  { id: 5, name: "JavaScript ES6+", category: "Language", detail: "Async/await, DOM API, modular functional patterns" },
  { id: 6, name: "BPMN & System Analysis", category: "Architecture", detail: "As-Is/To-Be process mapping, requirement elicitation" },
  { id: 7, name: "COBIT IT Governance", category: "Governance", detail: "IT control evaluation, capability maturity audit" },
  { id: 8, name: "Git & Linux WSL", category: "DevOps", detail: "Version control workflow, Ubuntu CLI environment" },
];

const systemsCategories = ["Architecture", "Governance"];

const filters = [
  { id: "all", label: "Semua", test: () => true },
  { id: "eng", label: "Engineering", dot: "bg-teal", test: (s) => !systemsCategories.includes(s.category) },
  { id: "sys", label: "Systems", dot: "bg-gold", test: (s) => systemsCategories.includes(s.category) },
];

const info = [
  { label: "Kampus", value: "Universitas Ahmad Dahlan" },
  { label: "Program Studi", value: "Sistem Informasi" },
  { label: "Alur Kerja", value: "BPMN, DBML, Web Stack, COBIT" },
];

const workflowSteps = [
  {
    step: "01",
    title: "Business Process Modeling",
    tool: "BPMN 2.0",
    summary: "Memetakan alur operasional bisnis dari kondisi berjalan menuju rancangan proses terotomasi.",
    artifact: "Diagram swimlane & analisis gap kebutuhan",
  },
  {
    step: "02",
    title: "Database Schema Architecture",
    tool: "DBML & MySQL",
    summary: "Merancang relasi entitas terstruktur, normalisasi tabel, hingga strategi penguncian transaksi.",
    artifact: "ERD relasional & skrip migrasi terindeks",
  },
  {
    step: "03",
    title: "Full-Stack Implementation",
    tool: "React & Laravel",
    summary: "Membangun antarmuka berbasis komponen yang terintegrasi dengan logika server.",
    artifact: "Aplikasi web responsif & endpoint tervalidasi",
  },
  {
    step: "04",
    title: "IT Governance Evaluation",
    tool: "COBIT Framework",
    summary: "Menilai keandalan kontrol sistem dan keselarasan layanan teknologi terhadap tujuan operasional.",
    artifact: "Laporan maturitas & rekomendasi kontrol TI",
  },
];

const views = [
  { id: "matrix", label: "Keahlian" },
  { id: "pipeline", label: "Alur kerja" },
];

const tabClass = (isActive) =>
  `rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
    isActive ? "bg-teal text-white" : "text-ink/70 hover:bg-paper hover:text-ink"
  }`;

export default function About() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("matrix");
  const [activeStep, setActiveStep] = useState(0);

  const visible = skills
    .filter(filters.find((f) => f.id === filter).test)
    .filter(
      (s) =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.category.toLowerCase().includes(query.toLowerCase())
    );

  const currentStep = workflowSteps[activeStep];

  return (
    <section id="tentang" className="animate-rise space-y-10 border-b border-ink/10 py-14 [animation-delay:120ms]">
      <div className="space-y-5">
        <h2 className="flex items-baseline gap-4 font-serif text-5xl text-ink">
          <span className="text-2xl text-ochre">01</span>
          Tentang saya
        </h2>
        <div className="max-w-2xl space-y-3 text-ink/80">
          <p className="text-lg leading-relaxed text-ink">
            Saya mahasiswa Sistem Informasi di Universitas Ahmad Dahlan yang tertarik membangun aplikasi web modern,
            dari antarmuka React sampai backend Laravel.
          </p>
          <p className="leading-relaxed">
            Saya merancang perangkat lunak dari arsitektur sistemnya: proses dipetakan dengan BPMN, data dimodelkan
            dengan DBML, lalu dinilai dari sisi tata kelola TI dengan COBIT.
          </p>
        </div>
      </div>

      <dl className="grid divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/10 border-t-2 border-t-gold bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {info.map((item) => (
          <div key={item.label} className="p-5">
            <dt className="text-xs font-medium text-ink/60">{item.label}</dt>
            <dd className="mt-1 font-semibold text-ink">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="space-y-5">
        <div className="flex gap-6 border-b border-ink/10">
          {views.map((v) => {
            const isActive = viewMode === v.id;
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setViewMode(v.id)}
                className={`-mb-px border-b-2 pb-3 text-lg font-bold transition-colors ${
                  isActive ? "border-gold text-ink" : "border-transparent text-ink/55 hover:text-ink"
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </div>
        <p className="text-sm text-ink/65">
          {viewMode === "matrix"
            ? `Menampilkan ${visible.length} dari ${skills.length} keahlian`
            : "Pilih tahap untuk melihat hasil kerjanya"}
        </p>

        {viewMode === "matrix" ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[200px] flex-1">
                <label htmlFor="skill-search" className="sr-only">
                  Cari keahlian
                </label>
                <input
                  id="skill-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari React, Laravel, COBIT..."
                  className="w-full rounded-lg border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/50 focus:border-teal"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Hapus pencarian"
                    className="absolute top-1/2 right-2 -translate-y-1/2 rounded px-2 py-1 text-xs font-semibold text-ink/60 hover:text-ink"
                  >
                    Hapus
                  </button>
                )}
              </div>

              <div role="group" aria-label="Filter keahlian" className="inline-flex rounded-lg border border-ink/10 bg-white p-1">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                    className={`inline-flex items-center gap-1.5 ${tabClass(filter === f.id)}`}
                  >
                    {f.dot && <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ring-1 ring-white ${f.dot}`} />}
                    {f.label} ({skills.filter(f.test).length})
                  </button>
                ))}
              </div>
            </div>

            {visible.length > 0 ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {visible.map((skill) => {
                  // Warna titik menandai kelompok: teal = Engineering, emas = Systems (sama dengan filter)
                  const isSystems = systemsCategories.includes(skill.category);
                  return (
                  <li
                    key={skill.id}
                    className="reveal group rounded-lg border border-ink/10 bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-teal/40 hover:shadow-md hover:shadow-teal/10"
                  >
                    <p className="flex items-center gap-2 text-xs font-semibold text-teal">
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full transition-transform group-hover:scale-125 ${
                          isSystems ? "bg-gold" : "bg-teal"
                        }`}
                      />
                      {skill.category}
                    </p>
                    <h4 className="mt-1 text-sm font-bold text-ink">{skill.name}</h4>
                    <p className="mt-1 text-sm text-ink/70">{skill.detail}</p>
                  </li>
                  );
                })}
              </ul>
            ) : (
              <div className="rounded-lg border border-dashed border-ink/20 p-8 text-center">
                <p className="text-sm text-ink/70">
                  Tidak ada keahlian yang cocok dengan "{query}".
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                  className="mt-3 rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal/90"
                >
                  Tampilkan semua keahlian
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-2 sm:grid-cols-4">
              {workflowSteps.map((item, idx) => {
                const selected = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-lg border p-3.5 text-left transition-colors ${
                      selected
                        ? "border-teal bg-teal text-white"
                        : "border-ink/10 bg-white text-ink hover:border-teal/40"
                    }`}
                  >
                    <span className={`font-serif text-xl ${selected ? "text-gold" : "text-ink/50"}`}>
                      {item.step}
                    </span>
                    <span className="mt-1 block text-xs font-semibold leading-snug">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg border border-ink/10 bg-white p-5">
              <p className="text-sm font-semibold text-teal">
                Tahap {currentStep.step}: {currentStep.tool}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{currentStep.summary}</p>
              <p className="mt-3 text-sm text-ink/70">
                <span className="font-semibold text-ink">Hasil:</span> {currentStep.artifact}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
