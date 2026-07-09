"use client";

import { projects } from "@/data/projects";
import { ArrowUpRight, FolderGit, FolderPlus } from "lucide-react";
import Reveal from "./Reveal";
import Spotlight from "./Spotlight";

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-28">
      <Reveal>
        <div className="mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-3">selected work</p>
            <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
              Projects
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted">
            Each one below started as a data problem — indexing, integrity, or
            real-time consistency — before it became a UI.
          </p>
        </div>
      </Reveal>

      {projects.length === 0 ? (
        <Reveal>
          <div className="glass flex flex-col items-center gap-3 rounded-2xl px-8 py-16 text-center">
            <FolderPlus className="h-6 w-6 text-muted" />
            <p className="font-display text-lg text-ink">Nothing here yet</p>
            <p className="max-w-sm text-sm text-muted">
              New projects appear here automatically — add an entry to{" "}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs">
                data/projects.ts
              </code>{" "}
              and it will render with no other changes needed.
            </p>
          </div>
        </Reveal>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80} className={i === 0 ? "md:col-span-2" : ""}>
              <Spotlight className="glass group flex h-full flex-col justify-between rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-xs text-muted">{project.period}</p>
                    </div>
                    {project.metric && (
                      <div className="glass-tight rounded-xl px-3.5 py-2 text-right">
                        <p className="text-lg font-semibold text-gradient leading-none">
                          {project.metric.value}
                        </p>
                        <p className="mt-1 text-[11px] leading-tight text-muted">
                          {project.metric.label}
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-muted">{project.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {project.highlights.slice(0, i === 0 ? 4 : 3).map((h) => (
                      <li key={h} className="flex gap-2.5 text-sm text-ink/85">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-soft" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.links?.live || project.links?.repo) && (
                    <div className="flex gap-3">
                      {project.links?.repo && (
                        <a
                          href={project.links.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="focus-ring text-muted transition-colors hover:text-ink"
                          aria-label={`${project.name} repository`}
                        >
                          <FolderGit className="h-4 w-4" />
                        </a>
                      )}
                      {project.links?.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noreferrer"
                          className="focus-ring text-muted transition-colors hover:text-ink"
                          aria-label={`${project.name} live site`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
