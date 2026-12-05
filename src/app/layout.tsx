import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'DistributedHub | Distributed Systems Mission Control — Subham Sethy',
  description:
    'Live Distributed Systems Mission Control Dashboard showcasing 10 core infrastructure micro-engines engineered by Subham Sethy (EdgeRate, StreamPulse, CacheMesh, ChronoTask, ZeroAuth, S3Chunker, EventMesh, ConsensusMesh, LoadWeaver, SagaFlow).',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-slate-950 font-sans text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200"
      >
        {children}
      </body>
    </html>
  );
}
