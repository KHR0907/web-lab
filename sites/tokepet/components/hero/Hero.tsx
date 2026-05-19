'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Play } from 'lucide-react';
import { PetCanvas } from './PetCanvas';
import { cn } from '@/lib/utils';

export function Hero() {
  return (
    <section
      id="top"
      className={cn(
        'relative isolate overflow-hidden px-4 pt-32 pb-0 sm:pt-40',
        'bg-bg text-fg',
      )}
    >
      {/* Grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1F1F25 1px, transparent 1px), linear-gradient(to bottom, #1F1F25 1px, transparent 1px)',
          backgroundSize: '5rem 4rem',
          maskImage:
            'radial-gradient(ellipse 80% 50% at 50% 0%, #000 60%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 50% at 50% 0%, #000 60%, transparent 100%)',
        }}
      />

      {/* Lime radial glow top */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-200px] -z-10 h-[600px] w-[1100px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(163,230,53,0.45), transparent 70%)',
        }}
      />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 text-center sm:gap-16">
        {/* Eyebrow badge */}
        <motion.a
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          href="#features"
          className={cn(
            'group inline-flex items-center gap-2 rounded-full px-4 py-1.5',
            'border border-border-bright bg-bg-elev/60 backdrop-blur',
            'font-mono text-xs uppercase tracking-widest text-fg-muted',
            'transition-colors hover:border-accent hover:text-fg',
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-glow-sm" />
          <span>DESKTOP PET · macOS / WINDOWS</span>
          <ArrowRight
            size={12}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </motion.a>

        {/* Gradient title */}
        <div className="flex flex-col items-center gap-8">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'max-w-5xl text-balance bg-clip-text font-semibold leading-[1.05] tracking-tighter text-transparent',
              'text-5xl sm:text-7xl md:text-8xl',
            )}
            style={{
              backgroundImage:
                'linear-gradient(180deg, #F4F4F5 0%, #F4F4F5 30%, rgba(244,244,245,0.6) 100%)',
            }}
          >
            AI가 토큰을 쓸 때마다,
            <br />
            펫이{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, #D4FF6B 0%, #A3E635 100%)',
              }}
            >
              자란다.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="max-w-2xl text-balance text-base text-fg-muted sm:text-xl"
          >
            Claude Code, Gemini CLI, Codex의 토큰 사용량을 먹이로 변환해
            데스크탑 펫을 키우세요. 코딩할수록 귀여워집니다.
          </motion.p>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#download"
            className={cn(
              'inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium',
              'bg-accent text-bg shadow-glow-sm transition-all',
              'hover:scale-[1.02] hover:shadow-glow active:scale-[0.98]',
              'focus-ring',
            )}
          >
            <Download size={18} />
            Download for macOS
          </a>
          <a
            href="#demo"
            className={cn(
              'group inline-flex h-12 items-center gap-2 rounded-full px-6 font-medium',
              'border border-border-bright bg-bg-elev/60 text-fg backdrop-blur transition-all',
              'hover:border-accent hover:bg-bg-elev-2',
              'focus-ring',
            )}
          >
            <Play size={14} className="text-accent" />
            See it in action
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.4 }}
          className="font-mono text-xs text-fg-dim"
        >
          macOS 12+ · Windows 10+ · 무료로 시작
        </motion.p>

        {/* Mockup frame with pet canvas */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-4xl pt-8"
        >
          {/* Lime bottom glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(163,230,53,0.4), transparent 60%)',
            }}
          />

          {/* Mac-style window mockup */}
          <div className="rounded-2xl border border-border-bright/50 bg-accent/[0.03] p-2 backdrop-blur shadow-2xl">
            <div className="overflow-hidden rounded-xl border border-border bg-bg-elev">
              {/* Title bar */}
              <div className="flex items-center gap-2 border-b border-border bg-bg-elev-2 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                  <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                  <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                </div>
                <div className="mx-auto rounded-md bg-bg px-3 py-1 font-mono text-xs text-fg-dim">
                  ~/tokepet
                </div>
              </div>
              {/* Window body */}
              <div className="grid gap-0 sm:grid-cols-[1fr_1.2fr]">
                {/* Pet panel */}
                <div className="flex items-center justify-center bg-[#070708] p-8">
                  <PetCanvas />
                </div>
                {/* Stats panel */}
                <div className="flex flex-col gap-4 border-t border-border bg-bg-elev p-6 sm:border-l sm:border-t-0">
                  <StatRow label="TODAY" value="142,830" unit="tokens" />
                  <StatRow label="THIS WEEK" value="891,204" unit="tokens" />
                  <StatRow label="LEVEL" value="07" unit="→ 08" highlight />
                  <ProgressBar value={62} />
                  <ModelBreakdown />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fade bottom into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent"
      />
    </section>
  );
}

function StatRow({
  label,
  value,
  unit,
  highlight,
}: {
  label: string;
  value: string;
  unit: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 font-mono">
      <span className="text-[10px] uppercase tracking-widest text-fg-dim">
        {label}
      </span>
      <div className="flex items-baseline gap-1.5">
        <span
          className={cn(
            'text-xl font-medium tabular-nums',
            highlight ? 'text-accent' : 'text-fg',
          )}
        >
          {value}
        </span>
        <span className="text-xs text-fg-dim">{unit}</span>
      </div>
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-fg-dim">
        <span>XP TO NEXT</span>
        <span>{value}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-bg-elev-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.4, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-accent shadow-glow-sm"
        />
      </div>
    </div>
  );
}

function ModelBreakdown() {
  const models = [
    { name: 'claude-opus', pct: 48, color: 'bg-accent' },
    { name: 'gemini-2.5', pct: 31, color: 'bg-accent/60' },
    { name: 'codex', pct: 21, color: 'bg-accent/30' },
  ];
  return (
    <div className="flex flex-col gap-2 pt-2">
      <div className="font-mono text-[10px] uppercase tracking-widest text-fg-dim">
        BY MODEL
      </div>
      <div className="flex h-2 overflow-hidden rounded-full bg-bg-elev-2">
        {models.map((m) => (
          <motion.div
            key={m.name}
            initial={{ width: 0 }}
            animate={{ width: `${m.pct}%` }}
            transition={{ duration: 1, delay: 1.5 }}
            className={cn('h-full', m.color)}
          />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-fg-dim">
        {models.map((m) => (
          <li key={m.name} className="flex items-center gap-1.5">
            <span className={cn('h-1.5 w-1.5 rounded-full', m.color)} />
            <span>
              {m.name} <span className="text-fg">{m.pct}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
