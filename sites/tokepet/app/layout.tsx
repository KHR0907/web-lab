import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://tokepet.app'),
  title: 'TokePet — AI가 토큰을 쓸 때마다, 펫이 자란다',
  description:
    'Claude Code, Gemini CLI, Codex의 토큰 사용량을 먹이로 변환해 데스크탑 펫을 키우는 macOS·Windows 앱.',
  openGraph: {
    title: 'TokePet — AI가 토큰을 쓸 때마다, 펫이 자란다',
    description:
      'Claude Code, Gemini CLI, Codex의 토큰 사용량을 먹이로 변환해 데스크탑 펫을 키우세요.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ko"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      style={
        {
          ['--font-sans' as string]: 'var(--font-geist-sans)',
          ['--font-mono' as string]: 'var(--font-geist-mono)',
        } as React.CSSProperties
      }
    >
      <body className="min-h-screen bg-bg text-fg antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:text-bg focus:px-3 focus:py-2 focus:rounded"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
