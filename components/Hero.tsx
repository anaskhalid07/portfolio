"use client";

import QueryConsole from "./QueryConsole";
import Reveal from "./Reveal";
import { ArrowDownRight, ChevronDown } from "lucide-react";

const quickStats = [
  { value: "350K+", label: "documents indexed" },
  { value: "96.8%", label: "fewer scans per query" },
  { value: "2", label: "database engines paired" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-6 pt-28 pb-16 sm:px-10"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute h-full w-full animate-ping rounded-full bg-blue-soft opacity-75" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-blue-soft" />
              </span>
              CS undergraduate · COMSATS University Islamabad
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display text-[clamp(2.5rem,8.5vw,4.5rem)] font-semibold leading-[0.98] tracking-tight text-ink">
              Building systems
              <br />
              that scale <span className="text-gradient">quietly.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-base text-muted sm:text-lg">
              I&apos;m Anas — a backend-minded developer who builds full-stack
              MERN applications and hybrid SQL/NoSQL systems. The kind of
              work that shows up as a faster query, not a flashier screen.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="/projects"
                className="focus-ring group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-base transition-all hover:scale-[1.03] hover:shadow-[0_0_24px_-4px_var(--color-blue-soft)] active:scale-95"
              >
                View my work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="mailto:anaskhalid.bwp@gmail.com"
                className="focus-ring rounded-full border border-line px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-blue-soft/50"
              >
                anaskhalid.bwp@gmail.com
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-6">
              {quickStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-mono text-xl font-medium text-ink sm:text-2xl">
                    {stat.value}
                  </dd>
                  <p className="mt-0.5 text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={200} className="flex justify-center lg:justify-end">
          <QueryConsole />
        </Reveal>
      </div>

      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
        }}
        aria-hidden="true"
        tabIndex={-1}
        className="mx-auto mt-10 hidden text-muted sm:block"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
