"use client";

import { useEffect, useState } from "react";

function useCountUp(target: number, durationMs = 1400, start = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf: number;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs, start]);

  return value;
}

export default function QueryConsole() {
  const [started, setStarted] = useState(false);
  const scanned = useCountUp(30, 1200, started);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="glass w-full max-w-md rounded-2xl p-5 font-mono text-[13px] leading-relaxed sm:p-6">
      <div className="mb-4 flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-2 text-xs text-muted">nexus-logistics.query()</span>
      </div>

      <p className="text-muted">
        <span className="text-blue-soft">db</span>.dispatches.
        <span className="text-violet-soft">find</span>({"{"} status:{" "}
        <span className="text-ink/80">&quot;pending&quot;</span> {"}"})
      </p>

      <div className="mt-4 flex items-end justify-between border-t border-white/10 pt-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted">docs scanned</p>
          <p className="mt-1 text-2xl font-semibold text-ink">
            {scanned}
            <span className="text-sm font-normal text-muted"> / 953</span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wide text-muted">index</p>
          <p className="mt-1 text-2xl font-semibold text-gradient">O(log n)</p>
        </div>
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue to-violet transition-all duration-[1400ms] ease-out"
          style={{ width: started ? "3.1%" : "0%" }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">96.8% fewer scans across 350,000+ documents</p>
    </div>
  );
}
