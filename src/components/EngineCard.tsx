'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  ExternalLink,
  Copy,
  Check,
  Terminal,
  ArrowUpRight,
} from 'lucide-react';
import { DistributedEngine } from '@/types/systems';
import { EngineWidget } from './EngineWidget';

interface EngineCardProps {
  engine: DistributedEngine;
  onInspect: (engine: DistributedEngine) => void;
}

const ACCENT_STYLES: Record<
  DistributedEngine['accentColor'],
  { border: string; badge: string; glow: string; title: string }
> = {
  cyan: {
    border: 'hover:border-cyan-400/50 border-cyan-500/20',
    badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    glow: 'hover:shadow-[0_0_28px_rgba(34,211,238,0.12)]',
    title: 'text-cyan-300',
  },
  emerald: {
    border: 'hover:border-emerald-400/50 border-emerald-500/20',
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    glow: 'hover:shadow-[0_0_28px_rgba(52,211,153,0.12)]',
    title: 'text-emerald-300',
  },
  violet: {
    border: 'hover:border-violet-400/50 border-violet-500/20',
    badge: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
    glow: 'hover:shadow-[0_0_28px_rgba(167,139,250,0.12)]',
    title: 'text-violet-300',
  },
  amber: {
    border: 'hover:border-amber-400/50 border-amber-500/20',
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    glow: 'hover:shadow-[0_0_28px_rgba(251,191,36,0.12)]',
    title: 'text-amber-300',
  },
  rose: {
    border: 'hover:border-rose-400/50 border-rose-500/20',
    badge: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
    glow: 'hover:shadow-[0_0_28px_rgba(251,113,133,0.12)]',
    title: 'text-rose-300',
  },
  sky: {
    border: 'hover:border-sky-400/50 border-sky-500/20',
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    glow: 'hover:shadow-[0_0_28px_rgba(56,189,248,0.12)]',
    title: 'text-sky-300',
  },
};

/**
 * Interactive architecture card for an individual DistributedHub micro-engine.
 * Displays algorithmic complexity badges, prevented failure mode, live simulated
 * telemetry widget, 1-click Docker run copy, GitHub link, and deep-dive trigger.
 */
export function EngineCard({ engine, onInspect }: EngineCardProps) {
  const [copiedDocker, setCopiedDocker] = useState(false);
  const accent = ACCENT_STYLES[engine.accentColor];
  const githubUrl = `https://github.com/subhu770/${engine.repoSlug}`;

  const handleCopyDocker = async () => {
    try {
      await navigator.clipboard.writeText(engine.dockerCommand);
      setCopiedDocker(true);
      setTimeout(() => setCopiedDocker(false), 2000);
    } catch {
      // Fallback ignored in restricted environments
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className={`group flex flex-col justify-between rounded-2xl border bg-slate-900/65 p-5 backdrop-blur-md transition-all duration-300 ${accent.border} ${accent.glow}`}
    >
      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-slate-500">
                #{String(engine.index).padStart(2, '0')}
              </span>
              <span className="rounded border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                {engine.category}
              </span>
            </div>
            <h3 className="mt-1.5 flex items-baseline gap-2 text-xl font-bold tracking-tight text-white">
              <span>{engine.name}</span>
              {engine.alias && (
                <span className={`font-mono text-xs font-medium ${accent.title}`}>
                  ({engine.alias})
                </span>
              )}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-slate-300">{engine.tagline}</p>
          </div>

          <button
            type="button"
            onClick={() => onInspect(engine)}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-800/80 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-300"
          >
            Inspect
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Complexity Badges */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {engine.complexityBadges.map((badge) => (
            <span
              key={badge}
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${accent.badge}`}
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="mt-3 text-xs leading-relaxed text-slate-400">{engine.description}</p>

        {/* Failure Mode Prevented */}
        <div className="mt-3 rounded-lg border border-rose-500/20 bg-rose-950/20 p-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
            <span>Failure Mode Prevented</span>
          </div>
          <p className="mt-1 text-xs font-medium text-slate-200">
            {engine.failureModePrevented}
          </p>
        </div>

        {/* Live Simulated Mini-Widget */}
        <div className="mt-3">
          <EngineWidget type={engine.widgetType} />
        </div>
      </div>

      {/* Footer: Audited KPIs + Actions */}
      <div className="mt-4 space-y-2.5 border-t border-slate-800/80 pt-3">
        <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
          <span>
            Throughput:{' '}
            <strong className="text-slate-100">{engine.benchmark.throughputLabel}</strong>
          </span>
          <span>
            p99: <strong className="text-slate-100">{engine.benchmark.p99Ms} ms</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyDocker}
            title={engine.dockerCommand}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-950/90 px-3 py-2 font-mono text-[11px] font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-300"
          >
            {copiedDocker ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Docker Cmd Copied</span>
              </>
            ) : (
              <>
                <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                <span>Copy Docker Run</span>
                <Copy className="h-3 w-3 text-slate-500" />
              </>
            )}
          </button>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/70 px-3 py-2 font-mono text-[11px] font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 hover:text-white"
          >
            <span>Repo</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
