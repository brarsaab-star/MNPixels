import type { DetailedService } from '../data/services';

interface ServiceIllustrationProps {
  illustrationKey: DetailedService['illustrationKey'];
}

export function ServiceIllustration({ illustrationKey }: ServiceIllustrationProps) {
  return (
    <div
      aria-hidden="true"
      className="w-full aspect-[16/10] rounded-xl bg-[#F7F8FA] border border-[#E2E8F0] flex items-center justify-center p-6 overflow-hidden"
    >
      {illustrationKey === 'android' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="74" y="12" width="92" height="126" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.75" />
          <rect x="86" y="30" width="68" height="32" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
          <rect x="94" y="40" width="32" height="4" rx="2" fill="#1D4ED8" />
          <rect x="94" y="49" width="48" height="3" rx="1.5" fill="#93C5FD" />
          <rect x="86" y="72" width="30" height="28" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="124" y="72" width="30" height="28" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="86" y="110" width="68" height="14" rx="4" fill="#1D4ED8" />
          <circle cx="120" cy="21" r="2" fill="#64748B" />
          <path d="M36 52 H64 M176 92 H204" stroke="#CBD5E1" strokeWidth="1.25" strokeDasharray="3 3" />
          <rect x="20" y="44" width="16" height="16" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.25" />
          <rect x="204" y="84" width="16" height="16" rx="4" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.25" />
        </svg>
      )}

      {illustrationKey === 'ios' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="76" y="10" width="88" height="130" rx="18" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.75" />
          <rect x="104" y="18" width="32" height="6" rx="3" fill="#0F172A" />
          <rect x="88" y="36" width="64" height="44" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <circle cx="104" cy="52" r="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.25" />
          <rect x="116" y="47" width="26" height="4" rx="2" fill="#0F172A" />
          <rect x="116" y="55" width="18" height="3" rx="1.5" fill="#94A3B8" />
          <rect x="96" y="68" width="48" height="4" rx="2" fill="#E2E8F0" />
          <rect x="88" y="90" width="64" height="12" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="88" y="108" width="64" height="12" rx="5" fill="#1D4ED8" />
          <rect x="104" y="130" width="32" height="2.5" rx="1.25" fill="#94A3B8" />
        </svg>
      )}

      {illustrationKey === 'cross-platform' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="34" y="28" width="66" height="98" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="44" y="44" width="46" height="26" rx="5" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
          <rect x="44" y="78" width="46" height="6" rx="2" fill="#E2E8F0" />
          <rect x="44" y="90" width="32" height="6" rx="2" fill="#E2E8F0" />
          <rect x="140" y="28" width="66" height="98" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="150" y="44" width="46" height="26" rx="5" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
          <rect x="150" y="78" width="46" height="6" rx="2" fill="#E2E8F0" />
          <rect x="150" y="90" width="32" height="6" rx="2" fill="#E2E8F0" />
          <path d="M100 66 H140 M100 84 H140" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="108" y="61" width="24" height="28" rx="6" fill="#1D4ED8" />
          <path d="M115 75 H125 M120 70 V80" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      )}

      {illustrationKey === 'custom-software' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="28" y="20" width="184" height="110" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="28" y1="42" x2="212" y2="42" stroke="#E2E8F0" strokeWidth="1.25" />
          <circle cx="42" cy="31" r="2.5" fill="#CBD5E1" />
          <circle cx="52" cy="31" r="2.5" fill="#CBD5E1" />
          <circle cx="62" cy="31" r="2.5" fill="#CBD5E1" />
          <rect x="44" y="56" width="50" height="58" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="52" y="66" width="34" height="5" rx="2" fill="#0F172A" />
          <rect x="52" y="77" width="28" height="4" rx="2" fill="#93C5FD" />
          <rect x="52" y="87" width="32" height="4" rx="2" fill="#E2E8F0" />
          <rect x="52" y="97" width="22" height="4" rx="2" fill="#E2E8F0" />
          <rect x="108" y="56" width="88" height="24" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
          <rect x="118" y="65" width="44" height="5" rx="2" fill="#1D4ED8" />
          <rect x="108" y="90" width="40" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="156" y="90" width="40" height="24" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
        </svg>
      )}

      {illustrationKey === 'web-app' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="22" y="22" width="164" height="106" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="22" y1="42" x2="186" y2="42" stroke="#E2E8F0" strokeWidth="1.25" />
          <rect x="36" y="56" width="136" height="14" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <rect x="36" y="80" width="64" height="34" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
          <rect x="108" y="80" width="64" height="34" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="164" y="58" width="54" height="72" rx="9" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
          <rect x="174" y="72" width="34" height="20" rx="4" fill="#EFF6FF" />
          <rect x="174" y="98" width="34" height="4" rx="2" fill="#CBD5E1" />
          <rect x="174" y="108" width="24" height="4" rx="2" fill="#CBD5E1" />
        </svg>
      )}

      {illustrationKey === 'saas' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="36" y="22" width="168" height="34" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="50" y="34" width="44" height="10" rx="3" fill="#1D4ED8" />
          <rect x="106" y="36" width="84" height="6" rx="2" fill="#E2E8F0" />
          <rect x="36" y="66" width="78" height="62" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="50" y="80" width="50" height="6" rx="2" fill="#0F172A" />
          <rect x="50" y="94" width="38" height="4" rx="2" fill="#94A3B8" />
          <rect x="50" y="104" width="44" height="4" rx="2" fill="#CBD5E1" />
          <rect x="126" y="66" width="78" height="62" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
          <rect x="140" y="102" width="10" height="14" rx="2" fill="#93C5FD" />
          <rect x="158" y="92" width="10" height="24" rx="2" fill="#60A5FA" />
          <rect x="176" y="80" width="10" height="36" rx="2" fill="#1D4ED8" />
        </svg>
      )}

      {illustrationKey === 'ai' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <path d="M56 75 H98 M142 75 H184 M120 38 V55 M120 95 V112" stroke="#93C5FD" strokeWidth="1.5" />
          <path d="M56 42 L98 66 M184 42 L142 66 M56 108 L98 84 M184 108 L142 84" stroke="#CBD5E1" strokeWidth="1.25" strokeDasharray="3 3" />
          <rect x="96" y="53" width="48" height="44" rx="10" fill="#1D4ED8" />
          <rect x="108" y="65" width="24" height="20" rx="4" fill="#FFFFFF" />
          <circle cx="120" cy="75" r="4" fill="#1D4ED8" />
          <circle cx="44" cy="40" r="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.25" />
          <circle cx="44" cy="75" r="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
          <circle cx="44" cy="110" r="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
          <circle cx="196" cy="40" r="11" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
          <circle cx="196" cy="75" r="11" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.25" />
          <circle cx="196" cy="110" r="11" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.25" />
          <circle cx="120" cy="27" r="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
          <circle cx="120" cy="123" r="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
        </svg>
      )}

      {illustrationKey === 'ui-ux' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="28" y="20" width="112" height="110" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="42" y="34" width="84" height="32" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.25" />
          <rect x="42" y="76" width="38" height="38" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="88" y="76" width="38" height="38" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="152" y="30" width="60" height="40" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.25" />
          <rect x="162" y="42" width="40" height="5" rx="2" fill="#0F172A" />
          <rect x="162" y="53" width="26" height="4" rx="2" fill="#94A3B8" />
          <rect x="152" y="80" width="60" height="40" rx="8" fill="#1D4ED8" />
          <rect x="164" y="97" width="36" height="6" rx="3" fill="#FFFFFF" />
        </svg>
      )}

      {illustrationKey === 'qa' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="40" y="20" width="160" height="110" rx="10" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="58" y="38" width="16" height="16" rx="4" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M62 46 L65 49 L70 43" stroke="#1D4ED8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="86" y="43" width="94" height="6" rx="2" fill="#0F172A" />
          <rect x="58" y="67" width="16" height="16" rx="4" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M62 75 L65 78 L70 72" stroke="#1D4ED8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="86" y="72" width="76" height="6" rx="2" fill="#64748B" />
          <rect x="58" y="96" width="16" height="16" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="86" y="101" width="84" height="6" rx="2" fill="#CBD5E1" />
        </svg>
      )}

      {illustrationKey === 'maintenance' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <circle cx="120" cy="75" r="46" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="6 6" />
          <path
            d="M120 38 A37 37 0 1 1 86 91"
            stroke="#1D4ED8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polygon points="82,84 85,95 94,89" fill="#1D4ED8" />
          <rect x="102" y="57" width="36" height="36" rx="9" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="112" y="69" width="16" height="4" rx="2" fill="#0F172A" />
          <rect x="112" y="77" width="12" height="4" rx="2" fill="#93C5FD" />
        </svg>
      )}

      {illustrationKey === 'consulting' && (
        <svg viewBox="0 0 240 150" fill="none" className="w-full h-full max-w-[240px]">
          <rect x="30" y="90" width="44" height="36" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="98" y="60" width="44" height="66" rx="6" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
          <rect x="166" y="30" width="44" height="96" rx="6" fill="#0F172A" />
          <path d="M52 78 L120 48 L188 18" stroke="#1D4ED8" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="52" cy="78" r="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
          <circle cx="120" cy="48" r="4" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
          <circle cx="188" cy="18" r="4" fill="#1D4ED8" />
        </svg>
      )}
    </div>
  );
}
