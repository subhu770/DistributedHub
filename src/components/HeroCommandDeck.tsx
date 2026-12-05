'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Cpu,
  ShieldCheck,
  Zap,
  Server,
  TerminalSquare,
  ArrowDownRight,
} from 'lucide-react';
import { AGGREGATE_CLUSTER_STATS } from '@/data/engines';

const TELEMETRY_EVENTS = [
  '[EdgeRate] Lua evalsha throttle pass · p99=1.12ms · 248k ops/s',
  '[StreamPulse] Ring-buffer CAS cursor wrap · 0 allocations · 312k ops/s',
  '[CacheMesh] Murmur3 VNode ring rebalance · 0.02% key churn · O(1) LRU',
  '[ChronoTask] Redlock quorum lease renewed · fencing_token=98421',
  '[ZeroAuth] RS256 JWKS key rotation verified · PKCE S256 active',
  '[S3Chunker] SHA-256 CAS deduplication hit · 64.2% bandwidth saved',
  '[EventMesh] Partition-07 append-only segment fsync · zero-copy sendfile',
  '[ConsensusMesh] RaftCore term=412 heartbeat quorum 5/5 · 0 split-votes',
  '[LoadWeaver] P2C least-conn route · upstream-03 circuit CLOSED',
  '[SagaFlow] Compensating DAG checkpoint committed · WAL idempotent',
];

/**
 * Hero Command Deck displaying aggregate cluster metrics, algorithmic complexity
 * guarantees, and a live simulated telemetry stream across the 10 engines.
 */
export function HeroCommandDeck() {
  const [liveOps, setLiveOps] = useState(AGGREGATE_CLUSTER_STATS.aggregateOpsPerSec);
  const [eventIdx, setEventIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Subtle realistic +/- 1.2% jitter around audited 1.39M ops/sec aggregate
      const jitter = Math.floor((Math.random() - 0.45) * 18000);
      setLiveOps(AGGREGATE_CLUSTER_STATS.aggregateOpsPerSec + jitter);
      setEventIdx((prev) => (prev + 1) % TELEMETRY_EVENTS.length);
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-slate-800/80 bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.12),_transparent_60%)] py-10 sm:py-14">
      {/* Subtle terminal grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:36px_36px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          {/* Left: Mission Statement & Algorithm Badges */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl space-y-4"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
              <TerminalSquare className="h-3.5 w-3.5" />
              <span>DISTRIBUTED SYSTEMS MISSION CONTROL · v2.4</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Unified Infrastructure{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400 bg-clip-text text-transparent">
                Command Console
              </span>
            </h1>

            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Production-grade portfolio hub orchestrating{' '}
              <span className="font-semibold text-white">10 fault-tolerant micro-engines</span>{' '}
              engineered by <span className="font-semibold text-cyan-300">Subham Sethy</span> —
              from atomic Redis Lua rate limiters and Raft consensus quorums to zero-copy
              ring buffers and SHA-256 content-addressable storage.
            </p>

            {/* Algorithmic Complexity & Guarantee Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                'Zero-Copy Ring & Sendfile',
                'O(1) Sentinel DLL & CAS',
                'O(log N) Min-Heap & VNodes',
                'Raft Quorum & Redlock',
                'PKCE S256 & RS256 JWKS',
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300 shadow-inner"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Live Telemetry Feed Box */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="w-full rounded-xl border border-slate-700/70 bg-slate-950/90 p-4 shadow-[0_0_30px_rgba(6,182,212,0.08)] backdrop-blur-md lg:max-w-md"
          >
            <div className="mb-2 flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                <Activity className="h-3.5 w-3.5 animate-pulse text-emerald-400" />
                Live Cluster Telemetry
              </span>
              <span className="font-mono text-[10px] text-slate-500">SIMULATED STREAM</span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px]">
              {[0, 1, 2].map((offset) => {
                const idx = (eventIdx + offset) % TELEMETRY_EVENTS.length;
                const isLatest = offset === 2;
                return (
                  <div
                    key={`${idx}-${offset}`}
                    className={`truncate rounded px-2 py-1 ${
                      isLatest
                        ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                        : 'text-slate-400'
                    }`}
                  >
                    <span className="mr-1.5 text-slate-600">&gt;</span>
                    {TELEMETRY_EVENTS[idx]}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Aggregate KPI Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-cyan-500/25 bg-slate-900/60 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono text-xs uppercase tracking-wider">Total Engines</span>
              <Server className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-white sm:text-3xl">
                {AGGREGATE_CLUSTER_STATS.totalEngines}
              </span>
              <span className="font-mono text-xs text-emerald-400">10/10 ACTIVE</span>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/25 bg-slate-900/60 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono text-xs uppercase tracking-wider">
                Verified Benchmark Ops
              </span>
              <Zap className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-white sm:text-3xl">
                1,000,000+
              </span>
              <span className="hidden font-mono text-[11px] text-emerald-400 sm:inline">
                ({liveOps.toLocaleString('en-US')} ops/s)
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-violet-500/25 bg-slate-900/60 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono text-xs uppercase tracking-wider">SLA Target</span>
              <ShieldCheck className="h-4 w-4 text-violet-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-bold text-white sm:text-3xl">
                {AGGREGATE_CLUSTER_STATS.slaTarget}
              </span>
              <span className="font-mono text-xs text-violet-300">QUORUM SAFE</span>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-slate-900/60 p-4 backdrop-blur-md">
            <div className="flex items-center justify-between text-slate-400">
              <span className="font-mono text-xs uppercase tracking-wider">
                Avg Cluster p50
              </span>
              <Cpu className="h-4 w-4 text-amber-400" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-bold text-white sm:text-3xl">
                {AGGREGATE_CLUSTER_STATS.medianP50Ms} ms
              </span>
              <a
                href="#benchmarks"
                className="inline-flex items-center gap-0.5 font-mono text-[11px] text-amber-300 hover:underline"
              >
                Audit <ArrowDownRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
