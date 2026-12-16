import { Parallax } from "@/components/ui/motion/Parallax";

export function HomeAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Base: exact page white (--background) by day, deep violet-black at night */}
      <div className="absolute inset-0 bg-background dark:bg-[linear-gradient(180deg,#0d0910_0%,#110b1c_16%,#0d0910_38%,#120c1f_60%,#0d0910_80%,#100a19_100%)]" />

      {/* Soft white light pooling from the top */}
      <div className="absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(70%_100%_at_50%_0%,#ffffff_0%,rgba(255,255,255,0)_74%)] dark:hidden" />

      {/* Quiet aurora fields so the wave artwork stays the hero */}
      <Parallax className="absolute -right-56 top-[6%]" distance={20}>
        <div className="h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(circle,rgba(122,34,245,0.10),transparent_68%)] animate-aurora dark:bg-[radial-gradient(circle,rgba(167,139,250,0.13),transparent_68%)]" />
      </Parallax>
      <Parallax className="absolute -left-56 top-[38%]" distance={-16}>
        <div className="h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.08),transparent_70%)] animate-aurora-slow dark:bg-[radial-gradient(circle,rgba(192,38,211,0.10),transparent_70%)]" />
      </Parallax>
      <Parallax className="absolute -right-48 top-[70%]" distance={14}>
        <div className="h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.07),transparent_70%)] animate-aurora [animation-delay:-20s] dark:bg-[radial-gradient(circle,rgba(124,58,237,0.11),transparent_70%)]" />
      </Parallax>

      {/* Film grain */}
      <div className="home-canvas-grain absolute inset-0" />
    </div>
  );
}
