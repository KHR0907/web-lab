'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

type Tier = {
  name: string;
  monthly: number;
  annual: number;
  tagline: string;
  features: { text: string; highlight?: boolean }[];
  cta: string;
  popular?: boolean;
};

const TIERS: Tier[] = [
  {
    name: 'Free',
    monthly: 0,
    annual: 0,
    tagline: '취미 개발자 / 가볍게 시작하기 좋은',
    features: [
      { text: '펫 1마리', highlight: true },
      { text: '기본 진화 트리 (Lv. 15까지)' },
      { text: '기본 통계 (일간)' },
      { text: 'macOS · Windows' },
      { text: '커뮤니티 지원' },
    ],
    cta: 'Download Free',
  },
  {
    name: 'Pro',
    monthly: 4.99,
    annual: 49.9,
    tagline: '진지하게 키우고 싶다면',
    features: [
      { text: '펫 무제한', highlight: true },
      { text: '레어 스킨 & 아이템', highlight: true },
      { text: '전체 진화 트리 (Lv. 99까지)' },
      { text: '멀티 펫 룸' },
      { text: '클라우드 동기화' },
      { text: '일·주·월간 리포트 + 비용 추정' },
      { text: '우선 지원' },
      { text: '향후 신규 기능 포함' },
    ],
    cta: 'Start Pro',
    popular: true,
  },
];

export function PricingTable() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      {/* Lime glow accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(163,230,53,0.25), transparent 60%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mb-12 flex flex-col items-center gap-4 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-widest text-accent"
          >
            [ PRICING ]
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-balance text-4xl font-semibold tracking-tight md:text-5xl"
          >
            심플한 가격.
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-md text-fg-muted">
            언제든 취소. 연 결제 시 2개월 무료.
          </motion.p>

          {/* Billing toggle */}
          <motion.div
            variants={fadeUp}
            className="mt-4 inline-flex items-center gap-1 rounded-full border border-border bg-bg-elev p-1"
          >
            {(['monthly', 'annual'] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setBilling(opt)}
                className={cn(
                  'relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-ring',
                  billing === opt
                    ? 'text-bg'
                    : 'text-fg-muted hover:text-fg',
                )}
              >
                {billing === opt && (
                  <motion.span
                    layoutId="pricing-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent shadow-glow-sm"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                  />
                )}
                {opt === 'monthly' ? 'Monthly' : 'Annual'}
                {opt === 'annual' && (
                  <span
                    className={cn(
                      'ml-1.5 font-mono text-[10px]',
                      billing === 'annual' ? 'text-bg/70' : 'text-accent',
                    )}
                  >
                    -17%
                  </span>
                )}
              </button>
            ))}
          </motion.div>
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2"
        >
          {TIERS.map((tier) => (
            <motion.li
              key={tier.name}
              variants={fadeUp}
              className={cn(
                'group relative overflow-hidden rounded-3xl border bg-bg-elev p-8',
                tier.popular
                  ? 'border-accent shadow-glow-sm'
                  : 'border-border hover:border-border-bright',
              )}
            >
              {/* Popular corner ribbon */}
              {tier.popular && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 top-6 rotate-45 bg-accent px-12 py-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-bg shadow-glow-sm"
                >
                  Popular
                </div>
              )}

              {/* Gradient overlay for popular */}
              {tier.popular && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -z-10 opacity-30"
                  style={{
                    background:
                      'radial-gradient(ellipse at top left, rgba(163,230,53,0.25), transparent 50%)',
                  }}
                />
              )}

              <div className="flex flex-col gap-6">
                {/* Header */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-mono text-xs uppercase tracking-widest text-fg-dim">
                      {tier.name}
                    </h3>
                    {tier.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
                        <Sparkles size={10} />
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-fg-muted">{tier.tagline}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`${tier.name}-${billing}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="text-5xl font-semibold tracking-tighter tabular-nums text-fg"
                    >
                      $
                      {tier.monthly === 0
                        ? '0'
                        : billing === 'monthly'
                          ? tier.monthly.toFixed(2)
                          : (tier.annual / 12).toFixed(2)}
                    </motion.span>
                  </AnimatePresence>
                  {tier.monthly > 0 && (
                    <span className="text-sm text-fg-muted">
                      /mo {billing === 'annual' && '(billed annually)'}
                    </span>
                  )}
                </div>

                {/* Annual savings */}
                {tier.monthly > 0 && billing === 'annual' && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="-mt-3 font-mono text-xs text-accent"
                  >
                    Save ${(tier.monthly * 12 - tier.annual).toFixed(2)}/year
                  </motion.div>
                )}

                {/* Divider */}
                <div className="h-px bg-border" />

                {/* Features */}
                <ul className="flex flex-col gap-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat.text}
                      className="flex items-start gap-3 text-sm"
                    >
                      <span
                        className={cn(
                          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                          feat.highlight
                            ? 'bg-accent text-bg'
                            : 'bg-accent/15 text-accent',
                        )}
                      >
                        <Check size={10} strokeWidth={3} />
                      </span>
                      <span
                        className={cn(
                          feat.highlight ? 'text-fg font-medium' : 'text-fg-muted',
                        )}
                      >
                        {feat.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#download"
                  className={cn(
                    'mt-4 inline-flex h-12 w-full items-center justify-center rounded-full font-medium transition-all focus-ring',
                    tier.popular
                      ? 'bg-accent text-bg shadow-glow-sm hover:scale-[1.01] hover:shadow-glow'
                      : 'border border-border-bright text-fg hover:bg-bg-elev-2 hover:border-accent/40',
                  )}
                >
                  {tier.cta}
                </a>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
