'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, GitCompare, Shield, Database, Hash } from 'lucide-react';
import { ALGORITHM_COMPARISONS } from '@/data/comparisons';
import { ComparisonTabId } from '@/types/systems';

const TAB_ICONS: Record<ComparisonTabId, React.ReactNode> = {
  hashing: <Hash className="h-4 w-4" />,
  consensus: <Shield className="h-4 w-4" />,
  storage: <Database className="h-4 w-4" />,
};

/**
 * Interactive multi-tab algorithmic comparison console contrasting
 * Hash Algorithms, Concurrency & Coordination, and Storage Engines.
 */
export function AlgorithmComparator() {
  const [activeTab, setActiveTab] = useState<ComparisonTabId>('hashing');
  const currentCategory =
    ALGORITHM_COMPARISONS.find((c) => c.id === activeTab) ?? ALGORITHM_COMPARISONS[0];

  return (
    <section
      id="comparator"
      className="border-t border-slate-800/80 bg-slate-950/60 py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-violet-400">
              <GitCompare className="h-4 w-4" />
              <span>Algorithmic Trade-off Matrix</span>
            </div>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Architecture &amp; Primitive Comparator
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Side-by-side complexity, consistency, and failure-domain trade-offs across the
              DistributedHub stack.
            </p>
          </div>

          {/* Multi-Tab Switcher */}
          <div className="flex flex-wrap gap-2 rounded-xl border border-slate-800 bg-slate-900/70 p-1.5">
            {ALGORITHM_COMPARISONS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 font-mono text-xs font-medium transition ${
                    isActive
                      ? 'border border-violet-400/50 bg-violet-500/20 text-violet-200 shadow-[0_0_16px_rgba(167,139,250,0.18)]'
                      : 'border border-transparent text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                  }`}
                >
                  {TAB_ICONS[tab.id]}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Subtitle */}
        <div className="mt-6 flex items-center gap-2 rounded-t-xl border border-b-0 border-slate-800 bg-slate-900/80 px-4 py-3 font-mono text-xs text-slate-300">
          <Cpu className="h-4 w-4 text-violet-400" />
          <span>{currentCategory.subtitle}</span>
        </div>

        {/* Comparison Table */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="overflow-x-auto rounded-b-xl border border-slate-800 bg-slate-900/50 backdrop-blur-md"
          >
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/70 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-4 py-3">Primitive / Algorithm</th>
                  <th className="px-4 py-3">Time Complexity</th>
                  <th className="px-4 py-3">Space / State</th>
                  <th className="px-4 py-3">Consistency &amp; Fault Model</th>
                  <th className="px-4 py-3">Trade-Off &amp; Engineering Note</th>
                  <th className="px-4 py-3">Engines</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-xs">
                {currentCategory.rows.map((row) => (
                  <tr
                    key={row.algorithm}
                    className="transition hover:bg-slate-800/35"
                  >
                    <td className="px-4 py-3.5 align-top">
                      <div className="font-mono font-semibold text-white">
                        {row.algorithm}
                      </div>
                      <div className="mt-1 text-[11px] text-slate-400">
                        {row.primaryUseCase}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono text-cyan-300">
                      {row.timeComplexity}
                    </td>
                    <td className="px-4 py-3.5 align-top font-mono text-slate-300">
                      {row.spaceOverhead}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <div className="font-medium text-emerald-300">
                        {row.consistencyModel}
                      </div>
                      <div className="mt-1 text-[11px] text-slate-400">
                        {row.faultTolerance}
                      </div>
                    </td>
                    <td className="max-w-xs px-4 py-3.5 align-top leading-relaxed text-slate-300">
                      {row.tradeoffNote}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <div className="flex flex-wrap gap-1">
                        {row.usedInEngines.map((eng) => (
                          <span
                            key={eng}
                            className="rounded border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-200"
                          >
                            {eng}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
