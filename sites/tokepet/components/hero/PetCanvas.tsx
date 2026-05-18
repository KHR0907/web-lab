'use client';

import { motion } from 'framer-motion';

export function PetCanvas() {
  return (
    <div className="relative mx-auto w-full max-w-md aspect-square">
      <div className="absolute inset-0 rounded-3xl border border-border-bright bg-bg-elev shadow-glow">
        <div className="absolute inset-3 rounded-2xl border border-border bg-[#070708] overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, transparent 0 2px, rgba(255,255,255,0.05) 2px 3px)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 65%, rgba(163,230,53,0.18), transparent 60%)',
            }}
          />
          <motion.svg
            viewBox="0 0 200 200"
            className="absolute inset-0 m-auto h-2/3 w-2/3"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <defs>
              <radialGradient id="petGrad" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#D4FF6B" />
                <stop offset="100%" stopColor="#A3E635" />
              </radialGradient>
            </defs>
            <ellipse cx="100" cy="125" rx="55" ry="50" fill="url(#petGrad)" />
            <circle cx="82" cy="115" r="6" fill="#0A0A0B" />
            <circle cx="118" cy="115" r="6" fill="#0A0A0B" />
            <circle cx="84" cy="113" r="2" fill="#fff" />
            <circle cx="120" cy="113" r="2" fill="#fff" />
            <path
              d="M 88 140 Q 100 150 112 140"
              stroke="#0A0A0B"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </motion.svg>
          <div className="absolute bottom-3 left-3 font-mono text-[10px] text-accent">
            ● LIVE
          </div>
          <div className="absolute bottom-3 right-3 font-mono text-[10px] text-fg-dim">
            LV.07
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute -right-2 top-6 rounded-full border border-border-bright bg-bg-elev px-3 py-1.5 font-mono text-xs shadow-glow-sm sm:-right-6"
      >
        <span className="text-accent">+1,284</span>
        <span className="text-fg-dim"> tokens</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute -left-2 bottom-10 rounded-full border border-border bg-bg-elev px-3 py-1.5 font-mono text-xs sm:-left-6"
      >
        <span className="text-fg-dim">XP </span>
        <span className="text-fg">62%</span>
      </motion.div>
    </div>
  );
}
