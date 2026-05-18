'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';

type Tier = {
  name: string;
  price: string;
  cadence?: string;
  tagline: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

const TIERS: Tier[] = [
  {
    name: 'Free',
    price: '$0',
    tagline: '취미 개발자 / 가볍게 시작하기 좋은',
    features: ['펫 1마리', '기본 진화 트리', '기본 통계', 'macOS · Windows'],
    cta: 'Download Free',
  },
  {
    name: 'Pro',
    price: '$4.99',
    cadence: '/mo',
    tagline: '진지하게 키우고 싶다면',
    features: [
      '펫 무제한',
      '레어 스킨 & 아이템',
      '멀티 펫 룸',
      '클라우드 동기화',
      '우선 지원',
      '향후 신규 기능 포함',
    ],
    cta: 'Start Pro',
    popular: true,
  },
];

export function PricingTable() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mb-16 flex flex-col items-center gap-4 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-widest text-accent"
          >
            [ PRICING ]
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-medium tracking-tight md:text-5xl"
          >
            심플한 가격.
          </motion.h2>
          <motion.p variants={fadeUp} className="max-w-md text-fg-muted">
            언제든 취소. 연 결제 시 2개월 무료.
          </motion.p>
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
                'relative flex flex-col gap-6 rounded-2xl border bg-bg-elev p-8',
                tier.popular ? 'border-accent shadow-glow-sm' : 'border-border',
              )}
            >
              {tier.popular && (
                <Badge className="absolute -top-3 right-6">[ POPULAR ]</Badge>
              )}

              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-sm uppercase tracking-widest text-fg-dim">
                  {tier.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-medium tracking-tight">
                    {tier.price}
                  </span>
                  {tier.cadence && (
                    <span className="text-fg-muted">{tier.cadence}</span>
                  )}
                </div>
                <p className="text-sm text-fg-muted">{tier.tagline}</p>
              </div>

              <ul className="flex flex-col gap-3">
                {tier.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-sm text-fg"
                  >
                    <Check size={16} className="shrink-0 text-accent" />
                    {feat}
                  </li>
                ))}
              </ul>

              <Button
                as="a"
                href="#download"
                variant={tier.popular ? 'primary' : 'secondary'}
                className="mt-auto w-full"
              >
                {tier.cta}
              </Button>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
