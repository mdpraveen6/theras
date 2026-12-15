import { Bot, CalendarCheck, Check, MessageSquare, UserRound } from "lucide-react";
import { WaveArt } from "@/components/ui/WaveArt";

const nodes = [
  {
    icon: UserRound,
    label: "Visitor lands",
    detail: "Looking for a solution, not a brochure.",
  },
  {
    icon: Bot,
    label: "AI agent engages",
    detail: "Answers, qualifies, and books the call.",
  },
  {
    icon: CalendarCheck,
    label: "Your team gets context",
    detail: "A qualified conversation, not a cold form.",
  },
];

export function SystemFlow() {
  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#080b17] p-6 text-white shadow-[0_50px_120px_-60px_rgba(0,0,0,0.9)] sm:p-8">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <WaveArt
          variant="dark"
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover object-[70%_55%] opacity-70"
        />
        <div className="absolute inset-0 bg-[linear-gradient(158deg,rgba(8,11,23,0.95)_0%,rgba(8,11,23,0.84)_44%,rgba(8,11,23,0.52)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#080b17]/85 via-[#080b17]/30 to-transparent" />
        <div className="absolute -bottom-24 -left-16 h-56 w-56 animate-aurora-slow rounded-full bg-cyan-400/10 blur-[90px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />
      </div>

      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            The conversion system
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Always on
          </span>
        </div>

        <p className="mt-4 max-w-sm font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
          From anonymous visit to a{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
            booked conversation.
          </span>
        </p>

        <div className="relative mt-7">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-cyan-400/40 via-violet-400/30 to-emerald-400/30"
          >
            <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_10px_2px_rgba(34,211,238,0.55)] animate-flow" />
          </div>

          <div className="space-y-3">
            {nodes.map((node, index) => {
              const NodeIcon = node.icon;
              return (
                <div
                  key={node.label}
                  className="group relative flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.035] p-4 transition-colors hover:border-cyan-300/25 hover:bg-white/[0.05]"
                >
                  <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-[#0a1222] text-cyan-300">
                    <NodeIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-white">
                      {node.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-white/45">
                      {node.detail}
                    </p>
                  </div>
                  <span className="font-display text-[10px] font-semibold text-white/25">
                    0{index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] px-4 py-3">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <p className="text-[11px] font-medium text-emerald-100">
              No lead left waiting
            </p>
            <p className="text-[10px] text-emerald-200/45">
              Capture, qualifying, and booking handled in one flow.
            </p>
          </div>
          <MessageSquare
            className="h-4 w-4 text-emerald-300/50"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
