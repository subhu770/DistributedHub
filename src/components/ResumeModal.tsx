'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Terminal } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { DISTRIBUTED_ENGINES } from '@/data/engines';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Quick-view engineering resume & systems portfolio modal for recruiters.
 */
export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const handleDownloadResumeMd = () => {
    const content = [
      '# Subham Sethy — Distributed Systems Engineer | AIML | B.Tech',
      '',
      '- **GitHub**: https://github.com/subhu770',
      '- **Email**: subhamsethy770@gmail.com',
      '',
      '## Core Focus',
      'Designing fault-tolerant distributed infrastructure, consensus engines, zero-copy telemetry pipelines, and high-throughput storage primitives.',
      '',
      '## Flagship Infrastructure Engines (10)',
      ...DISTRIBUTED_ENGINES.map(
        (e) =>
          `- **${e.name}** (${e.primaryComplexity}): ${e.tagline} — *${e.benchmark.throughputLabel}, p99 ${e.benchmark.p99Ms}ms*`
      ),
      '',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Subham_Sethy_Distributed_Systems_Profile.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="fixed left-1/2 top-1/2 z-50 w-[92%] max-w-2xl -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-violet-500/40 bg-slate-950 p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-violet-400/40 bg-violet-500/15 text-violet-300">
                  <Terminal className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Subham Sethy</h3>
                  <p className="font-mono text-xs text-slate-400">
                    Distributed Systems Engineer · AIML · B.Tech
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume modal"
                className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs leading-relaxed text-slate-300">
              <p>
                Architect of <strong className="text-white">DistributedHub</strong>, a suite of
                10 production-grade distributed infrastructure micro-engines engineered for
                sub-millisecond tail latency, linearizable consensus, and 99.999% fault
                tolerance.
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {DISTRIBUTED_ENGINES.map((e) => (
                  <div
                    key={e.id}
                    className="rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2 font-mono"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">{e.name}</span>
                      <span className="text-[10px] text-cyan-300">{e.primaryComplexity}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[10px] text-slate-400">
                      {e.benchmark.throughputLabel} · p99 {e.benchmark.p99Ms}ms
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-800 pt-4">
              <a
                href="https://github.com/subhu770"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/50"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                github.com/subhu770
              </a>
              <button
                type="button"
                onClick={handleDownloadResumeMd}
                className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/20 px-4 py-2 font-mono text-xs font-semibold text-violet-200 hover:bg-violet-500/30"
              >
                <Download className="h-3.5 w-3.5" />
                Download Profile (.MD)
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
