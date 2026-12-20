import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import * as Tabs from '@radix-ui/react-tabs';
import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';
import { CERTS, EXPERIENCES, TECH_CATS } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { Tilt3DCard } from './ThreeDEffects';

// ─── RESTRAINED CONFETTI ──────────────────────────────────────────────────────
export function fireClassicConfetti() {
  confetti({
    particleCount: 45,
    spread: 58,
    origin: { y: 0.74 },
    colors: ['#1E40AF', '#D4A359', '#141413', '#ECECE8'],
  });
}

// ─── DISTINCT JEWEL-TONE DOMAIN PALETTE ──────────────────────────────────────
const DOMAIN_COLORS: Record<string, string> = {
  Languages: '#F59E0B',
  Frontend: '#0EA5E9',
  Backend: '#22C55E',
  Database: '#10B981',
  'AI / ML': '#F43F5E',
  'Data Analytics': '#8B5CF6',
  'Cloud & Deploy': '#F97316',
  Tools: '#3B82F6',
};

// ─── INTERACTIVE MULTI-COLOR SKILL VISUAL (BREAKDOWN + DONUT) ────────────────
export function SkillRadarCard({
  activeCategory,
  onSelectCategory,
}: {
  activeCategory: string;
  onSelectCategory: (name: string) => void;
}) {
  const { isDark } = useTheme();
  const [view, setView] = useState<'meters' | 'donut'>('meters');

  const chartData = TECH_CATS.map((cat) => ({
    domain: cat.name,
    short:
      cat.name === 'Data Analytics'
        ? 'Analytics'
        : cat.name === 'Cloud & Deploy'
          ? 'Cloud'
          : cat.name,
    skillsCount: cat.skills.length,
    color: DOMAIN_COLORS[cat.name] ?? cat.color,
  }));

  const totalSkills = chartData.reduce((sum, d) => sum + d.skillsCount, 0);
  const maxCount = Math.max(...chartData.map((d) => d.skillsCount));
  const activeItem = chartData.find((d) => d.domain === activeCategory) ?? chartData[0];

  return (
    <Tilt3DCard
      maxTilt={4}
      className="paper-card accent-top-bar rounded-2xl overflow-hidden p-4 flex flex-col justify-between h-full"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <span
            className="text-[10.5px] font-mono-label uppercase tracking-[0.16em]"
            style={{ color: 'var(--ink-muted)' }}
          >
            Stack Distribution
          </span>
          <h3 className="font-editorial text-lg font-semibold mt-0.5" style={{ color: 'var(--ink)' }}>
            Technical Breadth
          </h3>
        </div>

        {/* Clean view switcher */}
        <div
          className="inline-flex rounded-lg p-0.5 border text-[11px] font-mono-label shrink-0"
          style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--line)' }}
        >
          {[
            { id: 'meters', label: 'Meters' },
            { id: 'donut', label: 'Donut' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setView(mode.id as 'meters' | 'donut')}
              className="px-2.5 py-1 rounded-md transition-colors cursor-pointer focus:outline-none"
              style={{
                backgroundColor: view === mode.id ? 'var(--surface)' : 'transparent',
                color: view === mode.id ? 'var(--ink)' : 'var(--ink-muted)',
              }}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {view === 'meters' ? (
        <div className="space-y-1 my-auto">
          {chartData.map((item) => {
            const isSel = item.domain === activeCategory;
            const pct = Math.round((item.skillsCount / maxCount) * 100);
            return (
              <button
                key={item.domain}
                type="button"
                onClick={() => onSelectCategory(item.domain)}
                className="w-full text-left px-2.5 py-1 rounded-lg transition-all cursor-pointer focus:outline-none"
                style={{
                  backgroundColor: isSel ? 'var(--bg-subtle)' : 'transparent',
                  border: `1px solid ${isSel ? item.color : 'transparent'}`,
                }}
              >
                <div className="flex items-center justify-between text-[11.5px] mb-0.5">
                  <span className="flex items-center gap-2 font-medium" style={{ color: 'var(--ink)' }}>
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.domain}
                  </span>
                  <span
                    className="font-mono-label text-[11px] font-semibold"
                    style={{ color: isSel ? item.color : 'var(--ink-muted)' }}
                  >
                    {item.skillsCount}
                  </span>
                </div>
                <div
                  className="w-full h-1.5 rounded-full overflow-hidden"
                  style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(17,17,16,0.07)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: item.color,
                      opacity: isSel ? 1 : 0.72,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center my-auto">
          <div className="w-full h-[210px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="skillsCount"
                  nameKey="domain"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={3}
                  stroke="none"
                  onClick={(entry) => {
                    if (entry?.domain) onSelectCategory(String(entry.domain));
                  }}
                  className="cursor-pointer"
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.domain}
                      fill={entry.color}
                      opacity={entry.domain === activeCategory ? 1 : 0.65}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#161619' : '#FFFFFF',
                    border: `1px solid ${isDark ? '#2E2E36' : '#DFDDD4'}`,
                    borderRadius: 8,
                    color: isDark ? '#F3F2EE' : '#111110',
                    fontSize: 12,
                  }}
                  formatter={(value: number) => [`${value} technologies`, 'Count']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <span
                className="font-editorial text-2xl font-semibold leading-none"
                style={{ color: activeItem.color }}
              >
                {activeItem.skillsCount}
              </span>
              <span
                className="text-[10px] font-mono-label uppercase tracking-wider mt-1 truncate max-w-[96px]"
                style={{ color: 'var(--ink)' }}
              >
                {activeItem.short}
              </span>
              <span className="text-[9px] font-mono-label mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                of {totalSkills} total
              </span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mt-1">
            {chartData.map((item) => (
              <button
                key={item.domain}
                type="button"
                onClick={() => onSelectCategory(item.domain)}
                className="inline-flex items-center gap-1 text-[10px] font-mono-label cursor-pointer focus:outline-none"
                style={{
                  color: item.domain === activeCategory ? 'var(--ink)' : 'var(--ink-muted)',
                  fontWeight: item.domain === activeCategory ? 600 : 400,
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                {item.short}
              </button>
            ))}
          </div>
        </div>
      )}

      <div
        className="flex items-center justify-between pt-2 mt-2 border-t text-[11px]"
        style={{ borderColor: 'var(--line)', color: 'var(--ink-muted)' }}
      >
        <span>Click any domain to inspect</span>
        <span className="font-mono-label font-semibold" style={{ color: activeItem.color }}>
          {activeCategory}
        </span>
      </div>
    </Tilt3DCard>
  );
}

const ROLE_SUMMARIES: Record<number, { strong: string; text: string }[]> = {
  1: [
    { strong: 'MERN Stack', text: 'Full-Stack Web Apps' },
    { strong: 'REST APIs', text: 'Performance Optimization' },
    { strong: '7 Months', text: 'Pune, Maharashtra' },
  ],
  2: [
    { strong: '100+ Participants', text: 'Vizathon Hackathon' },
    { strong: '15+ Members', text: 'Cross-Department Team' },
    { strong: 'Technical Lead', text: 'Workshops & Web Projects' },
  ],
  3: [
    { strong: 'Solidity', text: 'Ethereum Smart Contracts' },
    { strong: 'Web3.js', text: 'Decentralized Apps (DApps)' },
    { strong: 'Blockchain', text: 'Navi Mumbai, Maharashtra' },
  ],
  4: [
    { strong: 'Java & XML', text: 'Android Studio & SDK' },
    { strong: 'Material Design', text: 'User-Friendly Mobile UI' },
    { strong: 'Remote', text: 'Full Android App Lifecycle' },
  ],
};

// ─── RADIX UI TABS EXPERIENCE VIEWER (UNIFIED HERO THEME) ────────────────────
export function ExperienceTabs() {
  const [activeId, setActiveId] = useState(String(EXPERIENCES[0].id));
  const summaryItems = ROLE_SUMMARIES[Number(activeId)] ?? ROLE_SUMMARIES[1];

  return (
    <div>
      <Tabs.Root
        value={activeId}
        onValueChange={setActiveId}
        className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-stretch"
      >
      {/* Left company rail */}
      <Tabs.List
        aria-label="Work experience roles"
        className="md:col-span-4 flex md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-2 md:pb-0 md:border-r md:pr-5"
        style={{ borderColor: 'var(--line)' }}
      >
        {EXPERIENCES.map((exp, idx) => (
          <Tabs.Trigger
            key={exp.id}
            value={String(exp.id)}
            className="group relative text-left px-4 py-3 rounded-xl transition-all shrink-0 md:shrink cursor-pointer border border-transparent hover:bg-[var(--surface)] data-[state=active]:border-[var(--line-strong)] data-[state=active]:bg-[var(--surface)] data-[state=active]:shadow-sm focus:outline-none"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="text-[10.5px] font-mono-label font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  0{idx + 1}
                </span>
                <span className="font-grotesk font-semibold text-sm group-data-[state=active]:text-[var(--ink)] text-[var(--ink-secondary)]">
                  {exp.company}
                </span>
              </div>
              <span
                className="text-[10px] font-mono-label px-2 py-0.5 rounded hidden sm:inline"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                }}
              >
                {exp.type}
              </span>
            </div>
            <div
              className="text-xs font-mono-label mt-1 pl-5"
              style={{ color: 'var(--ink-muted)' }}
            >
              {exp.period}
            </div>
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {/* Right detail panel */}
      <div className="md:col-span-8">
        {EXPERIENCES.map((exp) => (
          <Tabs.Content key={exp.id} value={String(exp.id)} className="outline-none h-full">
            <Tilt3DCard
              maxTilt={3.5}
              className="paper-card accent-top-bar rounded-2xl overflow-hidden p-5 sm:p-6"
            >
              <div className="h-full flex flex-col justify-between">
                <div>
                  <div
                    className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pb-3.5 mb-4 border-b"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <div>
                      <span
                        className="inline-block text-[10.5px] font-mono-label uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-md mb-1.5"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          color: 'var(--accent)',
                        }}
                      >
                        {exp.type}
                      </span>
                      <h3
                        className="font-editorial text-xl sm:text-2xl font-semibold"
                        style={{ color: 'var(--ink)' }}
                      >
                        {exp.role}
                      </h3>
                      <div
                        className="text-sm font-semibold mt-0.5"
                        style={{ color: 'var(--accent)' }}
                      >
                        {exp.company}
                      </div>
                    </div>
                    <div
                      className="sm:text-right text-xs font-mono-label space-y-1 shrink-0"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      <div className="flex items-center sm:justify-end gap-1.5">
                        <Clock size={12} style={{ color: 'var(--accent)' }} />
                        {exp.period}
                      </div>
                      <div className="flex items-center sm:justify-end gap-1.5">
                        <MapPin size={12} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="pt-3 border-t flex flex-wrap gap-1.5"
                  style={{ borderColor: 'var(--line)' }}
                >
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-mono-label font-medium"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--ink-secondary)',
                        border: '1px solid var(--line)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </Tabs.Content>
        ))}
      </div>
      </Tabs.Root>

      {/* Dynamic Role-Specific Summary Strip */}
      <div
        className="mt-5 paper-card rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono-label"
        style={{ color: 'var(--ink-muted)' }}
      >
        {summaryItems.map((item) => (
          <span key={item.strong} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
            <strong style={{ color: 'var(--ink)' }}>{item.strong}</strong> · {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── FLAGSHIP CERTIFICATIONS SHOWCASE ────────────────────────────────────────
export function CertificationsCarousel() {
  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-2.5">
        <div className="flex items-center gap-2.5">
          <h3 className="font-editorial text-lg sm:text-xl font-semibold" style={{ color: 'var(--ink)' }}>
            Certifications
          </h3>
          <span
            className="text-[10px] font-mono-label px-2 py-0.5 rounded"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            {CERTS.length} Verified
          </span>
        </div>
        <span className="text-[11px] font-mono-label hidden sm:inline" style={{ color: 'var(--ink-muted)' }}>
          Microsoft · FutureSkill Prime
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {CERTS.map((c, idx) => (
          <Tilt3DCard key={c.title} maxTilt={4.5} className="paper-card accent-top-bar rounded-xl overflow-hidden p-3.5">
            <div className="h-full flex flex-col justify-between">
              <div className="mb-2">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center border"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent-border)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Award size={14} />
                    </span>
                    <span className="text-[10.5px] font-mono-label font-semibold" style={{ color: 'var(--ink-muted)' }}>
                      CERT // 0{idx + 1}
                    </span>
                  </div>
                  <span
                    className="text-[10px] font-mono-label px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      border: '1px solid var(--line)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {c.year}
                  </span>
                </div>
                <h4
                  className="font-editorial font-semibold text-base leading-snug mb-0.5"
                  style={{ color: 'var(--ink)' }}
                >
                  {c.title}
                </h4>
                <div className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                  {c.issuer}
                </div>
              </div>

              <div
                className="pt-2 border-t flex items-center justify-between"
                style={{ borderColor: 'var(--line)' }}
              >
                <span className="text-[10px] font-mono-label uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  Verified Credential
                </span>
                <button
                  type="button"
                  onClick={() =>
                    toast.success(c.title, {
                      description: `Issued by ${c.issuer} (${c.year})`,
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs font-medium hover:underline cursor-pointer focus:outline-none"
                  style={{ color: 'var(--accent)' }}
                >
                  Verify <ArrowUpRight size={12} />
                </button>
              </div>
            </div>
          </Tilt3DCard>
        ))}
      </div>
    </div>
  );
}
