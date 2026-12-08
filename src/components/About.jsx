import { useState } from "react";

const skills = [
  { id: 1, name: "React & JSX", category: "Frontend", level: 88, detail: "Component architecture, hooks, state management" },
  { id: 2, name: "Tailwind CSS", category: "Styling", level: 92, detail: "Responsive design system, custom tokens, motion" },
  { id: 3, name: "Laravel & PHP", category: "Backend", level: 90, detail: "REST API, Eloquent ORM, concurrency control" },
  { id: 4, name: "MySQL & DBML", category: "Database", level: 87, detail: "Relational schema modeling, indexing, transactions" },
  { id: 5, name: "JavaScript ES6+", category: "Language", level: 86, detail: "Async/await, DOM API, modular functional patterns" },
  { id: 6, name: "BPMN & System Analysis", category: "Architecture", level: 91, detail: "As-Is/To-Be process mapping, requirement elicitation" },
  { id: 7, name: "COBIT IT Governance", category: "Governance", level: 85, detail: "IT control evaluation, capability maturity audit" },
  { id: 8, name: "Git & Linux WSL", category: "DevOps", level: 84, detail: "Version control workflow, Ubuntu CLI environment" },
];

const systemsCategories = ["Architecture", "Governance"];

const filters = [
  { id: "all", label: "Semua", test: () => true },
  { id: "eng", label: "Engineering", test: (s) => !systemsCategories.includes(s.category) },
  { id: "sys", label: "Systems", test: (s) => systemsCategories.includes(s.category) },
];

const info = [
  { label: "Kampus", value: "Universitas Ahmad Dahlan", code: "UAD-YK" },
  { label: "Program Studi", value: "Sistem Informasi", code: "S1-SI" },
  { label: "Alur Kerja", value: "BPMN, DBML, Web Stack, COBIT", code: "E2E-FLOW" },
];

