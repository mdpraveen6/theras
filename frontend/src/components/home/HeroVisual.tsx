import {
  Bot,
  CalendarCheck,
  Check,
  Send,
  Sparkles,
  Zap,
} from "lucide-react";

const quickReplies = ["Book a call", "See pricing", "Talk to a human"];

export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative isolate mx-auto w-full max-w-[560px] select-none"
    >
      {/* Ambient glow, orbit rings and glass orbs behind the workspace card */}
      <div className="pointer-events-none absolute -inset-x-12 -inset-y-14 -z-10">
        <div className="absolute inset-0 rounded-[3.5rem] bg-[radial-gradient(closest-side,rgba(122,34,245,0.18),transparent_74%)] blur-2xl dark:bg-[radial-gradient(closest-side,rgba(122,34,245,0.4),transparent_74%)]" />
        <div className="absolute -right-8 top-0 h-56 w-56 animate-aurora rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.22),transparent_68%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(181,125,255,0.2),transparent_68%)]" />
        <div className="absolute -left-10 bottom-0 h-60 w-60 animate-aurora-slow rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.16),transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(122,34,245,0.24),transparent_70%)]" />
        <div className="absolute inset-0 m-auto h-[31rem] w-[31rem] rounded-full border border-accent/10 dark:border-line" />
        <div className="absolute inset-0 m-auto h-[25rem] w-[25rem] animate-orbit rounded-full border border-dashed border-accent/20 dark:border-line-strong">
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_rgba(122,34,245,0.4)] dark:bg-accent-bright dark:shadow-[0_0_14px_3px_rgba(181,125,255,0.55)]" />
        </div>
      </div>

      <div className="home-glass-orb absolute -left-6 top-6 hidden h-14 w-14 animate-float sm:block" />
      <div className="home-glass-orb absolute -right-7 bottom-16 hidden h-16 w-16 animate-float-slow sm:block" />

      {/* Frosted glass workspace card */}
      <div className="relative">
        <div className="relative rounded-[32px] bg-[linear-gradient(140deg,rgba(255,255,255,0.98)_0%,rgba(221,214,254,0.85)_34%,rgba(191,219,254,0.8)_66%,rgba(165,243,252,0.9)_100%)] p-[1.5px] shadow-[0_55px_120px_-50px_rgba(76,29,149,0.45),0_34px_70px_-42px_rgba(6,182,212,0.35)] dark:bg-[linear-gradient(140deg,rgba(220,199,255,0.34),rgba(122,34,245,0.36)_45%,rgba(181,125,255,0.3))] dark:shadow-[0_60px_140px_-55px_rgba(122,34,245,0.55)]">
          <div className="rounded-[30.5px] bg-white/70 p-2 backdrop-blur-2xl dark:bg-[#130c22]/85">
            <div className="relative overflow-hidden rounded-[24px] border border-white/90 bg-white shadow-[0_20px_45px_-32px_rgba(76,29,149,0.4)] dark:border-line dark:bg-[#080512] dark:shadow-none">
              {/* Browser bar */}
              <div className="flex items-center gap-2.5 border-b border-slate-200/70 bg-white/85 px-4 py-3 dark:border-white/[0.07] dark:bg-white/[0.02]">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-300/80 dark:bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-200 dark:bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80 dark:bg-white/15" />
                </div>
                <div className="mx-auto flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-50/90 px-3 py-1 text-[9px] font-medium tracking-[0.04em] text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-white/45">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  theras.in / ai-concierge
                </div>
                <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300 sm:inline-flex">
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  Live
                </span>
              </div>

              <div className="relative">
                {/* Soft pools of light inside the workspace */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_75%_at_100%_0%,rgba(221,214,254,0.55),transparent_60%),radial-gradient(85%_70%_at_0%_100%,rgba(207,250,254,0.55),transparent_62%)] dark:bg-[radial-gradient(100%_75%_at_100%_0%,rgba(122,34,245,0.3),transparent_60%),radial-gradient(85%_70%_at_0%_100%,rgba(181,125,255,0.16),transparent_62%)]" />
                <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-violet-300/30 blur-[60px] dark:bg-[#7a22f5]/35" />
                <div className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-cyan-200/40 blur-[56px] dark:bg-[#b57dff]/20" />

                <div className="relative p-4 sm:p-5">
                  {/* Workspace header */}
                  <div className="flex items-center gap-2.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.07]">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#7c3aed] via-[#8b5cf6] to-[#22d3ee] text-white shadow-[0_10px_24px_-10px_rgba(124,58,237,0.8)] dark:from-[#7a22f5] dark:via-[#9a55ff] dark:to-[#dcc7ff]">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold tracking-[-0.01em] text-slate-900 dark:text-white">
                        RAS Concierge
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[9px] text-slate-500 dark:text-white/45">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-emerald-400 opacity-60" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                        </span>
                        Online · answers instantly
                      </p>
                    </div>
                  </div>

                  {/* Conversation */}
                  <div className="space-y-2.5 py-4 text-[11px] leading-5">
                    <div className="max-w-[88%] rounded-2xl rounded-tl-md border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-slate-600 shadow-[0_10px_24px_-20px_rgba(15,23,42,0.35)] dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-white/70 dark:shadow-none">
                      Hi — I&apos;m the RAS concierge. What are you building?
                    </div>
                    <div className="ml-auto max-w-[84%] rounded-2xl rounded-tr-md bg-gradient-to-br from-[#7c3aed] to-[#5b21b6] px-3.5 py-2.5 font-medium text-white shadow-[0_14px_30px_-16px_rgba(124,58,237,0.75)]">
                      An online store with AI support.
                    </div>
                    <div className="max-w-[92%] rounded-2xl rounded-tl-md border border-slate-200/80 bg-white/90 px-3.5 py-2.5 text-slate-600 shadow-[0_10px_24px_-20px_rgba(15,23,42,0.35)] dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-white/70 dark:shadow-none">
                      Great fit. I can answer product questions, recover carts,
                      and book a scoping call.
                    </div>
                  </div>

                  {/* Suggested replies */}
                  <div className="flex flex-wrap gap-1.5 pb-3">
                    {quickReplies.map((reply) => (
                      <span
                        key={reply}
                        className="rounded-full bg-violet-50 px-2.5 py-1 text-[9px] font-medium text-violet-700 shadow-[0_6px_14px_-12px_rgba(76,29,149,0.4)] dark:bg-[#7a22f5]/15 dark:text-[#dcc7ff]"
                      >
                        {reply}
                      </span>
                    ))}
                  </div>

                  {/* Composer */}
                  <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 shadow-[0_12px_30px_-24px_rgba(15,23,42,0.45)] dark:border-white/[0.08] dark:bg-white/[0.04] dark:shadow-none">
                    <div className="flex items-center gap-2 rounded-xl pl-2.5">
                      <span className="flex-1 truncate text-[10px] text-slate-400 dark:text-white/35">
                        Yes — Thursday works
                      </span>
                      <span className="grid h-7 w-7 place-items-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#22d3ee] text-white shadow-[0_8px_18px_-10px_rgba(124,58,237,0.8)] dark:from-[#7a22f5] dark:to-[#b57dff]">
                        <Send className="h-3 w-3" />
                      </span>
                    </div>
                  </div>

                  {/* Outcome strip */}
                  <div className="mt-3 flex items-center gap-2.5 rounded-2xl border border-emerald-200/80 bg-emerald-50/85 px-3 py-2.5 dark:border-emerald-400/20 dark:bg-emerald-400/[0.07]">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_6px_14px_-6px_rgba(16,185,129,0.8)] dark:bg-emerald-400 dark:text-[#03130a]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-semibold text-emerald-800 dark:text-emerald-200">
                        Lead qualified · call booked
                      </p>
                      <p className="truncate text-[8px] text-emerald-700/70 dark:text-emerald-300/60">
                        Context sent to your inbox
                      </p>
                    </div>
                    <span className="ml-auto grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/80 text-emerald-600 shadow-sm dark:bg-white/[0.06] dark:text-emerald-300">
                      <CalendarCheck className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating notification cards */}
        <div className="absolute -right-4 top-14 hidden w-[188px] animate-float rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-[0_28px_60px_-30px_rgba(76,29,149,0.45),0_10px_24px_-18px_rgba(6,182,212,0.35)] backdrop-blur-xl dark:border-line dark:bg-[#130c22]/90 dark:shadow-[0_30px_70px_-35px_rgba(122,34,245,0.45)] lg:-right-5 sm:block">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-100 to-cyan-100 text-[#6d28d9] ring-1 ring-violet-200/70 dark:from-[#7a22f5]/35 dark:to-[#b57dff]/20 dark:text-accent-bright dark:ring-line">
            <Bot className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold text-slate-900 dark:text-white">
              Enquiry qualified
            </p>
            <p className="truncate text-[8px] text-slate-500 dark:text-white/45">
              Need and budget captured
            </p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.08em] text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
          <Check className="h-2.5 w-2.5" />
          Qualified by AI
        </div>
      </div>

      <div className="absolute -bottom-8 -left-3 hidden animate-float-slow items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-3 shadow-[0_28px_60px_-30px_rgba(76,29,149,0.45),0_10px_24px_-18px_rgba(6,182,212,0.35)] backdrop-blur-xl dark:border-line dark:bg-[#130c22]/90 dark:shadow-[0_30px_70px_-35px_rgba(122,34,245,0.45)] sm:flex">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-100 to-violet-100 text-[#0e7490] ring-1 ring-cyan-200/70 dark:from-[#b57dff]/25 dark:to-[#7a22f5]/20 dark:text-accent-bright dark:ring-line">
          <Zap className="h-4 w-4" />
        </span>
        <div>
          <p className="text-[10px] font-semibold text-slate-900 dark:text-white">
            Follow-up drafted
          </p>
          <p className="text-[8px] text-slate-500 dark:text-white/45">
            In your voice · ready to send
          </p>
        </div>
      </div>
      </div>

      <p className="mt-12 flex items-center justify-center gap-2 text-[8px] font-semibold uppercase tracking-[0.24em] text-muted/70 dark:text-white/35">
        <span className="h-px w-5 bg-muted/30 dark:bg-white/20" />
        Illustrative interface
        <span className="h-px w-5 bg-muted/30 dark:bg-white/20" />
      </p>
    </div>
  );
}
