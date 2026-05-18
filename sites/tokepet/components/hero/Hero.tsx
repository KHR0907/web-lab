'use client';

import { motion } from 'framer-motion';
import { Download, Play } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PetCanvas } from './PetCanvas';
import { fadeUp, staggerContainer, EASE } from '@/lib/motion';

const HEADLINE_WORDS = ['AI가', '토큰을', '쓸', '때마다,', '펫이', '자란다.'];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="absolute inset-0 dotted-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div
        className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #A3E635 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={staggerContainer}
          className="flex flex-col items-start"
        >
          <motion.div variants={fadeUp}>
            <Badge>[ DESKTOP PET • macOS / WINDOWS ]</Badge>
          </motion.div>

          <h1
            className="mt-6 text-fg font-medium tracking-tight"
            style={{ fontSize: 'clamp(40px, 7vw, 84px)', lineHeight: 1.05 }}
          >
            {HEADLINE_WORDS.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: EASE }}
                className="inline-block mr-[0.25em]"
              >
                {word.includes('자란다') ? (
                  <span className="text-accent">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg text-fg-muted leading-relaxed"
          >
            Claude Code, Gemini CLI, Codex의 토큰 사용량을 먹이로 변환해 데스크탑 펫을
            키우세요. 코딩할수록 귀여워집니다.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <Button as="a" href="#download" size="lg">
              <Download size={18} />
              Download for macOS
            </Button>
            <Button as="a" href="#demo" variant="ghost" size="lg">
              <Play size={16} />
              See it in action
            </Button>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-6 font-mono text-xs text-fg-dim">
            macOS 12+ · Windows 10+ · 무료로 시작
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          <PetCanvas />
        </motion.div>
      </div>
    </section>
  );
}
