import { Cloud, Layers, ShieldCheck, Smartphone } from 'lucide-react';

/**
 * Minimal architectural software composition depicting mobile applications,
 * interface systems, cloud infrastructure, and connected digital architecture.
 * Uses crisp vector/CSS geometry without stock photos, neon effects, or fake metrics.
 */
export function HeroComposition() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full min-h-[380px] sm:min-h-[430px] lg:min-h-[460px] rounded-2xl bg-[#F7F8FA] border border-[#E2E8F0] bg-subtle-grid overflow-hidden p-6 sm:p-8 flex items-center justify-center"
    >
      {/* Subtle radial vignette softening grid edges */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#F7F8FA_95%)]" />

      {/* Connecting architectural lines */}
      <svg
        viewBox="0 0 560 440"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-70"
      >
        <path
          d="M110 120 H210 V190 H290"
          stroke="#CBD5E1"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <path
          d="M445 100 V185 H360"
          stroke="#93C5FD"
          strokeWidth="1.25"
        />
        <path
          d="M145 340 H265 V270"
          stroke="#CBD5E1"
          strokeWidth="1.25"
        />
        <path
          d="M360 285 H435 V330"
          stroke="#CBD5E1"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle cx="210" cy="120" r="3" fill="#1D4ED8" />
        <circle cx="360" cy="185" r="3" fill="#0F172A" />
        <circle cx="265" cy="340" r="3" fill="#1D4ED8" />
        <circle cx="435" cy="285" r="3" fill="#64748B" />
      </svg>

      {/* Main layered composition */}
      <div className="relative w-full max-w-[460px] h-[340px] sm:h-[360px]">
        {/* Primary Desktop / Web Application Frame */}
        <div className="absolute left-0 right-10 sm:right-14 top-6 h-[230px] rounded-xl bg-white border border-[#CBD5E1] shadow-[0_18px_45px_-24px_rgba(15,23,42,0.22)] overflow-hidden">
          <div className="h-9 px-4 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
            </div>
            <div className="h-3.5 w-28 rounded bg-[#E2E8F0]/80" />
            <div className="w-6" />
          </div>
          <div className="p-5 grid grid-cols-12 gap-4 h-[194px]">
            {/* Minimal sidebar wireframe */}
            <div className="col-span-3 space-y-2.5 border-r border-[#E2E8F0]/80 pr-3">
              <div className="h-3 w-full rounded bg-[#0F172A]" />
              <div className="h-2.5 w-4/5 rounded bg-[#E2E8F0]" />
              <div className="h-2.5 w-5/6 rounded bg-[#EFF6FF] border border-[#BFDBFE]" />
              <div className="h-2.5 w-3/4 rounded bg-[#E2E8F0]" />
              <div className="h-2.5 w-2/3 rounded bg-[#E2E8F0]" />
            </div>
            {/* Content geometry */}
            <div className="col-span-9 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="h-3.5 w-2/3 rounded bg-[#0F172A]/85" />
                <div className="h-2.5 w-full rounded bg-[#E2E8F0]" />
              </div>
              {/* Clean abstract architectural chart bars */}
              <div className="h-24 flex items-end gap-2.5 pt-2 pb-1 px-2 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]/80">
                <div className="flex-1 h-[42%] rounded-t bg-[#CBD5E1]" />
                <div className="flex-1 h-[64%] rounded-t bg-[#93C5FD]" />
                <div className="flex-1 h-[50%] rounded-t bg-[#CBD5E1]" />
                <div className="flex-1 h-[84%] rounded-t bg-[#1D4ED8]" />
                <div className="flex-1 h-[70%] rounded-t bg-[#60A5FA]" />
                <div className="flex-1 h-[92%] rounded-t bg-[#0F172A]" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="h-6 rounded bg-[#F8FAFC] border border-[#E2E8F0]" />
                <div className="h-6 rounded bg-[#F8FAFC] border border-[#E2E8F0]" />
                <div className="h-6 rounded bg-[#EFF6FF] border border-[#BFDBFE]" />
              </div>
            </div>
          </div>
        </div>

        {/* Cloud Architecture Tile (top-right) */}
        <div className="absolute -top-2 right-0 sm:right-2 w-[150px] rounded-xl bg-white border border-[#CBD5E1] shadow-[0_14px_30px_-18px_rgba(15,23,42,0.2)] p-3.5 animate-float-gentle">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
              <Cloud className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[12px] font-semibold text-[#0F172A] leading-tight">
                Cloud Systems
              </p>
              <p className="text-[11px] text-[#64748B] leading-tight mt-0.5">
                Scalable APIs
              </p>
            </div>
          </div>
        </div>

        {/* Security & Reliability Tile (bottom-left) */}
        <div className="absolute left-2 sm:left-4 bottom-2 w-[178px] rounded-xl bg-white border border-[#CBD5E1] shadow-[0_14px_30px_-18px_rgba(15,23,42,0.2)] p-3.5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#F1F5F9] text-[#0F172A] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-[12px] font-semibold text-[#0F172A] leading-tight">
                Software Engineering
              </p>
              <p className="text-[11px] text-[#64748B] leading-tight mt-0.5">
                Tested &amp; maintainable
              </p>
            </div>
          </div>
        </div>

        {/* Mobile Device Frame (overlapping right-bottom) */}
        <div className="absolute right-0 sm:right-2 bottom-0 w-[148px] sm:w-[160px] h-[258px] rounded-[22px] bg-[#0F172A] p-2 shadow-[0_24px_48px_-20px_rgba(15,23,42,0.42)]">
          <div className="w-full h-full rounded-[15px] bg-white overflow-hidden flex flex-col">
            <div className="h-6 flex items-center justify-center border-b border-[#F1F5F9]">
              <span className="w-10 h-1 rounded-full bg-[#CBD5E1]" />
            </div>
            <div className="p-3.5 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                    <Smartphone className="w-3.5 h-3.5" />
                  </span>
                  <div className="space-y-1 flex-1">
                    <div className="h-2 w-3/4 rounded bg-[#0F172A]" />
                    <div className="h-1.5 w-1/2 rounded bg-[#CBD5E1]" />
                  </div>
                </div>

                <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Layers className="w-3.5 h-3.5 text-[#1D4ED8]" />
                    <div className="h-1.5 w-8 rounded bg-[#93C5FD]" />
                  </div>
                  <div className="h-2 w-4/5 rounded bg-[#0F172A]/80" />
                  <div className="h-1.5 w-full rounded bg-[#E2E8F0]" />
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="h-6 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]" />
                  <div className="h-6 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]" />
                </div>
              </div>

              <div className="h-7 rounded-lg bg-[#1D4ED8] flex items-center justify-center">
                <span className="w-12 h-1.5 rounded-full bg-white/85" />
              </div>
            </div>
            <div className="h-4 flex items-center justify-center">
              <span className="w-10 h-1 rounded-full bg-[#0F172A]/20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
