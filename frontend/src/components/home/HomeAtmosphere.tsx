export function HomeAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Base: exact page white (--background) by day, deep violet-black at night */}
      <div className="absolute inset-0 bg-background dark:bg-[linear-gradient(180deg,#0a0614_0%,#110a1f_16%,#0a0614_38%,#130c22_60%,#0a0614_80%,#0e081a_100%)]" />

      {/* Soft white light pooling from the top */}
      <div className="absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(70%_100%_at_50%_0%,#ffffff_0%,rgba(255,255,255,0)_74%)] dark:hidden" />

      {/* Quiet aurora fields so the wave artwork stays the hero */}
      <div className="absolute -right-56 top-[6%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(122,34,245,0.10),transparent_68%)] animate-aurora dark:bg-[radial-gradient(circle,rgba(122,34,245,0.22),transparent_68%)]" />
      <div className="absolute -left-56 top-[38%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08),transparent_70%)] animate-aurora-slow dark:bg-[radial-gradient(circle,rgba(181,125,255,0.13),transparent_70%)]" />
      <div className="absolute -right-48 top-[70%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.07),transparent_70%)] animate-aurora [animation-delay:-20s] dark:bg-[radial-gradient(circle,rgba(91,33,182,0.2),transparent_70%)]" />

      {/* Film grain */}
      <div className="home-canvas-grain absolute inset-0" />
    </div>
  );
}
