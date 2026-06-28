export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div
        className="aurora-blob absolute -top-32 -left-32 h-[520px] w-[520px] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brand-blue), transparent 70%)" }}
      />
      <div
        className="aurora-blob absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brand-purple), transparent 70%)", animationDelay: "-6s" }}
      />
      <div
        className="aurora-blob absolute bottom-0 left-1/3 h-[480px] w-[480px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--brand-cyan), transparent 70%)", animationDelay: "-12s" }}
      />
      <div className="absolute inset-0 noise-overlay" />
    </div>
  );
}
