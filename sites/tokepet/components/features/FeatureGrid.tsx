'use client';

import { motion } from 'framer-motion';
import { Activity, Sparkles, BarChart3, type LucideIcon } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
  visual: React.ReactNode;
};

function GraphVisual() {
  return (
    <svg viewBox="0 0 200 80" className="h-full w-full">
      <defs>
        <linearGradient id="gFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A3E635" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#A3E635" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M 0 70 L 30 55 L 60 60 L 90 40 L 120 45 L 150 25 L 200 15 L 200 80 L 0 80 Z"
        fill="url(#gFill)"
      />
      <path
        d="M 0 70 L 30 55 L 60 60 L 90 40 L 120 45 L 150 25 L 200 15"
        stroke="#A3E635"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

function EvolutionVisual() {
  return (
    <div className="flex items-center gap-4 font-mono text-fg-dim">
      <span className="text-2xl">●</span>
      <span>→</span>
      <span className="text-3xl">◉</span>
      <span>→</span>
      <span className="text-4xl text-accent">✦</span>
    </div>
  );
}

function StatsVisual() {
  return (
    <div className="flex h-full w-full items-end gap-2 px-2 py-2">
      {[40, 70, 30, 90, 55, 80, 65].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-accent/40"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

const FEATURES: Feature[] = [
  {
    icon: Activity,
    title: '자동 토큰 트래킹',
    desc: '백그라운드에서 CLI 로그를 감지해 사용량을 자동 수집. 설정 0초.',
    visual: <GraphVisual />,
  },
  {
    icon: Sparkles,
    title: '펫 성장 시스템',
    desc: '토큰 = 경험치. 100k 토큰마다 진화. 30+ 단계, 레어 스킨 언락.',
    visual: <EvolutionVisual />,
  },
  {
    icon: BarChart3,
    title: '데일리 통계',
    desc: '어떤 모델에 얼마 썼는지 한눈에. 일/주/월 리포트 + 비용 추정.',
    visual: <StatsVisual />,
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mb-16 flex flex-col items-start gap-4"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-widest text-accent"
          >
            [ FEATURES ]
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="max-w-2xl text-4xl font-medium tracking-tight md:text-5xl"
          >
            토큰을 키우고, 펫을 키우고,<br />
            <span className="text-fg-muted">코딩 습관을 키운다.</span>
          </motion.h2>
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {FEATURES.map((f) => (
            <motion.li
              key={f.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="group flex flex-col gap-6 rounded-2xl border border-border bg-bg-elev p-8 transition-colors hover:border-accent/50"
            >
              <div className="flex h-32 items-center justify-center rounded-xl border border-border bg-bg-elev-2 p-4">
                {f.visual}
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-accent">
                  <f.icon size={18} />
                  <h3 className="text-lg font-medium text-fg">{f.title}</h3>
                </div>
                <p className="text-fg-muted leading-relaxed">{f.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
