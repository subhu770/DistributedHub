'use client';

import React, { useEffect, useState } from 'react';
import { WidgetType } from '@/types/systems';

interface EngineWidgetProps {
  type: WidgetType;
}

/**
 * Renders a live simulated telemetry mini-widget tailored to each engine's
 * underlying data structure or distributed protocol.
 */
export function EngineWidget({ type }: EngineWidgetProps) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((prev) => (prev + 1) % 1000);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  switch (type) {
    case 'token-bucket': {
      const tokens = 72 + ((tick * 13) % 26);
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>LUA TOKEN BUCKET</span>
            <span className="text-cyan-300">{tokens}/100 tok</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${tokens}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>evalsha: OK</span>
            <span className="text-emerald-400">0.32ms p50</span>
          </div>
        </div>
      );
    }

    case 'ring-buffer': {
      const head = (tick * 3) % 12;
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>ZERO-COPY RING SLOTS</span>
            <span className="text-emerald-300">CAS ptr:{head}</span>
          </div>
          <div className="grid grid-cols-12 gap-1">
            {Array.from({ length: 12 }).map((_, i) => {
              const active = i === head || i === (head + 1) % 12 || i === (head + 2) % 12;
              return (
                <div
                  key={i}
                  className={`h-3 rounded-sm transition-colors duration-300 ${
                    active ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]' : 'bg-slate-800'
                  }`}
                />
              );
            })}
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>allocs: 0 B/op</span>
            <span className="text-emerald-400">312k/s</span>
          </div>
        </div>
      );
    }

    case 'hash-ring': {
      const activeShard = tick % 4;
      const shards = ['N1:V160', 'N2:V160', 'N3:V160', 'N4:V160'];
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>MURMUR3 VNODE RING</span>
            <span className="text-violet-300">LRU O(1)</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {shards.map((s, idx) => (
              <div
                key={s}
                className={`rounded border px-1.5 py-1 text-center text-[10px] transition ${
                  idx === activeShard
                    ? 'border-violet-400/70 bg-violet-500/20 text-violet-200'
                    : 'border-slate-800 bg-slate-900 text-slate-400'
                }`}
              >
                {s}
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>hit_ratio: 99.4%</span>
            <span className="text-violet-300">churn: 0.02%</span>
          </div>
        </div>
      );
    }

    case 'min-heap': {
      const leaseTtl = 15 - (tick % 10);
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>MIN-HEAP + REDLOCK</span>
            <span className="text-amber-300">TTL {leaseTtl}s</span>
          </div>
          <div className="flex items-center justify-between gap-1 text-[10px]">
            <span className="rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 text-amber-200">
              root: +12ms
            </span>
            <span className="text-slate-600">→</span>
            <span className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-slate-300">
              L: +45ms
            </span>
            <span className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-slate-300">
              R: +80ms
            </span>
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>quorum: 3/3</span>
            <span className="text-amber-300">fence: #{9840 + tick}</span>
          </div>
        </div>
      );
    }

    case 'jwks-rotation': {
      const kid = `rs256-k${14 + (tick % 3)}`;
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>JWKS & PKCE S256</span>
            <span className="text-rose-300">kid: {kid}</span>
          </div>
          <div className="flex items-center justify-between rounded border border-rose-500/25 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-200">
            <span>Replay Family Guard</span>
            <span className="text-emerald-400">ACTIVE</span>
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>rotation: dual-key</span>
            <span className="text-rose-300">0 leaks</span>
          </div>
        </div>
      );
    }

    case 'cas-chunks': {
      const dedupPct = 62 + (tick % 7);
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>SHA-256 CAS PARTS</span>
            <span className="text-sky-300">{dedupPct}% dedup</span>
          </div>
          <div className="flex gap-1">
            {['C1', 'C2', 'C3*', 'C4', 'C5*'].map((chunk) => (
              <div
                key={chunk}
                className={`flex-1 rounded py-0.5 text-center text-[10px] ${
                  chunk.includes('*')
                    ? 'border border-sky-400/50 bg-sky-500/20 text-sky-200'
                    : 'border border-slate-700 bg-slate-900 text-slate-400'
                }`}
              >
                {chunk}
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>*CAS hit skipped</span>
            <span className="text-sky-300">MinIO S3 OK</span>
          </div>
        </div>
      );
    }

    case 'log-segments': {
      const offset = 481920 + tick * 64;
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>APPEND LOG SEGMENTS</span>
            <span className="text-emerald-300">off:{offset}</span>
          </div>
          <div className="flex items-center gap-1">
            {['0001.log', '0002.log', '0003.log'].map((seg, idx) => (
              <div
                key={seg}
                className={`flex-1 rounded border px-1 py-0.5 text-center text-[10px] ${
                  idx === 2
                    ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200'
                    : 'border-slate-800 bg-slate-900 text-slate-400'
                }`}
              >
                {seg}
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>sendfile: zero-copy</span>
            <span className="text-emerald-400">ISR 3/3</span>
          </div>
        </div>
      );
    }

    case 'raft-quorum': {
      const term = 412 + Math.floor(tick / 5);
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>RAFT QUORUM (5 NODES)</span>
            <span className="text-amber-300">term:{term}</span>
          </div>
          <div className="flex items-center justify-between gap-1">
            {['L', 'F1', 'F2', 'F3', 'F4'].map((node, i) => (
              <div
                key={node}
                className={`flex-1 rounded border py-0.5 text-center text-[10px] font-semibold ${
                  i === 0
                    ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                    : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                }`}
              >
                {node}
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>pre-vote: safe</span>
            <span className="text-emerald-400">0 split-votes</span>
          </div>
        </div>
      );
    }

    case 'circuit-breaker': {
      const conn = 18 + (tick % 9);
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>CIRCUIT BREAKER + P2C</span>
            <span className="text-emerald-400">CLOSED</span>
          </div>
          <div className="grid grid-cols-3 gap-1 text-[10px]">
            <div className="rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 text-center text-cyan-200">
              up-1: {conn}c
            </div>
            <div className="rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 text-center text-cyan-200">
              up-2: {conn - 2}c
            </div>
            <div className="rounded border border-rose-500/30 bg-rose-500/10 px-1.5 py-0.5 text-center text-rose-300">
              up-3: TRIP
            </div>
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>probe: 50ms</span>
            <span className="text-cyan-300">146k req/s</span>
          </div>
        </div>
      );
    }

    case 'saga-pipeline': {
      const activeStep = tick % 3;
      const steps = ['Reserve', 'Debit', 'Commit'];
      return (
        <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-2.5 font-mono text-[11px]">
          <div className="mb-1.5 flex items-center justify-between text-slate-400">
            <span>SAGA DAG / 2PC WAL</span>
            <span className="text-violet-300">IDEMPOTENT</span>
          </div>
          <div className="flex items-center gap-1">
            {steps.map((step, i) => (
              <div
                key={step}
                className={`flex-1 rounded border py-0.5 text-center text-[10px] ${
                  i <= activeStep
                    ? 'border-violet-400/60 bg-violet-500/20 text-violet-200'
                    : 'border-slate-800 bg-slate-900 text-slate-500'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>rollback: auto</span>
            <span className="text-violet-300">WAL synced</span>
          </div>
        </div>
      );
    }
  }
}
