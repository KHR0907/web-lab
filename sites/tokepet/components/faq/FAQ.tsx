'use client';

import * as Accordion from '@radix-ui/react-accordion';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

const ITEMS = [
  {
    q: 'TokePet은 정확히 어떤 토큰을 트래킹하나요?',
    a: 'Claude Code, Gemini CLI, OpenAI Codex CLI 등이 출력하는 사용량 로그를 파싱합니다. 입력/출력 토큰을 분리해 수집하며, 모델별로 카운트합니다.',
  },
  {
    q: '내 API 키나 프롬프트가 어디로 전송되나요?',
    a: '100% 로컬에서 동작합니다. API 키나 프롬프트 내용은 절대 외부로 전송되지 않습니다. Pro의 클라우드 동기화는 옵션이며, 동기화시에도 토큰 수치 메타데이터만 암호화되어 전송됩니다.',
  },
  {
    q: '어떤 AI 도구를 지원하나요?',
    a: 'Claude Code, Gemini CLI, OpenAI Codex CLI, Cursor, Aider를 기본 지원합니다. 추가 도구는 플러그인으로 확장 가능합니다.',
  },
  {
    q: 'macOS와 Windows 모두에서 동작하나요?',
    a: '네. macOS 12 이상, Windows 10 이상에서 동작합니다. Linux는 로드맵에 있습니다.',
  },
  {
    q: '오프라인에서도 펫이 자라나요?',
    a: '네. 토큰 트래킹과 펫 성장은 모두 로컬에서 처리되므로 인터넷 연결 없이도 정상 작동합니다.',
  },
  {
    q: 'Pro로 업그레이드하면 기존 펫은 어떻게 되나요?',
    a: '기존 펫과 경험치는 그대로 유지되며, 즉시 Pro 전용 스킨과 룸 기능을 사용할 수 있습니다.',
  },
  {
    q: '환불 정책은요?',
    a: '구매 후 14일 이내 사유 불문 전액 환불됩니다.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16"
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              [ FAQ ]
            </span>
            <h2 className="text-4xl font-medium tracking-tight md:text-5xl">
              궁금한 게 있나요?
            </h2>
            <p className="text-fg-muted">
              여기 답이 없다면{' '}
              <a
                href="mailto:hi@tokepet.app"
                className="text-accent hover:underline"
              >
                hi@tokepet.app
              </a>
              으로 보내주세요.
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Accordion.Root type="single" collapsible className="flex flex-col gap-2">
              {ITEMS.map((item, i) => (
                <Accordion.Item
                  key={i}
                  value={`item-${i}`}
                  className="overflow-hidden rounded-xl border border-border bg-bg-elev data-[state=open]:border-border-bright"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 p-5 text-left text-base font-medium text-fg focus-ring">
                      {item.q}
                      <ChevronDown
                        size={18}
                        className="shrink-0 text-fg-dim transition-transform duration-200 group-data-[state=open]:rotate-180"
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=open]:animate-[acc-down_0.2s_ease] data-[state=closed]:animate-[acc-up_0.2s_ease]">
                    <p className="px-5 pb-5 text-fg-muted leading-relaxed">
                      {item.a}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
