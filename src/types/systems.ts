/**
 * Core domain types for DistributedHub Mission Control Dashboard.
 * Models the 10 distributed infrastructure micro-engines, audited benchmarks,
 * algorithmic comparisons, and live telemetry simulation states.
 */

export type EngineCategory =
  | 'Traffic & Edge'
  | 'Storage & Caching'
  | 'Consensus & Coordination'
  | 'Security & Identity'
  | 'Streaming & Events';

export type WidgetType =
  | 'token-bucket'
  | 'ring-buffer'
  | 'hash-ring'
  | 'min-heap'
  | 'jwks-rotation'
  | 'cas-chunks'
  | 'log-segments'
  | 'raft-quorum'
  | 'circuit-breaker'
  | 'saga-pipeline';

export interface EngineBenchmark {
  /** Sustained throughput in operations per second */
  throughputOps: number;
  /** Formatted throughput label (e.g. "245,000 ops/s") */
  throughputLabel: string;
  /** 50th percentile latency in milliseconds */
  p50Ms: number;
  /** 95th percentile latency in milliseconds */
  p95Ms: number;
  /** 99th percentile latency in milliseconds */
  p99Ms: number;
  /** Automated failover or recovery time */
  recoveryTime: string;
  /** Numeric recovery time in ms for sorting */
  recoveryMs: number;
  /** Resident memory overhead per node */
  memoryOverhead: string;
  /** Numeric memory in MB for sorting */
  memoryMb: number;
  /** Target SLA availability */
  slaTarget: string;
}

export interface DistributedEngine {
  id: string;
  index: number;
  name: string;
  alias?: string;
  tagline: string;
  category: EngineCategory;
  description: string;
  /** Algorithmic complexity and protocol badges (e.g., "O(1)", "Redis Lua", "Raft") */
  complexityBadges: string[];
  /** Primary algorithmic complexity notation */
  primaryComplexity: string;
  /** Key failure mode prevented by this engine's architecture */
  failureModePrevented: string;
  /** Concise explanation of how the failure mode is mitigated */
  mitigationMechanism: string;
  /** Simulated live widget type rendered inside the engine card */
  widgetType: WidgetType;
  /** Primary accent color token for cyberpunk/terminal visual coding */
  accentColor: 'cyan' | 'emerald' | 'amber' | 'violet' | 'rose' | 'sky';
  /** GitHub repository slug under https://github.com/subhu770/ */
  repoSlug: string;
  /** One-click copyable Docker run command */
  dockerCommand: string;
  /** Core tech stack tags */
  techStack: string[];
  /** Architectural highlights for the deep-dive inspector */
  architectureHighlights: string[];
  /** Audited benchmark metrics */
  benchmark: EngineBenchmark;
}

export type ComparisonTabId = 'hashing' | 'consensus' | 'storage';

export interface ComparisonRow {
  algorithm: string;
  timeComplexity: string;
  spaceOverhead: string;
  consistencyModel: string;
  faultTolerance: string;
  primaryUseCase: string;
  tradeoffNote: string;
  usedInEngines: string[];
}

export interface ComparisonCategory {
  id: ComparisonTabId;
  label: string;
  subtitle: string;
  rows: ComparisonRow[];
}
