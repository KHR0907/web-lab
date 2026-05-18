'use client';

import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

const TOOLS = ['Claude Code', 'Gemini CLI', 'Codex', 'Cursor', 'Aider'];

export function LogoStrip() {
  return (
    <section className="border-y border-border bg-bg-elev/30 py-14">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="flex flex-col items-center gap-8"
        >
          <motion.span
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-widest text-fg-dim"
          >
            [ WORKS WITH ]
          </motion.span>

          <motion.ul
            variants={staggerContainer}
            className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
          >
            {TOOLS.map((name) => (
              <motion.li
                key={name}
                variants={fadeUp}
                className="font-mono text-lg font-medium text-fg-dim transition-colors hover:text-accent"
              >
                {name}
              </motion.li>
            ))}
          </motion.ul>

          <motion.p variants={fadeUp} className="text-sm text-fg-muted">
            소중한 토큰, 헛되이 보내지 마세요. <span className="text-accent">곧 출시.</span>
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
