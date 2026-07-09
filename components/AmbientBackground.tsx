export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-base">
      <div style={{ opacity: "var(--blob-opacity)" }}>
        <div className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-blue/25 blur-[110px] animate-drift" />
        <div className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-violet/20 blur-[120px] animate-drift-slow" />
        <div className="absolute bottom-0 left-1/4 h-[360px] w-[360px] rounded-full bg-blue-soft/10 blur-[100px] animate-drift" />
      </div>
      <div className="noise" />
    </div>
  );
}
