
const MobileUnderConstruction = () => {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08090b] px-6 text-center text-white">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[100px] animate-pulse" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-sm animate-[fadeIn_1s_ease-out_both]">

        {/* Icon */}
        <div className="relative mx-auto mb-9 flex h-24 w-24 items-center justify-center">

          <div className="absolute inset-0 rounded-full border border-cyan-400/20 animate-[spin_12s_linear_infinite]" />

          <div className="absolute inset-3 rounded-full border border-dashed border-white/20 animate-[spin_18s_linear_infinite_reverse]" />

          <div className="absolute inset-5 rounded-full bg-cyan-400/10 shadow-[0_0_40px_rgba(34,211,238,0.2)]" />

          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            className="relative h-9 w-9 text-cyan-300"
          >
            <path
              d="M12 3L14.5 8.5L20 11L14.5 13.5L12 19L9.5 13.5L4 11L9.5 8.5L12 3Z"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Status */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2">
          <span className="relative h-2 w-2 rounded-full bg-cyan-400">
            <span className="absolute inset-0 rounded-full bg-cyan-400 animate-ping" />
          </span>

          <span className="text-[10px] uppercase tracking-[0.25em] text-cyan-300">
            Something is evolving
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-semibold tracking-tight">
          Under
          <span className="mt-1 block bg-gradient-to-r from-white via-cyan-200 to-white/40 bg-clip-text text-transparent">
            Construction.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-[290px] text-sm leading-7 text-white/45">
          We're crafting a better mobile experience.
          Something exciting is on its way.
        </p>

        {/* Divider */}
        <div className="mx-auto my-9 h-px w-20 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

        {/* Footer */}
        <div className="space-y-3">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
            Meanwhile, explore on desktop
          </p>

          <p className="text-xs font-medium tracking-widest text-white/60">
            OMAR <span className="text-cyan-400">©</span> 2026
          </p>
        </div>
      </div>

    
    </main>
  );
};

export default MobileUnderConstruction;
