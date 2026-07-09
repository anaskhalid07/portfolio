"use client";

import Reveal from "./Reveal";
import Spotlight from "./Spotlight";

const capabilities = [
  {
    title: "Query & index optimization",
    tools: ["MongoDB", "PostgreSQL", "MySQL"],
    proof: "Cut scans per query by 96.8% across 350K+ documents with compound indexing.",
  },
  {
    title: "Concurrency-safe writes",
    tools: ["MongoDB", "PostgreSQL"],
    proof: "Prevented lost updates in concurrent dispatch flows using optimistic concurrency control.",
  },
  {
    title: "Hybrid data architecture",
    tools: ["PostgreSQL", "MongoDB", "Flask"],
    proof: "Paired an ACID ledger with time-series market data behind a single REST API.",
  },
  {
    title: "Full-stack MERN delivery",
    tools: ["React.js", "Node.js", "Express.js"],
    proof: "Shipped an 8-feature e-commerce platform on a clean controller/route/model split.",
  },
];

const toolbox = [
  { label: "Languages", items: ["JavaScript", "Python", "C / C++", "SQL"] },
  {
    label: "Frameworks & Libraries",
    items: ["React.js", "Node.js", "Express.js", "Flask", "Streamlit"],
  },
  { label: "Databases", items: ["MongoDB", "PostgreSQL", "MySQL"] },
  {
    label: "Developer Tools",
    items: ["Git", "GitHub", "Docker", "VS Code", "Postman", "Vercel", "Netlify"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28">
      <Reveal>
        <p className="eyebrow mb-3">what I can build</p>
        <h2 className="mb-12 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Skills
        </h2>
      </Reveal>

      <div className="mb-14 grid gap-5 sm:grid-cols-2">
        {capabilities.map((cap, i) => (
          <Reveal key={cap.title} delay={i * 70}>
            <Spotlight className="glass h-full rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-ink">{cap.title}</h3>
              <p className="mt-2 text-sm text-muted">{cap.proof}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cap.tools.map((tool) => (
                  <span
                    key={tool}
                    className="glass-tight rounded-full px-3 py-1 text-xs text-ink/90"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="eyebrow mb-4">full toolbox</p>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {toolbox.map((group, i) => (
          <Reveal key={group.label} delay={i * 60}>
            <div className="glass-tight h-full rounded-2xl p-5">
              <p className="mb-3 text-xs font-medium text-muted">{group.label}</p>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line px-2.5 py-1 text-xs text-ink/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
