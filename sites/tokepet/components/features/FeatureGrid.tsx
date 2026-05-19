'use client';

import { motion } from 'framer-motion';
import { Activity, Sparkles, BarChart3, Cpu, Zap, Calendar } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

export function FeatureGrid() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      {/* Top eyebrow */}
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mb-12 flex flex-col items-start gap-4"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-widest text-accent"
          >
            [ FEATURES ]
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-5xl"
          >
            토큰을 키우고, 펫을 키우고,{' '}
            <span className="text-fg-muted">코딩 습관을 키운다.</span>
          </motion.h2>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className={cn(
            'grid grid-cols-1 gap-4 md:grid-cols-6',
            'auto-rows-[minmax(180px,auto)]',
          )}
        >
          {/* Slot 1: Hero feature - 자동 토큰 트래킹 (large: 3 cols x 2 rows) */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-3 md:row-span-2"
          >
            <BentoCard className="relative h-full overflow-hidden">
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center gap-2 text-accent">
                  <Activity size={20} />
                  <span className="font-mono text-xs uppercase tracking-widest">
                    AUTO TRACKING
                  </span>
                </div>

                {/* Big graph visual */}
                <div className="my-6 -mx-2">
                  <BigGraph />
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
                    자동 토큰 트래킹
                  </h3>
                  <p className="text-fg-muted leading-relaxed">
                    백그라운드에서 CLI 로그를 감지해 사용량을 자동 수집.
                    Claude Code · Gemini · Codex · Cursor · Aider 모두 지원.
                    설정 0초.
                  </p>
                </div>
              </div>

              {/* Corner accent */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full opacity-30 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle, rgba(163,230,53,0.6), transparent 70%)',
                }}
              />
            </BentoCard>
          </motion.div>

          {/* Slot 2: 펫 성장 시스템 (3 cols x 1 row) */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-3 md:row-span-1"
          >
            <BentoCard className="h-full">
              <div className="flex h-full flex-col justify-between gap-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-accent">
                      <Sparkles size={16} />
                      <span className="font-mono text-xs uppercase tracking-widest">
                        EVOLUTION
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold">펫 성장 시스템</h3>
                  </div>
                  <span className="rounded-full border border-border-bright px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-fg-muted">
                    30+ STAGES
                  </span>
                </div>
                <EvolutionRow />
                <p className="text-sm text-fg-muted">
                  토큰 = 경험치. 100k마다 진화. 레어 스킨 언락.
                </p>
              </div>
            </BentoCard>
          </motion.div>

          {/* Slot 3: 일간 통계 (2 cols x 1 row) */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 md:row-span-1"
          >
            <BentoCard className="h-full">
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="flex items-center gap-2 text-accent">
                  <BarChart3 size={16} />
                  <span className="font-mono text-xs uppercase tracking-widest">
                    DAILY
                  </span>
                </div>
                <div>
                  <div className="font-mono text-4xl font-semibold tabular-nums text-fg">
                    142,830
                  </div>
                  <div className="mt-1 font-mono text-xs text-fg-dim">
                    tokens today
                  </div>
                </div>
                <DailyBars />
              </div>
            </BentoCard>
          </motion.div>

          {/* Slot 4: 모델 분석 (2 cols x 1 row) */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 md:row-span-1"
          >
            <BentoCard className="h-full">
              <div className="flex h-full flex-col gap-3">
                <div className="flex items-center gap-2 text-accent">
                  <Cpu size={16} />
                  <span className="font-mono text-xs uppercase tracking-widest">
                    BY MODEL
                  </span>
                </div>
                <ModelList />
              </div>
            </BentoCard>
          </motion.div>

          {/* Slot 5: 100% Local (2 cols x 1 row) */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 md:row-span-1"
          >
            <BentoCard className="relative h-full overflow-hidden">
              <div className="flex h-full flex-col justify-between gap-3">
                <div className="flex items-center gap-2 text-accent">
                  <Zap size={16} />
                  <span className="font-mono text-xs uppercase tracking-widest">
                    PRIVACY
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="font-mono text-3xl font-semibold tracking-tight text-fg">
                    100% Local
                  </div>
                  <p className="text-sm text-fg-muted">
                    API 키와 프롬프트는 외부로 전송되지 않습니다.
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-glow-sm" />
                  no telemetry · no tracking
                </div>
              </div>
            </BentoCard>
          </motion.div>

          {/* Slot 6: Wide bottom - 데일리 리포트 (6 cols x 1 row) */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-6 md:row-span-1"
          >
            <BentoCard className="h-full">
              <div className="flex h-full flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-accent">
                    <Calendar size={16} />
                    <span className="font-mono text-xs uppercase tracking-widest">
                      REPORTS
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    일·주·월간 리포트 + 비용 추정
                  </h3>
                  <p className="text-sm text-fg-muted">
                    어떤 모델에 얼마 썼는지 한눈에. 예상 청구액까지 자동 계산.
                  </p>
                </div>
                <ReportPreview />
              </div>
            </BentoCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function BentoCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'group rounded-2xl border border-border bg-bg-elev p-6',
        'transition-all duration-300',
        'hover:border-accent/40 hover:bg-bg-elev-2',
        className,
      )}
    >
      {children}
    </div>
  );
}

function BigGraph() {
  return (
    <svg viewBox="0 0 400 140" className="h-32 w-full">
      <defs>
        <linearGradient id="bigFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A3E635" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#A3E635" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bigStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A3E635" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#D4FF6B" />
          <stop offset="100%" stopColor="#A3E635" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[35, 70, 105].map((y) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2="400"
          y2={y}
          stroke="#26262C"
          strokeDasharray="2 4"
        />
      ))}
      <path
        d="M 0 110 L 40 95 L 80 100 L 120 75 L 160 85 L 200 60 L 240 65 L 280 40 L 320 50 L 360 25 L 400 15 L 400 140 L 0 140 Z"
        fill="url(#bigFill)"
      />
      <path
        d="M 0 110 L 40 95 L 80 100 L 120 75 L 160 85 L 200 60 L 240 65 L 280 40 L 320 50 L 360 25 L 400 15"
        stroke="url(#bigStroke)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* End dot */}
      <circle cx="400" cy="15" r="4" fill="#A3E635" />
      <circle cx="400" cy="15" r="8" fill="#A3E635" opacity="0.3" />
    </svg>
  );
}

