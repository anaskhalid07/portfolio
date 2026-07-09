"use client";

import Reveal from "./Reveal";
import Spotlight from "./Spotlight";

export default function About() {
  const stats = [
    { value: "350K+", label: "documents indexed in a single system" },
    { value: "96.8%", label: "reduction in query scan time" },
    { value: "3", label: "full-stack systems shipped" },
  ];

  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14">
        <Reveal>
          <p className="eyebrow mb-3">about</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Backend-minded,
            <br />
            full-stack by trade.
          </h2>
          <div className="mt-7 space-y-4 text-base text-muted">
            <p>
              I&apos;m a Computer Science undergraduate at COMSATS University
              Islamabad, expected to graduate in 2028. Most of my time goes
              into the parts of an app users never see directly — schema
              design, indexing strategy, concurrency control — and the MERN
              front ends that sit on top of them.
            </p>
            <p>
              I&apos;m comfortable across the stack: REST APIs, React
              front-ends, and database architecture spanning both SQL and
              NoSQL, often in the same project.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:content-start">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <Spotlight className="glass h-full rounded-2xl p-6">
                <p className="font-display text-3xl font-semibold text-gradient">
                  {s.value}
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
