'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Copy,
  Check,
  ShieldCheck,
  Cpu,
  Terminal,
  Gauge,
} from 'lucide-react';
import { DistributedEngine } from '@/types/systems';

interface EngineDeepDiveDrawerProps {
  engine: DistributedEngine | null;
  onClose: () => void;
}

/**
 * Slide-over Deep Dive Drawer for inspecting a single micro-engine's
 * architecture, failure mitigation, audited latencies, and deployment CLI.
 */
export function EngineDeepDiveDrawer({ engine, onClose }: EngineDeepDiveDrawerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <AnimatePresence>
      {engine && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col border-l border-cyan-500/30 bg-slate-950 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-800 px-6 py-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-400">
                  <span>ENGINE #{String(engine.index).padStart(2, '0')}</span>
                  <span>·</span>
                  <span>{engine.category}</span>
                </div>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  {engine.name}{' '}
                  {engine.alias && (
                    <span className="font-mono text-sm text-cyan-300">
                      ({engine.alias})
                    </span>
                  )}
                </h3>
                <p className="mt-0.5 text-sm text-slate-400">{engine.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close deep dive drawer"
                className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:border-slate-700 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
              {/* Tech Stack */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  <Cpu className="h-3.5 w-3.5 text-cyan-400" />
                  Core Stack &amp; Complexity
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {engine.complexityBadges.map((b) => (
                    <span
                      key={b}
                      className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-200"
                    >
                      {b}
                    </span>
                  ))}
                  {engine.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Failure Mode & Mitigation */}
              <div className="rounded-xl border border-rose-500/25 bg-rose-950/15 p-4">
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rose-300">
                  <ShieldCheck className="h-4 w-4" />
                  Failure Mode Prevented: {engine.failureModePrevented}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {engine.mitigationMechanism}
                </p>
              </div>

              {/* Architectural Highlights */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Architectural Deep Dive
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {engine.architectureHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg border border-slate-800/80 bg-slate-900/50 p-3 text-xs leading-relaxed text-slate-300"
                    >
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Audited Benchmark Breakdown */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  <Gauge className="h-3.5 w-3.5 text-emerald-400" />
                  Audited Benchmark Telemetry
                </h4>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5 font-mono">
                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
                    <div className="text-[10px] text-slate-500">THROUGHPUT</div>
                    <div className="mt-1 text-sm font-bold text-emerald-300">
                      {engine.benchmark.throughputLabel}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
                    <div className="text-[10px] text-slate-500">p50 / p95 / p99</div>
                    <div className="mt-1 text-xs font-bold text-white">
                      {engine.benchmark.p50Ms} / {engine.benchmark.p95Ms} /{' '}
                      {engine.benchmark.p99Ms} ms
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
                    <div className="text-[10px] text-slate-500">RECOVERY / RAM</div>
                    <div className="mt-1 text-xs font-bold text-cyan-300">
                      {engine.benchmark.recoveryTime} · {engine.benchmark.memoryOverhead}
                    </div>
                  </div>
                </div>
              </div>

              {/* Docker Command */}
              <div>
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  1-Click Container Launch
                </h4>
                <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/90 p-3 font-mono text-xs text-cyan-200">
                  <code className="overflow-x-auto whitespace-nowrap">
                    {engine.dockerCommand}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy(engine.dockerCommand)}
                    className="shrink-0 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] text-slate-200 hover:border-cyan-400"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-slate-800 px-6 py-4">
              <span className="font-mono text-xs text-slate-500">
                SLA Target: {engine.benchmark.slaTarget}
              </span>
              <a
                href={`https://github.com/subhu770/${engine.repoSlug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
              >
                <span>Open on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