function EvolutionRow() {
  const stages = [
    { size: 16, opacity: 0.4, label: 'LV.01' },
    { size: 22, opacity: 0.6, label: 'LV.05' },
    { size: 28, opacity: 0.8, label: 'LV.07', current: true },
    { size: 36, opacity: 0.4, label: 'LV.12' },
    { size: 44, opacity: 0.3, label: 'LV.20' },
  ];
  return (
    <div className="flex items-center justify-between">
      {stages.map((s, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <div
            className={cn(
              'rounded-full',
              s.current ? 'bg-accent shadow-glow-sm' : 'bg-fg-dim',
            )}
            style={{
              width: s.size,
              height: s.size,
              opacity: s.current ? 1 : s.opacity,
            }}
          />
          <span
            className={cn(
              'font-mono text-[9px] uppercase tracking-widest',
              s.current ? 'text-accent' : 'text-fg-dim',
            )}
          >
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function DailyBars() {
  const bars = [40, 70, 30, 90, 55, 80, 65];
  return (
    <div className="flex h-10 items-end gap-1.5">
      {bars.map((h, i) => (
        <div
          key={i}
          className={cn(
            'flex-1 rounded-sm',
            i === bars.length - 1 ? 'bg-accent shadow-glow-sm' : 'bg-accent/30',
          )}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

function ModelList() {
  const models = [
    { name: 'claude-opus', pct: 48 },
    { name: 'gemini-2.5', pct: 31 },
    { name: 'codex', pct: 21 },
  ];
  return (
    <ul className="flex flex-col gap-2.5">
      {models.map((m) => (
        <li key={m.name} className="flex flex-col gap-1">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-fg">{m.name}</span>
            <span className="text-fg-dim tabular-nums">{m.pct}%</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-bg-elev-2">
            <div
              className="h-full rounded-full bg-accent/70"
              style={{ width: `${m.pct}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ReportPreview() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:min-w-[320px]">
      {[
        { label: 'DAY', value: '142k', cost: '$0.42' },
        { label: 'WEEK', value: '891k', cost: '$2.67' },
        { label: 'MONTH', value: '3.4M', cost: '$10.20' },
      ].map((r) => (
        <div
          key={r.label}
          className="flex flex-col gap-1 rounded-xl border border-border bg-bg-elev-2 p-3"
        >
          <span className="font-mono text-[10px] uppercase tracking-widest text-fg-dim">
            {r.label}
          </span>
          <span className="font-mono text-lg font-semibold tabular-nums text-fg">
            {r.value}
          </span>
          <span className="font-mono text-xs text-accent tabular-nums">
            {r.cost}
          </span>
        </div>
      ))}
    </div>
  );
}
