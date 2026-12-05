'use client';

import React, { useMemo, useState } from 'react';
import { Layers, Search } from 'lucide-react';
import { DistributedEngine, EngineCategory } from '@/types/systems';
import { EngineCard } from './EngineCard';

interface TopologyMatrixProps {
  engines: DistributedEngine[];
  onInspectEngine: (engine: DistributedEngine) => void;
}

const CATEGORIES: Array<'All' | EngineCategory> = [
  'All',
  'Traffic & Edge',
  'Storage & Caching',
  'Consensus & Coordination',
  'Security & Identity',
  'Streaming & Events',
];

/**
 * Interactive Master Systems Topology Matrix displaying all 10 distributed
 * infrastructure engines with category filtering and keyword search.
 */
export function TopologyMatrix({ engines, onInspectEngine }: TopologyMatrixProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | EngineCategory>('All');
  const [query, setQuery] = useState('');

  const filteredEngines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return engines.filter((engine) => {
      const matchesCategory =
        selectedCategory === 'All' || engine.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        engine.name.toLowerCase().includes(q) ||
        (engine.alias && engine.alias.toLowerCase().includes(q)) ||
        engine.tagline.toLowerCase().includes(q) ||
        engine.failureModePrevented.toLowerCase().includes(q) ||
        engine.complexityBadges.some((b) => b.toLowerCase().includes(q)) ||
        engine.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [engines, selectedCategory, query]);

  return (
    <section id="topology" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-400">
            <Layers className="h-4 w-4" />
            <span>Master Systems Topology</span>
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            10 Core Infrastructure Micro-Engines
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Inspect algorithmic guarantees, failure-mode mitigations, live simulated telemetry,
            and containerized deployment commands.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by engine, Raft, O(1), CAS..."
            aria-label="Filter engines"
            className="w-full rounded-lg border border-slate-700/80 bg-slate-900/80 py-2 pl-9 pr-3 font-mono text-xs text-slate-200 placeholder-slate-500 outline-none transition focus:border-cyan-400/60"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                isActive
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {category}
              {category === 'All' ? ` (${engines.length})` : ''}
            </button>
          );
        })}
      </div>

      {/* Engine Grid */}
      {filteredEngines.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-10 text-center font-mono text-sm text-slate-400">
          No engines matched &quot;{query}&quot;. Try clearing the filter.
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredEngines.map((engine) => (
            <EngineCard
              key={engine.id}
              engine={engine}
              onInspect={onInspectEngine}
            />
          ))}
        </div>
      )}
    </section>
  );
}
