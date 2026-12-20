import {
  Activity,
  BarChart3,
  Building2,
  Home,
  Leaf,
  Scale,
  ShoppingBag,
  TrendingUp,
} from 'lucide-react';

interface ProjectArtworkProps {
  projectId: number;
  large?: boolean;
}

const META: Record<number, { icon: typeof Building2; tag: string; code: string }> = {
  1: { icon: Building2, tag: 'REAL ESTATE PLATFORM', code: '01' },
  2: { icon: Leaf, tag: 'CNN + GEMINI VISION', code: '02' },
  3: { icon: BarChart3, tag: 'POWER BI · PYTHON EDA', code: '03' },
  4: { icon: Scale, tag: 'LEGAL NLP ENGINE', code: '04' },
  5: { icon: Home, tag: 'HOSPITALITY & BOOKING', code: '05' },
  6: { icon: Activity, tag: 'ML ENSEMBLE · 91%', code: '06' },
  7: { icon: ShoppingBag, tag: 'MERN COMMERCE', code: '07' },
  8: { icon: TrendingUp, tag: 'SAAS FUNNEL ANALYTICS', code: '08' },
};

function ProjectPattern({ id }: { id: number }) {
  switch (id) {
    case 1: // Bapuji Real Estate — Architectural UI + Property Listing Mockup
      return (
        <svg viewBox="0 0 320 128" className="w-full h-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="p1g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {/* Mini browser frame */}
          <rect x="26" y="14" width="268" height="100" rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          <path d="M26 30H294" stroke="var(--line)" strokeWidth="1" />
          <circle cx="38" cy="22" r="2.2" fill="var(--line-strong)" />
          <circle cx="46" cy="22" r="2.2" fill="var(--line-strong)" />
          <circle cx="54" cy="22" r="2.2" fill="var(--accent)" />
          {/* Left architectural tower illustration */}
          <rect x="38" y="38" width="108" height="66" rx="5" fill="url(#p1g)" stroke="var(--accent-border)" strokeWidth="1" />
          <rect x="52" y="56" width="24" height="48" rx="2" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.2" />
          <rect x="82" y="46" width="30" height="58" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <rect x="118" y="64" width="18" height="40" rx="2" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          <path d="M58 64H70M58 72H70M58 80H70M89 55H105M89 63H105M89 71H105M89 79H105" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" />
          {/* Right listing summary cards */}
          <rect x="156" y="38" width="126" height="28" rx="5" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <rect x="164" y="45" width="54" height="5" rx="2.5" fill="var(--ink)" opacity="0.7" />
          <rect x="164" y="54" width="84" height="4" rx="2" fill="var(--line-strong)" />
          <rect x="242" y="45" width="32" height="12" rx="3" fill="var(--accent)" opacity="0.9" />
          <rect x="156" y="72" width="60" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <rect x="164" y="80" width="34" height="4" rx="2" fill="var(--accent)" />
          <rect x="164" y="89" width="44" height="4" rx="2" fill="var(--line-strong)" />
          <rect x="222" y="72" width="60" height="32" rx="5" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <rect x="230" y="80" width="36" height="4" rx="2" fill="var(--ink)" opacity="0.6" />
          <rect x="230" y="89" width="42" height="4" rx="2" fill="var(--line-strong)" />
        </svg>
      );

    case 2: // Medicinal Plant Analysis — AI Vision Scanner + CNN Confidence Panel
      return (
        <svg viewBox="0 0 320 128" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="14" width="268" height="100" rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          {/* Left Vision Reticle */}
          <rect x="40" y="26" width="82" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          {/* Corner brackets */}
          <path d="M48 38V32H54M114 38V32H108M48 90V96H54M114 90V96H108" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
          {/* Crisp botanical leaf */}
          <path d="M62 84C64 56 80 42 102 40C100 66 84 82 62 84Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <path d="M62 84L94 48" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M44 64H118" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          {/* Right CNN Classification Results */}
          <rect x="134" y="26" width="146" height="76" rx="6" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <rect x="146" y="36" width="66" height="5" rx="2.5" fill="var(--ink)" opacity="0.75" />
          <rect x="236" y="34" width="32" height="10" rx="3" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="0.8" />
          {/* Confidence bars */}
          <rect x="146" y="52" width="122" height="6" rx="3" fill="var(--line)" />
          <rect x="146" y="52" width="108" height="6" rx="3" fill="var(--accent)" />
          <rect x="146" y="67" width="122" height="6" rx="3" fill="var(--line)" />
          <rect x="146" y="67" width="76" height="6" rx="3" fill="var(--accent)" opacity="0.55" />
          <rect x="146" y="82" width="122" height="6" rx="3" fill="var(--line)" />
          <rect x="146" y="82" width="48" height="6" rx="3" fill="var(--line-strong)" />
        </svg>
      );

    case 3: // Retail Sales Dashboard — Executive KPI + Bar & Line BI Board
      return (
        <svg viewBox="0 0 320 128" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="14" width="268" height="100" rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          {/* Top 3 KPI mini-cards */}
          {[38, 122, 206].map((x, i) => (
            <g key={x}>
              <rect x={x} y="24" width="76" height="24" rx="4" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
              <rect x={x + 8} y="30" width="28" height="3.5" rx="1.75" fill="var(--line-strong)" />
              <rect x={x + 8} y="38" width={i === 0 ? 44 : i === 1 ? 36 : 48} height="5" rx="2.5" fill={i === 1 ? 'var(--accent)' : 'var(--ink)'} opacity="0.8" />
            </g>
          ))}
          {/* Main Bar Chart area */}
          <rect x="38" y="54" width="244" height="50" rx="5" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          {[
            { x: 54, h: 18, active: false },
            { x: 80, h: 26, active: false },
            { x: 106, h: 22, active: false },
            { x: 132, h: 32, active: true },
            { x: 158, h: 28, active: false },
            { x: 184, h: 38, active: true },
            { x: 210, h: 30, active: false },
            { x: 236, h: 40, active: true },
          ].map((b) => (
            <rect
              key={b.x}
              x={b.x}
              y={98 - b.h}
              width="16"
              height={b.h}
              rx="2.5"
              fill={b.active ? 'var(--accent)' : 'var(--line-strong)'}
              opacity={b.active ? 0.9 : 0.55}
            />
          ))}
          <path d="M62 78L88 70L114 73L140 62L166 66L192 58L218 64L244 56" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 4: // LawScribe — Legal Doc → AI Summarizer Split View
      return (
        <svg viewBox="0 0 320 128" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="14" width="268" height="100" rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          {/* Left Source Legal Contract */}
          <rect x="40" y="24" width="94" height="80" rx="5" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <rect x="50" y="34" width="46" height="4.5" rx="2" fill="var(--ink)" opacity="0.65" />
          {[46, 54, 62, 70, 78, 86, 94].map((y, idx) => (
            <rect
              key={y}
              x="50"
              y={y}
              width={idx % 2 === 0 ? 72 : 58}
              height="3"
              rx="1.5"
              fill={idx === 2 || idx === 5 ? 'var(--accent)' : 'var(--line-strong)'}
              opacity={idx === 2 || idx === 5 ? 0.75 : 0.6}
            />
          ))}
          {/* Center NLP arrow */}
          <circle cx="160" cy="64" r="11" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <path d="M156 64H164M161 60L165 64L161 68" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Right Concise Summary Card */}
          <rect x="186" y="24" width="94" height="80" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" strokeWidth="1.1" />
          <rect x="196" y="34" width="52" height="5" rx="2.5" fill="var(--accent)" />
          {[48, 62, 76, 90].map((y) => (
            <g key={y}>
              <circle cx="200" cy={y + 2} r="2.5" fill="var(--accent)" />
              <rect x="208" y={y} width="60" height="4" rx="2" fill="var(--ink)" opacity="0.65" />
            </g>
          ))}
        </svg>
      );

    case 5: // Krisha Villa — Luxury Resort & Booking UI
      return (
        <svg viewBox="0 0 320 128" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="14" width="268" height="100" rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          {/* Modern Villa Architectural Silhouette */}
          <rect x="38" y="24" width="136" height="80" rx="6" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <path d="M52 64L106 34L160 64" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="64" y="58" width="84" height="32" rx="2" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.1" />
          <rect x="96" y="68" width="20" height="22" rx="1.5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.1" />
          <path d="M48 96C64 90 80 100 96 95C112 90 128 100 144 95C154 92 160 95 166 95" stroke="var(--accent)" strokeWidth="1.3" strokeLinecap="round" />
          {/* Right Booking Widget */}
          <rect x="184" y="24" width="98" height="80" rx="6" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <rect x="194" y="34" width="54" height="5" rx="2.5" fill="var(--ink)" opacity="0.75" />
          <rect x="194" y="46" width="78" height="14" rx="3" fill="var(--surface)" stroke="var(--line)" strokeWidth="1" />
          <rect x="194" y="65" width="78" height="14" rx="3" fill="var(--surface)" stroke="var(--line)" strokeWidth="1" />
          <rect x="194" y="85" width="78" height="12" rx="4" fill="var(--accent)" />
        </svg>
      );

    case 6: // Calorie Burn Predictor — Biometric ECG + ML Accuracy Ring
      return (
        <svg viewBox="0 0 320 128" className="w-full h-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="p6g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.25" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="26" y="14" width="268" height="100" rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          {/* Left ECG Telemetry Graph */}
          <rect x="38" y="24" width="154" height="80" rx="6" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <path d="M46 72H76L88 42L102 88L116 48L128 72H154L164 56L174 78L184 72" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M46 72H76L88 42L102 88L116 48L128 72H154L164 56L174 78L184 72V96H46V72Z" fill="url(#p6g)" />
          <circle cx="88" cy="42" r="3" fill="var(--accent)" />
          {/* Right 91% Accuracy Gauge */}
          <rect x="202" y="24" width="80" height="80" rx="6" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <circle cx="242" cy="64" r="24" stroke="var(--line)" strokeWidth="4.5" />
          <circle cx="242" cy="64" r="24" stroke="var(--accent)" strokeWidth="4.5" strokeDasharray="136 151" strokeLinecap="round" transform="rotate(-90 242 64)" />
          <rect x="230" y="61" width="24" height="6" rx="3" fill="var(--ink)" opacity="0.75" />
        </svg>
      );

    case 7: // TMT Ecommerce Platform — Storefront Product Grid + Cart
      return (
        <svg viewBox="0 0 320 128" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="14" width="268" height="100" rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          {/* Store top bar */}
          <rect x="38" y="23" width="150" height="12" rx="4" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <rect x="242" y="23" width="40" height="12" rx="4" fill="var(--accent)" />
          {/* 3 Product Cards */}
          {[38, 122, 206].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y="43"
                width="76"
                height="61"
                rx="5"
                fill="var(--bg-subtle)"
                stroke={idx === 1 ? 'var(--accent)' : 'var(--line)'}
                strokeWidth={idx === 1 ? '1.3' : '1'}
              />
              <rect
                x={x + 7}
                y="50"
                width="62"
                height="28"
                rx="3"
                fill={idx === 1 ? 'var(--accent-soft)' : 'var(--line)'}
                opacity="0.8"
              />
              <rect x={x + 7} y="84" width="42" height="4" rx="2" fill="var(--ink)" opacity="0.7" />
              <rect x={x + 7} y="92" width="26" height="4" rx="2" fill="var(--accent)" />
            </g>
          ))}
        </svg>
      );

    default: // Looper Analytics — SaaS Funnel & Live Spline Area Chart
      return (
        <svg viewBox="0 0 320 128" className="w-full h-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="p8g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <rect x="26" y="14" width="268" height="100" rx="8" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1" />
          {/* Left Funnel Bars */}
          <rect x="38" y="24" width="84" height="80" rx="6" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <rect x="48" y="34" width="64" height="9" rx="3" fill="var(--accent)" />
          <rect x="54" y="49" width="52" height="9" rx="3" fill="var(--accent)" opacity="0.75" />
          <rect x="61" y="64" width="38" height="9" rx="3" fill="var(--accent)" opacity="0.5" />
          <rect x="68" y="79" width="24" height="9" rx="3" fill="var(--line-strong)" />
          {/* Right Real-Time Spline Area */}
          <rect x="132" y="24" width="150" height="80" rx="6" fill="var(--bg-subtle)" stroke="var(--line)" strokeWidth="1" />
          <path d="M142 88C164 82 178 56 202 60C226 64 242 38 272 34V94H142V88Z" fill="url(#p8g)" />
          <path d="M142 88C164 82 178 56 202 60C226 64 242 38 272 34" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="202" cy="60" r="3" fill="var(--accent)" />
          <circle cx="272" cy="34" r="3.5" fill="var(--accent)" />
        </svg>
      );
  }
}

export function ProjectArtwork({ projectId, large = false }: ProjectArtworkProps) {
  const meta = META[projectId] ?? META[1];
  const Icon = meta.icon;

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        backgroundImage: 'radial-gradient(var(--dot-color) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      {/* Bespoke mini-UI vector preview */}
      <div className="absolute inset-0 group-hover:scale-[1.03] transition-transform duration-500">
        <ProjectPattern id={projectId} />
      </div>

      {/* Crisp icon badge */}
      <div
        className={`absolute ${
          large ? 'top-3 left-4 w-9 h-9 rounded-lg' : 'bottom-2 left-2.5 w-7 h-7 rounded-lg'
        } flex items-center justify-center border`}
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--accent-border)',
          color: 'var(--accent)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <Icon size={large ? 17 : 14} />
      </div>

      {/* Large modal technical label — tucked cleanly in top-left next to icon */}
      {large && (
        <div
          className="absolute top-4 left-15 text-[10px] font-mono-label uppercase tracking-[0.16em] px-2.5 py-1 rounded-md border"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--line)',
            color: 'var(--ink-secondary)',
          }}
        >
          PRJ // {meta.code} · {meta.tag}
        </div>
      )}
    </div>
  );
}
