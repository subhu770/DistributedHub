'use client';

import React, { useMemo, useState } from 'react';
import {
  Gauge,
  Download,
  ArrowUpDown,
  FileJson,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { AGGREGATE_CLUSTER_STATS, DISTRIBUTED_ENGINES } from '@/data/engines';
import { DistributedEngine } from '@/types/systems';

type SortKey = 'throughputOps' | 'p50Ms' | 'p99Ms' | 'recoveryMs' | 'memoryMb';

/**
 * Triggers a client-side file download for JSON or Markdown audit reports.
 */
function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Consolidated Audited Benchmark Console leaderboard across all 10 engines
 * with sortable telemetry columns and JSON/Markdown audit export.
 */
export function BenchmarkConsole() {
  const [sortKey, setSortKey] = useState<SortKey>('throughputOps');
  const [sortAsc, setSortAsc] = useState(false);

  const maxThroughput = useMemo(
    () => Math.max(...DISTRIBUTED_ENGINES.map((e) => e.benchmark.throughputOps)),
    []
  );

  const sortedEngines = useMemo(() => {
    return [...DISTRIBUTED_ENGINES].sort((a, b) => {
      const valA = a.benchmark[sortKey];
      const valB = b.benchmark[sortKey];
      return sortAsc ? valA - valB : valB - valA;
    });
  }, [sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      // Lower is better for latencies, recovery, and memory
      setSortAsc(key !== 'throughputOps');
    }
  };

  const handleDownloadJson = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      author: 'Subham Sethy (https://github.com/subhu770)',
      system: 'DistributedHub Mission Control',
      aggregate: {
        totalEngines: AGGREGATE_CLUSTER_STATS.totalEngines,
        aggregateThroughputOpsPerSec: AGGREGATE_CLUSTER_STATS.aggregateOpsPerSec,
        slaTarget: AGGREGATE_CLUSTER_STATS.slaTarget,
        meanP50LatencyMs: AGGREGATE_CLUSTER_STATS.medianP50Ms,
        totalMemoryFootprintMb: AGGREGATE_CLUSTER_STATS.totalMemoryMb,
      },
      engines: DISTRIBUTED_ENGINES.map((e: DistributedEngine) => ({
        index: e.index,
        name: e.name,
        alias: e.alias ?? null,
        category: e.category,
        primaryComplexity: e.primaryComplexity,
        failureModePrevented: e.failureModePrevented,
        repository: `https://github.com/subhu770/${e.repoSlug}`,
        benchmark: e.benchmark,
      })),
    };
    triggerDownload(
      'distributedhub-benchmark-audit.json',
      JSON.stringify(payload, null, 2),
      'application/json'
    );
  };

  const handleDownloadMarkdown = () => {
    const lines = [
      '# DistributedHub — Consolidated Benchmark Audit',
      '',
      `- **Author**: Subham Sethy (https://github.com/subhu770)`,
      `- **Generated**: ${new Date().toISOString()}`,
      `- **Total Engines**: ${AGGREGATE_CLUSTER_STATS.totalEngines}`,
      `- **Aggregate Throughput**: ${AGGREGATE_CLUSTER_STATS.aggregateOpsPerSec.toLocaleString('en-US')} ops/sec`,
      `- **SLA Target**: ${AGGREGATE_CLUSTER_STATS.slaTarget}`,
      '',
      '| # | Engine | Complexity | Throughput | p50 (ms) | p95 (ms) | p99 (ms) | Recovery | RAM | Failure Mode Prevented |',
      '|---:|---|---|---:|---:|---:|---:|---:|---:|---|',
      ...DISTRIBUTED_ENGINES.map(
        (e) =>
          `| ${e.index} | **${e.name}** | \`${e.primaryComplexity}\` | ${e.benchmark.throughputLabel} | ${e.benchmark.p50Ms} | ${e.benchmark.p95Ms} | ${e.benchmark.p99Ms} | ${e.benchmark.recoveryTime} | ${e.benchmark.memoryOverhead} | ${e.failureModePrevented} |`
      ),
      '',
    ];
    triggerDownload(
      'distributedhub-benchmark-audit.md',
      lines.join('\n'),
      'text/markdown'
    );
  };

  return (
    <section
      id="benchmarks"
      className="border-t border-slate-800/80 py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
              <Gauge className="h-4 w-4" />
              <span>Consolidated Audited Benchmark Console</span>
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Cluster Performance Leaderboard
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Audited throughput, tail-latency percentiles (p50/p95/p99), failover recovery,
              and resident memory overhead across all 10 engines.
            </p>
          </div>

          {/* Audit Export Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 font-mono text-xs font-medium text-emerald-200 transition hover:border-emerald-400 hover:bg-emerald-500/25"
            >
              <FileJson className="h-4 w-4" />
              <span>Download Audit (JSON)</span>
              <Download className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 font-mono text-xs font-medium text-cyan-200 transition hover:border-cyan-400 hover:bg-cyan-500/25"
            >
              <FileText className="h-4 w-4" />
              <span>Download Audit (MD)</span>
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/55 backdrop-blur-md">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/80 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-4 py-3.5">Rank / Engine</th>
                <th className="px-4 py-3.5">Complexity</th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('throughputOps')}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Throughput (ops/s)
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('p50Ms')}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    p50 (ms)
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">p95 (ms)</th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('p99Ms')}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    p99 (ms)
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('recoveryMs')}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Recovery
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => handleSort('memoryMb')}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Memory
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-4 py-3.5 text-right">Repo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 font-mono text-xs">
              {sortedEngines.map((engine, idx) => {
                const barPct = Math.round(
                  (engine.benchmark.throughputOps / maxThroughput) * 100
                );
                return (
                  <tr key={engine.id} className="transition hover:bg-slate-800/35">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-700 bg-slate-950 text-[11px] text-slate-400">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="font-semibold text-white">
                            {engine.name}
                            {engine.alias ? ` (${engine.alias})` : ''}
                          </div>
                          <div className="text-[10px] text-slate-500">{engine.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[11px] text-cyan-300">
                        {engine.primaryComplexity}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="w-44">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-semibold text-emerald-300">
                            {engine.benchmark.throughputLabel}
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400"
                            style={{ width: `${barPct}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-200">{engine.benchmark.p50Ms} ms</td>
                    <td className="px-4 py-3.5 text-slate-300">{engine.benchmark.p95Ms} ms</td>
                    <td className="px-4 py-3.5 text-amber-300">{engine.benchmark.p99Ms} ms</td>
                    <td className="px-4 py-3.5 text-cyan-300">
                      {engine.benchmark.recoveryTime}
                    </td>
                    <td className="px-4 py-3.5 text-slate-300">
                      {engine.benchmark.memoryOverhead}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <a
                        href={`https://github.com/subhu770/${engine.repoSlug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-slate-700 bg-slate-800/80 px-2 py-1 text-[11px] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                      >
                        GitHub
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