const workflowSteps = [
  {
    step: "01",
    title: "Business Process Modeling",
    tool: "BPMN 2.0",
    summary: "Memetakan alur operasional bisnis dari kondisi berjalan menuju rancangan proses terotomasi.",
    artifact: "Diagram Swimlane & Analisis Gap Kebutuhan",
  },
  {
    step: "02",
    title: "Database Schema Architecture",
    tool: "DBML & MySQL",
    summary: "Merancang relasi entitas terstruktur, normalisasi tabel, hingga strategi penguncian transaksi.",
    artifact: "ERD Relasional & Skrip Migrasi Terindeks",
  },
  {
    step: "03",
    title: "Full-Stack Implementation",
    tool: "React & Laravel",
    summary: "Membangun antarmuka reaktif berbasis komponen yang terintegrasi mulus dengan logika server.",
    artifact: "Aplikasi Web Responsif & Endpoint Tervalidasi",
  },
  {
    step: "04",
    title: "IT Governance Evaluation",
    tool: "COBIT Framework",
    summary: "Menilai keandalan kontrol sistem dan keselarasan layanan teknologi terhadap tujuan operasional.",
    artifact: "Laporan Maturitas & Rekomendasi Kontrol TI",
  },
];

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
    <section id="tentang" className="space-y-10 border-b border-ink/10 py-12">
      {/* Narasi Profil */}
      <div className="animate-fade-up space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal/70">
              01 // Profile & Engineering Philosophy
            </span>
            <h2 className="mt-1 font-serif text-4xl text-ink">Tentang saya</h2>
          </div>
          <span className="rounded-full border border-teal/20 bg-teal/5 px-3 py-1 text-xs font-semibold text-teal">
            Systems + Full-Stack
          </span>
        </div>

        <div className="space-y-3 rounded-2xl border border-ink/10 bg-white/80 p-6 backdrop-blur-xs">
          <p className="leading-relaxed text-ink/85">
            Saya mahasiswa Sistem Informasi di Universitas Ahmad Dahlan yang tertarik membangun aplikasi web modern,
            dari antarmuka React sampai backend Laravel.
          </p>
          <p className="leading-relaxed text-ink/80">
            Saya merancang perangkat lunak dari arsitektur sistemnya: proses dipetakan dengan BPMN, data dimodelkan
            dengan DBML, lalu dinilai dari sisi tata kelola TI dengan COBIT.
          </p>
        </div>
      </div>

      {/* Bento Info Cards */}
      <dl className="grid gap-4 sm:grid-cols-3">
        {info.map((item, index) => (
          <div
            key={item.label}
            style={{ animationDelay: `${index * 80}ms` }}
            className="animate-fade-up group relative overflow-hidden rounded-2xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-xl hover:shadow-teal/10"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-teal to-gold transition-transform duration-300 group-hover:scale-x-100"
            />
            <div className="flex items-center justify-between text-[11px] font-mono text-ink/45">
              <span>{item.code}</span>
              <span className="text-gold">●</span>
            </div>
            <dt className="mt-3 text-xs font-medium text-ink/55">{item.label}</dt>
            <dd className="mt-1 text-sm font-bold text-ink transition-colors group-hover:text-teal">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Kontrol Mode Tampilan: Matrix vs Pipeline */}
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-ink">
              {viewMode === "matrix" ? "Matriks Kompetensi" : "Arsitektur Alur Kerja"}
            </h3>
            <p className="text-xs text-ink/60">
              {viewMode === "matrix"
                ? `Menampilkan ${visible.length} dari ${skills.length} keahlian terukur`
                : "Klik setiap tahapan untuk memeriksa artefak rekayasa"}
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-ink/10 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode("matrix")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                viewMode === "matrix"
                  ? "bg-teal text-white shadow-xs"
                  : "text-ink/65 hover:text-ink"
              }`}
            >
              Skill Matrix
            </button>
            <button
              type="button"
              onClick={() => setViewMode("pipeline")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                viewMode === "pipeline"
                  ? "bg-teal text-white shadow-xs"
                  : "text-ink/65 hover:text-ink"
              }`}
            >
              System Pipeline
            </button>
          </div>
        </div>

        {viewMode === "matrix" ? (
          <div className="space-y-4">
            {/* Search & Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/10 bg-white p-3">
              <div className="relative min-w-[200px] flex-1">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari React, Laravel, COBIT..."
                  aria-label="Cari keahlian"
                  className="w-full rounded-xl border border-ink/10 bg-paper/70 px-3.5 py-2 text-xs text-ink placeholder:text-ink/40 focus:border-teal focus:bg-white focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-xs font-bold text-ink/40 hover:text-ink"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div role="group" aria-label="Filter keahlian" className="flex flex-wrap gap-1.5">
                {filters.map((f) => {
                  const count = skills.filter(f.test).length;
                  const isActive = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setFilter(f.id)}
                      className={`flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all active:scale-95 ${
                        isActive
                          ? "bg-teal text-white shadow-sm"
                          : "bg-paper text-ink/70 hover:text-ink"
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

            {/* Grid Keahlian */}
            {visible.length > 0 ? (
              <ul className="grid gap-3.5 sm:grid-cols-2">
                {visible.map((skill, index) => (
                  <li
                    key={`${filter}-${query}-${skill.id}`}
                    style={{ animationDelay: `${index * 55}ms` }}
                    className="animate-fade-up group rounded-2xl border border-ink/10 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-teal/35 hover:shadow-lg hover:shadow-teal/10"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded-md bg-paper px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal">
                          {skill.category}
                        </span>
                        <h4 className="mt-1.5 text-sm font-bold text-ink group-hover:text-teal">
                          {skill.name}
                        </h4>
                      </div>
                      <span className="font-mono text-xs font-bold text-ink/50 group-hover:text-gold">
                        {skill.level}%
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs text-ink/65">{skill.detail}</p>

                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-paper">
                      <div
                        style={{ width: `${skill.level}%` }}
                        className="shimmer-bar relative h-full rounded-full bg-gradient-to-r from-teal to-gold transition-all duration-700"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-2xl border border-dashed border-ink/20 bg-white/60 p-8 text-center">
                <p className="text-sm font-semibold text-ink/70">
                  Tidak ada keahlian yang cocok dengan kata kunci "{query}"
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setFilter("all");
                  }}
                  className="mt-3 rounded-lg bg-teal px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Reset Filter
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Interactive System Pipeline */
          <div className="animate-fade-up space-y-4 rounded-2xl border border-ink/10 bg-white p-6">
            <div className="grid gap-2.5 sm:grid-cols-4">
              {workflowSteps.map((item, idx) => {
                const selected = idx === activeStep;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`rounded-xl border p-3.5 text-left transition-all ${
                      selected
                        ? "border-teal bg-teal text-white shadow-md"
                        : "border-ink/10 bg-paper/60 text-ink hover:border-teal/40 hover:bg-white"
                    }`}
                  >
                    <span
                      className={`font-serif text-xl ${
                        selected ? "text-gold" : "text-ink/35"
                      }`}
                    >
                      {item.step}
                    </span>
                    <p className="mt-1 text-xs font-bold leading-snug">{item.title}</p>
                  </button>
                );
              })}
            </div>

            <div
              key={currentStep.step}
              className="animate-fade-up rounded-xl border border-teal/15 bg-paper/70 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-teal">
                  Tahap {currentStep.step} — {currentStep.tool}
                </span>
                <span className="rounded-full bg-gold/25 px-3 py-0.5 text-xs font-semibold text-teal">
                  Output: {currentStep.artifact}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                {currentStep.summary}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}