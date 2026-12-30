import Image from "next/image";
import {
  ArrowUpRight,
  Bot,
  CalendarCheck,
  Check,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { ProjectVisual as ProjectVisualType } from "@/types";
import { cn } from "@/lib/utils";

function BrowserChrome({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
      <div className="flex gap-1" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
      </div>
      <span className="mx-auto rounded border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 text-[8px] tracking-wide text-slate-500">
        {label}
      </span>
      <span className="w-4" />
    </div>
  );
}

function AgencyVisual() {
  return (
    <div className="relative flex h-full flex-col bg-[#f6f2ea]">
      <div className="flex items-center gap-2 border-b border-[#1a1016]/15 bg-white px-4 py-2.5">
        <div className="flex gap-1" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d40e2e]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#5a0027]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#c9bca8]" />
        </div>
        <span className="mx-auto rounded border border-[#1a1016]/10 bg-[#f6f2ea] px-2.5 py-0.5 text-[7px] tracking-wide text-[#665a55]">
          theras.in
        </span>
        <span className="w-4" />
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#5a0027] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(120%_140%_at_85%_0%,#8d1738_0%,#5a0027_52%,#3e001b_100%)]"
        />
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 640 400"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <g stroke="#f2b8b4" strokeLinecap="round">
            {Array.from({ length: 9 }, (_, index) => {
              const y = -80 + index * 54;
              return (
                <path
                  key={index}
                  d={`M-60 ${y + 150} C 140 ${y + 40}, 300 ${y + 220}, 470 ${y + 100} S 700 ${y - 10}, 780 ${y + 80}`}
                  strokeWidth={14 + (index % 3) * 8}
                  opacity={0.12 + (index % 4) * 0.05}
                />
              );
            })}
            {Array.from({ length: 5 }, (_, index) => {
              const y = -20 + index * 88;
              return (
                <path
                  key={`h-${index}`}
                  d={`M-40 ${y + 100} C 180 ${y + 10}, 360 ${y + 160}, 560 ${y + 60} S 740 ${y - 20}, 820 ${y + 40}`}
                  strokeWidth="1"
                  opacity="0.3"
                />
              );
            })}
          </g>
        </svg>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(43,0,19,0.82)_0%,rgba(43,0,19,0.4)_55%,transparent_100%)]" />

        <div className="relative flex h-full flex-col p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[9px] font-semibold tracking-[-0.02em] text-white">
              <span className="grid h-3.5 w-3.5 place-items-center bg-[#5a0027] text-[7px] font-bold text-white">
                R
              </span>
              THE RAS
            </span>
            <div className="flex items-center gap-2">
              {["Work", "Services", "Insights"].map((item) => (
                <span key={item} className="text-[6px] text-white/65">
                  {item}
                </span>
              ))}
              <span className="bg-[#d40e2e] px-1.5 py-0.5 text-[5.5px] font-semibold uppercase tracking-[0.08em] text-white">
                Start
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-1 items-center gap-4">
            <div className="max-w-[62%]">
              <p className="text-[5px] font-semibold uppercase tracking-[0.18em] text-white/55">
                AI-native studio
              </p>
              <p className="mt-2 text-[16px] font-semibold leading-[1.04] tracking-[-0.04em] text-white sm:text-[19px]">
                Websites, software,
                <br />
                and AI.
                <span className="mt-0.5 block font-light italic text-[#f6d8d3]">
                  Built as one system.
                </span>
              </p>
              <p className="mt-2 max-w-[190px] text-[6px] leading-3 text-white/60">
                AI-native builds that capture, qualify, and convert.
              </p>
              <div className="mt-3 flex gap-1.5">
                <span className="bg-[#d40e2e] px-2 py-1 text-[5.5px] font-semibold uppercase tracking-[0.1em] text-white">
                  Start a conversation
                </span>
                <span className="border border-white/45 px-2 py-1 text-[5.5px] font-medium uppercase tracking-[0.1em] text-white/85">
                  See our work
                </span>
              </div>
            </div>

            <div className="hidden flex-1 justify-end sm:flex">
              <div className="w-[148px] bg-[#f6f2ea] p-2.5 text-[#1a1016] shadow-xl">
                <div className="flex items-center gap-1.5">
                  <span className="grid h-4 w-4 place-items-center bg-[#5a0027] text-white">
                    <Bot className="h-2.5 w-2.5" />
                  </span>
                  <span className="text-[6px] font-semibold">RAS Concierge</span>
                  <span className="ml-auto h-1 w-1 rounded-full bg-emerald-500" />
                </div>
                <p className="mt-1.5 bg-white px-1.5 py-1 text-[5.5px] leading-2.5 text-[#665a55]">
                  Hi! Want me to book a quick scoping call?
                </p>
                <div className="mt-1.5 flex items-center gap-1 border border-[#5a0027]/15 bg-white px-1.5 py-1">
                  <Check className="h-2 w-2 text-[#5a0027]" />
                  <span className="text-[5px] text-[#5a0027]">
                    Lead captured · call booked
                  </span>
                </div>
                <div className="mt-1.5 h-px w-10 bg-[#d40e2e]" />
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 border-t border-white/20 pt-2 text-[5px] font-medium uppercase tracking-[0.12em] text-white/50">
            <span>Founder-led</span>
            <span>Mumbai</span>
            <span className="text-right">Worldwide</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CommerceVisual() {
  return (
    <div className="relative flex h-full flex-col bg-[#0b0a09]">
      <BrowserChrome label="aurora.store" />
      <div className="flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <span className="font-display text-[10px] font-bold tracking-[0.2em] text-[#f4e8d8]">
            AURORA
          </span>
          <div className="flex items-center gap-2 text-slate-400">
            <Search className="h-2.5 w-2.5" />
            <ShoppingBag className="h-2.5 w-2.5" />
          </div>
        </div>
        <p className="mt-3 font-display text-[13px] font-semibold text-[#f4e8d8]">
          Objects for calmer homes.
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="overflow-hidden rounded-md border border-white/[0.06] bg-[#171310]">
            <div className="h-10 bg-gradient-to-br from-[#c9a878] via-[#8a6b46] to-[#3d2d1e]" />
            <div className="flex items-center justify-between gap-1 p-1.5">
              <span className="text-[6px] text-[#e7d9c4]">Linen throw</span>
              <span className="text-[6px] font-semibold text-white">$48</span>
            </div>
          </div>
          <div className="overflow-hidden rounded-md border border-white/[0.06] bg-[#171310]">
            <div className="h-10 bg-gradient-to-br from-[#d7cbb8] via-[#9b8a72] to-[#4a3f31]" />
            <div className="flex items-center justify-between gap-1 p-1.5">
              <span className="text-[6px] text-[#e7d9c4]">Stone vase</span>
              <span className="text-[6px] font-semibold text-white">$36</span>
            </div>
          </div>
        </div>

        <div className="mt-2.5 flex items-start gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.04] p-2">
          <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-amber-300/15 text-amber-200">
            <Sparkles className="h-2 w-2" />
          </span>
          <div>
            <p className="text-[5.5px] text-slate-300">
              “Which finish works outdoors?”
            </p>
            <p className="text-[5.5px] text-slate-500">
              The stone vase is sealed for outdoor use. Want the care guide?
            </p>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between rounded-md border border-emerald-400/20 bg-emerald-400/[0.07] px-2 py-1.5">
          <span className="text-[5.5px] text-emerald-200">
            Cart recovery ready · follow-up queued
          </span>
          <ArrowUpRight className="h-2.5 w-2.5 text-emerald-300" />
        </div>
      </div>
    </div>
  );
}

function RestaurantVisual() {
  const bars = [42, 58, 50, 74, 64, 88, 78];
  return (
    <div className="relative flex h-full flex-col bg-[#070b14]">
      <BrowserChrome label="restaurant-os.app" />
      <div className="flex flex-1 gap-3 p-4 sm:p-5">
        <div className="flex-1">
          <p className="text-[5px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Live service
          </p>
          <p className="mt-1 text-[13px] font-semibold leading-tight text-white">
            The whole shift, on one screen.
          </p>

          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
            {[
              ["Sales", "128k"],
              ["Orders", "342"],
              ["Open tickets", "14"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded border border-white/[0.06] bg-white/[0.02] p-1.5"
              >
                <p className="text-[5px] text-slate-500">{label}</p>
                <p className="text-[8px] font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-1.5 rounded border border-white/[0.06] bg-white/[0.02] p-2">
            <div className="flex items-center justify-between">
              <p className="text-[5.5px] text-slate-400">Hourly covers</p>
              <p className="text-[5px] text-emerald-300">Live</p>
            </div>
            <div className="mt-2 flex h-9 items-end gap-1">
              {bars.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className={cn(
                    "flex-1 rounded-sm",
                    index === bars.length - 1 ? "bg-emerald-400" : "bg-white/10",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="hidden w-[36%] flex-col rounded-lg border border-white/[0.07] bg-white/[0.03] p-2 sm:flex">
          <p className="text-[5.5px] uppercase tracking-[0.14em] text-slate-500">
            Kitchen flow
          </p>
          <div className="mt-1.5 space-y-1">
            {["Table 12 · 2 mains", "Table 07 · starters", "Takeaway · ready"].map(
              (item, index) => (
                <div
                  key={item}
                  className={cn(
                    "rounded px-1.5 py-1 text-[5.5px]",
                    index === 0
                      ? "bg-emerald-400/15 text-emerald-100"
                      : "bg-white/[0.04] text-slate-300",
                  )}
                >
                  {item}
                </div>
              ),
            )}
          </div>
          <div className="mt-auto flex items-center gap-1 rounded border border-emerald-400/20 bg-emerald-400/[0.07] px-1.5 py-1">
            <Check className="h-2 w-2 text-emerald-300" />
            <span className="text-[5px] text-emerald-200">Stock synced</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClinicVisual() {
  return (
    <div className="relative flex h-full flex-col bg-[#060f0f]">
      <BrowserChrome label="clinicflow.app" />
      <div className="flex flex-1 gap-3 p-4 sm:p-5">
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded-md bg-teal-400/15 text-teal-300">
              <CalendarCheck className="h-2.5 w-2.5" />
            </span>
            <span className="text-[8px] font-semibold text-white">ClinicFlow</span>
          </div>
          <p className="mt-3 text-[10px] font-semibold text-white">
            Book your visit
          </p>
          <p className="mt-0.5 text-[6px] text-slate-500">
            Choose a time that works for you.
          </p>

          <div className="mt-2 grid grid-cols-5 gap-1">
            {["Mon 8", "Tue 9", "Wed 10", "Thu 11", "Fri 12"].map(
              (day, index) => (
                <div
                  key={day}
                  className={cn(
                    "rounded border px-1 py-1.5 text-center",
                    index === 2
                      ? "border-teal-400/40 bg-teal-400/10"
                      : "border-white/[0.06] bg-white/[0.02]",
                  )}
                >
                  <span
                    className={cn(
                      "block text-[5px]",
                      index === 2 ? "text-teal-300" : "text-slate-500",
                    )}
                  >
                    {day.split(" ")[0]}
                  </span>
                  <span className="block text-[7px] font-semibold text-slate-200">
                    {day.split(" ")[1]}
                  </span>
                </div>
              ),
            )}
          </div>

          <div className="mt-2 flex flex-wrap gap-1">
            {["09:00", "10:30", "14:00", "16:30"].map((time, index) => (
              <span
                key={time}
                className={cn(
                  "rounded border px-1.5 py-1 text-[5.5px]",
                  index === 1
                    ? "border-teal-400/40 bg-teal-400/10 text-teal-200"
                    : "border-white/[0.06] text-slate-500",
                )}
              >
                {time}
              </span>
            ))}
          </div>
        </div>

        <div className="w-[42%] rounded-lg border border-white/[0.07] bg-white/[0.03] p-2">
          <p className="text-[5.5px] uppercase tracking-[0.14em] text-slate-500">
            AI receptionist
          </p>
          <div className="mt-1.5 rounded-md rounded-tl-none bg-white/[0.05] px-1.5 py-1 text-[5.5px] leading-2.5 text-slate-300">
            Is the consultation covered by insurance?
          </div>
          <div className="mt-1 ml-auto rounded-md rounded-tr-none bg-teal-400/15 px-1.5 py-1 text-[5.5px] leading-2.5 text-teal-100">
            We accept most major providers. I can send the full list.
          </div>
          <div className="mt-2 flex items-center gap-1 rounded border border-emerald-400/20 bg-emerald-400/[0.07] px-1.5 py-1">
            <Check className="h-2 w-2 text-emerald-300" />
            <span className="text-[5px] text-emerald-200">
              Appointment confirmed
            </span>
          </div>
          <p className="mt-1.5 text-center text-[5px] text-slate-500">
            Tue · 10:30 · Dr. Rao
          </p>
        </div>
      </div>
    </div>
  );
}

function SaasVisual() {
  const bars = [34, 52, 44, 68, 58, 82, 74];
  return (
    <div className="relative flex h-full flex-col bg-[#070a14]">
      <BrowserChrome label="northstar.app" />
      <div className="flex flex-1 gap-3 p-4 sm:p-5">
        <div className="hidden w-[44%] flex-col gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2 sm:flex">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded bg-violet-400/15 text-violet-300">
              <Sparkles className="h-2 w-2" />
            </span>
            <span className="text-[7px] font-semibold text-white">Northstar</span>
          </div>
          <div className="mt-1 space-y-1">
            {["Overview", "Leads", "Pipeline", "Settings"].map((item, index) => (
              <div
                key={item}
                className={cn(
                  "rounded px-1.5 py-1 text-[5.5px]",
                  index === 1
                    ? "bg-violet-400/10 text-violet-200"
                    : "text-slate-500",
                )}
              >
                {item}
              </div>
            ))}
          </div>
          <div className="mt-auto rounded border border-white/[0.06] p-1.5">
            <p className="text-[5px] text-slate-500">This month</p>
            <p className="text-[8px] font-semibold text-white">12 demos</p>
          </div>
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded border border-white/[0.06] bg-white/[0.02] p-1.5">
              <p className="text-[5px] text-slate-500">New leads</p>
              <p className="text-[9px] font-semibold text-white">24</p>
            </div>
            <div className="rounded border border-white/[0.06] bg-white/[0.02] p-1.5">
              <p className="text-[5px] text-slate-500">Qualified</p>
              <p className="text-[9px] font-semibold text-emerald-300">18</p>
            </div>
          </div>

          <div className="mt-1.5 rounded border border-white/[0.06] bg-white/[0.02] p-2">
            <div className="flex items-center justify-between">
              <p className="text-[5.5px] text-slate-400">Demo requests</p>
              <p className="text-[5px] text-emerald-300">+28%</p>
            </div>
            <div className="mt-2 flex h-10 items-end gap-1">
              {bars.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className={cn(
                    "flex-1 rounded-sm",
                    index === bars.length - 1
                      ? "bg-gradient-to-t from-violet-500 to-cyan-400"
                      : "bg-white/10",
                  )}
                />
              ))}
            </div>
          </div>

          <div className="mt-1.5 rounded border border-white/[0.06] bg-white/[0.02] p-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[5.5px] text-slate-300">Maya · SaaS founder</span>
              <span className="rounded-full bg-emerald-400/10 px-1 py-0.5 text-[4.5px] text-emerald-300">
                Hot
              </span>
            </div>
            <p className="mt-0.5 text-[5px] text-slate-500">
              Wants a demo · team of 12 · this week
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({
  visual,
  image,
  imageAlt,
  className,
}: {
  visual: ProjectVisualType;
  image?: string;
  imageAlt?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[16/11] w-full overflow-hidden rounded-none border border-black/15 bg-[#070b17] dark:border-line",
        className,
      )}
    >
      {image ? (
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          sizes="(min-width: 1280px) 430px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top"
        />
      ) : (
        <div className="relative h-full">
          {visual === "agency" ? <AgencyVisual /> : null}
          {visual === "commerce" ? <CommerceVisual /> : null}
          {visual === "clinic" ? <ClinicVisual /> : null}
          {visual === "saas" ? <SaasVisual /> : null}
          {visual === "restaurant" ? <RestaurantVisual /> : null}
        </div>
      )}
    </div>
  );
}
