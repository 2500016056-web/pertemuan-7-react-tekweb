import { useState } from "react";

const skills = [
  { id: 1, name: "React & JSX", category: "Frontend" },
  { id: 2, name: "Tailwind CSS", category: "Styling" },
  { id: 3, name: "Laravel & PHP", category: "Backend" },
  { id: 4, name: "MySQL & DBML", category: "Database" },
  { id: 5, name: "JavaScript ES6+", category: "Language" },
  { id: 6, name: "BPMN & System Analysis", category: "Architecture" },
  { id: 7, name: "COBIT IT Governance", category: "Governance" },
  { id: 8, name: "Git & Linux WSL", category: "DevOps" },
];
const systemsCategories = ["Architecture", "Governance"];
const filters = [
  { id: "all", label: "Semua", test: () => true },
  { id: "eng", label: "Engineering", test: (s) => !systemsCategories.includes(s.category) },
  { id: "sys", label: "Systems", test: (s) => systemsCategories.includes(s.category) },
];
const info = [
  { label: "Kampus", value: "Universitas Ahmad Dahlan" },
  { label: "Program studi", value: "Sistem Informasi" },
  { label: "Alur kerja", value: "BPMN, DBML, web stack, COBIT" },
];

export default function About() {
  const [filter, setFilter] = useState("all");
  const visible = skills.filter(filters.find((f) => f.id === filter).test);

  return (
    <section id="tentang" className="space-y-8 border-b border-ink/10 py-10">
      <div className="space-y-3">
        <h2 className="font-serif text-3xl">Tentang saya</h2>
        <p className="max-w-prose text-ink/80">
          Saya mahasiswa Sistem Informasi di Universitas Ahmad Dahlan yang tertarik membangun aplikasi web modern,
          dari antarmuka React sampai backend Laravel.
        </p>
        <p className="max-w-prose text-ink/80">
          Saya merancang perangkat lunak dari arsitektur sistemnya: proses dipetakan dengan BPMN, data dimodelkan
          dengan DBML, lalu dinilai dari sisi tata kelola TI dengan COBIT.
        </p>
      </div>

      <dl className="grid divide-y divide-ink/10 rounded-xl border border-ink/10 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {info.map((item) => (
          <div key={item.label} className="p-4">
            <dt className="text-xs text-ink/60">{item.label}</dt>
            <dd className="mt-0.5 text-sm font-semibold">{item.value}</dd>
          </div>
        ))}
      </dl>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-semibold">{skills.length} keahlian</h3>
          <div role="group" aria-label="Filter keahlian" className="flex gap-1 rounded-lg bg-ink/5 p-1">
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
        <ul className="divide-y divide-ink/10 rounded-xl border border-ink/10 bg-white">
          {visible.map((skill) => (
            <li
              key={skill.id}
              className="flex items-center justify-between border-l-2 border-transparent px-4 py-3 transition-colors hover:border-gold hover:bg-paper"
            >
              <span className="text-sm font-medium">{skill.name}</span>
              <span className="text-xs text-ink/60">{skill.category}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}