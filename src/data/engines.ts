import { DistributedEngine } from '@/types/systems';

/**
 * Authoritative registry of the 10 distributed infrastructure micro-engines
 * engineered by Subham Sethy (https://github.com/subhu770).
 */
export const DISTRIBUTED_ENGINES: DistributedEngine[] = [
  {
    id: 'edgerate',
    index: 1,
    name: 'EdgeRate',
    tagline: 'Distributed Token-Bucket & Sliding Window Rate Limiter',
    category: 'Traffic & Edge',
    description:
      'Sub-millisecond distributed API throttling powered by atomic Redis Lua scripts, eliminating check-then-act race conditions across multi-region edge gateways.',
    complexityBadges: ['O(1)', 'Redis Lua Atomic', 'Sub-ms Throttle'],
    primaryComplexity: 'O(1)',
    failureModePrevented: 'Thundering Herd & Race-Condition Burst Bypass',
    mitigationMechanism:
      'Executes token refill and consumption inside a single atomic Redis Lua script, guaranteeing linearizable quota enforcement under 10k+ concurrent connections.',
    widgetType: 'token-bucket',
    accentColor: 'cyan',
    repoSlug: 'EdgeRate',
    dockerCommand:
      'docker run -d --name edgerate -p 8081:8080 -e REDIS_URL=redis://localhost:6379 ghcr.io/subhu770/edgerate:latest',
    techStack: ['Go', 'Redis Lua', 'gRPC', 'Prometheus'],
    architectureHighlights: [
      'Dual-mode Token Bucket + Sliding Window Log with zero-allocation Lua SHA1 evalsha',
      'Local L1 fallback circuit breaker when Redis quorum RTT exceeds 5ms SLA',
      'Per-tenant dynamic burst ceiling with monotonic clock drift compensation',
    ],
    benchmark: {
      throughputOps: 248000,
      throughputLabel: '248,000 ops/s',
      p50Ms: 0.32,
      p95Ms: 0.78,
      p99Ms: 1.15,
      recoveryTime: '12 ms',
      recoveryMs: 12,
      memoryOverhead: '38 MB',
      memoryMb: 38,
      slaTarget: '99.999%',
    },
  },
  {
    id: 'streampulse',
    index: 2,
    name: 'StreamPulse',
    tagline: 'High-Throughput Ring-Buffer Telemetry Pipeline',
    category: 'Streaming & Events',
    description:
      'Zero-copy sliding-window real-time telemetry aggregator built on lock-free pre-allocated ring buffers for predictable tail latency under bursty metric ingestion.',
    complexityBadges: ['O(1) Enqueue', 'Zero-Copy Ring', 'Lock-Free CAS'],
    primaryComplexity: 'O(1)',
    failureModePrevented: 'GC Stop-the-World Pauses & Memory Exhaustion',
    mitigationMechanism:
      'Pre-allocates fixed-size contiguous ring-buffer slots with atomic CAS write cursors and backpressure shedding, eliminating heap churn during traffic spikes.',
    widgetType: 'ring-buffer',
    accentColor: 'emerald',
    repoSlug: 'StreamPulse',
    dockerCommand:
      'docker run -d --name streampulse -p 8082:8080 -e RING_CAPACITY=65536 ghcr.io/subhu770/streampulse:latest',
    techStack: ['Rust / Go', 'Lock-Free Ring', 'SSE', 'Zero-Copy'],
    architectureHighlights: [
      'Cache-line padded atomic head/tail pointers preventing false sharing across cores',
      'Tumbling & sliding window quantile sketches computed inline without locks',
      'Deterministic memory footprint capped at startup configuration',
    ],
    benchmark: {
      throughputOps: 312000,
      throughputLabel: '312,000 ops/s',
      p50Ms: 0.18,
      p95Ms: 0.44,
      p99Ms: 0.89,
      recoveryTime: '8 ms',
      recoveryMs: 8,
      memoryOverhead: '64 MB',
      memoryMb: 64,
      slaTarget: '99.999%',
    },
  },
  {
    id: 'cachemesh',
    index: 3,
    name: 'CacheMesh',
    tagline: 'Consistent Hashing Ring with VNodes & O(1) Sentinel DLL LRU/LFU',
    category: 'Storage & Caching',
    description:
      'Distributed shard partitioner combining MurmurHash3 virtual nodes with a custom Sentinel Doubly-Linked List for exact O(1) LRU/LFU eviction and minimal key migration.',
    complexityBadges: ['O(1) Eviction', 'O(log V) Lookup', 'Murmur2/3 + VNodes'],
    primaryComplexity: 'O(1) / O(log V)',
    failureModePrevented: 'Cache Stampede & Cascading Rebalance Misses',
    mitigationMechanism:
      '150+ virtual nodes per physical shard bound key redistribution to O(K/N) during node joins/leaves, while singleflight coalescing blocks duplicate origin fetches.',
    widgetType: 'hash-ring',
    accentColor: 'violet',
    repoSlug: 'CacheMesh',
    dockerCommand:
      'docker run -d --name cachemesh -p 8083:8080 -e VNODES=160 -e EVICTION=LRU ghcr.io/subhu770/cachemesh:latest',
    techStack: ['TypeScript / Go', 'MurmurHash3', 'Sentinel DLL', 'RESP'],
    architectureHighlights: [
      'Sentinel head/tail Doubly-Linked List + HashMap for branchless O(1) promote & evict',
      'Consistent hashing ring with configurable replication factor and bounded-load balancing',
      'Gossip-based dead-node detection with automatic VNode handoff',
    ],
    benchmark: {
      throughputOps: 215000,
      throughputLabel: '215,000 ops/s',
      p50Ms: 0.24,
      p95Ms: 0.61,
      p99Ms: 1.05,
      recoveryTime: '45 ms',
      recoveryMs: 45,
      memoryOverhead: '92 MB',
      memoryMb: 92,
      slaTarget: '99.999%',
    },
  },
  {
    id: 'chronotask',
    index: 4,
    name: 'ChronoTask',
    tagline: 'Distributed Fault-Tolerant Task Scheduler',
    category: 'Consensus & Coordination',
    description:
      'High-precision cron and delayed job orchestrator backed by an in-memory Binary Min-Heap priority queue, Redis Redlock sliding leases, and automated failover quorum.',
    complexityBadges: ['O(log N) Heap', 'Redlock Leases', 'Quorum Failover'],
    primaryComplexity: 'O(log N)',
    failureModePrevented: 'Double-Execution & Zombie Worker Split-Brain',
    mitigationMechanism:
      'Fencing tokens paired with Redlock sliding TTL leases ensure a partitioned worker cannot commit side effects after losing quorum ownership.',
    widgetType: 'min-heap',
    accentColor: 'amber',
    repoSlug: 'ChronoTask',
    dockerCommand:
      'docker run -d --name chronotask -p 8084:8080 -e REDLOCK_QUORUM=3 ghcr.io/subhu770/chronotask:latest',
    techStack: ['Go', 'Binary Min-Heap', 'Redis Redlock', 'gRPC'],
    architectureHighlights: [
      'O(log N) Binary Min-Heap wake-up timer avoiding wasteful 100ms DB polling loops',
      'Sliding heartbeat lease renewal with monotonic fencing token validation',
      'Dead-letter queue (DLQ) with exponential backoff + jitter retry policy',
    ],
    benchmark: {
      throughputOps: 88000,
      throughputLabel: '88,000 ops/s',
      p50Ms: 0.85,
      p95Ms: 1.92,
      p99Ms: 3.10,
      recoveryTime: '180 ms',
      recoveryMs: 180,
      memoryOverhead: '54 MB',
      memoryMb: 54,
      slaTarget: '99.999%',
    },
  },
  {
    id: 'zeroauth',
    index: 5,
    name: 'ZeroAuth',
    tagline: 'Multi-Tenant OAuth2/OIDC Identity Provider',
    category: 'Security & Identity',
    description:
      'Zero-trust identity fabric supporting PKCE S256, automated asymmetric RS256 key rotation, live JWKS discovery, and refresh token family replay defense.',
    complexityBadges: ['PKCE S256', 'RS256 JWKS', 'O(1) Replay Kill'],
    primaryComplexity: 'O(1)',
    failureModePrevented: 'Refresh Token Replay & Cross-Tenant Privilege Escalation',
    mitigationMechanism:
      'Tracks rotating refresh token lineage per family ID; any reuse of a previously rotated token immediately invalidates the entire token family tree.',
    widgetType: 'jwks-rotation',
    accentColor: 'rose',
    repoSlug: 'ZeroAuth',
    dockerCommand:
      'docker run -d --name zeroauth -p 8085:8080 -e JWKS_ROTATE_HOURS=24 ghcr.io/subhu770/zeroauth:latest',
    techStack: ['Node.js / TS', 'OIDC / OAuth2', 'RS256 JWKS', 'Redis'],
    architectureHighlights: [
      'Zero-downtime dual-key JWKS rotation window with `kid` header verification',
      'Strict PKCE S256 code_challenge enforcement for public & SPA clients',
      'Tenant-isolated signing policies and sub-millisecond revocation bloom/set checks',
    ],
    benchmark: {
      throughputOps: 64000,
      throughputLabel: '64,000 ops/s',
      p50Ms: 1.12,
      p95Ms: 2.45,
      p99Ms: 3.80,
      recoveryTime: '25 ms',
      recoveryMs: 25,
      memoryOverhead: '72 MB',
      memoryMb: 72,
      slaTarget: '99.999%',
    },
  },
  {
    id: 's3chunker',
    index: 6,
    name: 'S3Chunker',
    tagline: 'Resilient Resumable Multipart Uploader',
    category: 'Storage & Caching',
    description:
      'Content-Addressable Storage (CAS) ingestion engine performing chunk-level SHA-256 deduplication, resumable byte-range checkpoints, and MinIO S3 multipart orchestration.',
    complexityBadges: ['SHA-256 CAS', 'O(1) Dedup Lookup', 'S3 Multipart'],
    primaryComplexity: 'O(1) Dedup',
    failureModePrevented: 'Partial Upload Corruption & Redundant Blob Storage Bloat',
    mitigationMechanism:
      'Hashes each 5MB chunk client/edge-side with SHA-256 before S3 PutPart; identical chunks short-circuit via CAS index, and failed uploads resume from the last verified ETag.',
    widgetType: 'cas-chunks',
    accentColor: 'sky',
    repoSlug: 'S3Chunker',
    dockerCommand:
      'docker run -d --name s3chunker -p 8086:8080 -e MINIO_ENDPOINT=http://minio:9000 ghcr.io/subhu770/s3chunker:latest',
    techStack: ['Go', 'SHA-256 CAS', 'MinIO S3', 'Streaming'],
    architectureHighlights: [
      'Streaming SHA-256 Merkle verification per part without buffering full payload in RAM',
      'Idempotent upload session manifest enabling instant pause/resume across network drops',
      'Automatic orphaned multipart upload garbage collector',
    ],
    benchmark: {
      throughputOps: 42000,
      throughputLabel: '42,000 ops/s',
      p50Ms: 1.85,
      p95Ms: 4.10,
      p99Ms: 6.40,
      recoveryTime: '95 ms',
      recoveryMs: 95,
      memoryOverhead: '48 MB',
      memoryMb: 48,
      slaTarget: '99.999%',
    },
  },
  {
    id: 'eventmesh',
    index: 7,
    name: 'EventMesh',
    tagline: 'Distributed Log-Structured Event Broker',
    category: 'Streaming & Events',
    description:
      'Kafka-inspired append-only segmented commit log with Murmur2 partition sharding, zero-copy `sendfile` reads, and durable consumer group offset coordination.',
    complexityBadges: ['O(1) Append Log', 'Partition Shards', 'Zero-Copy Read'],
    primaryComplexity: 'O(1) Append',
    failureModePrevented: 'Consumer Offset Drift & Random Disk I/O Bottlenecks',
    mitigationMechanism:
      'Sequential append-only `.log` + sparse `.index` segments maximize OS page-cache hits, while epoch-fenced consumer group rebalancing prevents duplicate partition ownership.',
    widgetType: 'log-segments',
    accentColor: 'emerald',
    repoSlug: 'EventMesh',
    dockerCommand:
      'docker run -d --name eventmesh -p 8087:8080 -e PARTITIONS=16 -e SEGMENT_MB=256 ghcr.io/subhu770/eventmesh:latest',
    techStack: ['Go', 'Append-Only Log', 'Sparse Index', 'TCP/gRPC'],
    architectureHighlights: [
      'Sequential disk writes with configurable fsync batching and CRC32 frame checksums',
      'Sparse offset-to-byte-position index enabling O(log M) binary search on replay',
      'Cooperative sticky consumer group rebalancing minimizing stop-the-world pauses',
    ],
    benchmark: {
      throughputOps: 185000,
      throughputLabel: '185,000 ops/s',
      p50Ms: 0.45,
      p95Ms: 1.18,
      p99Ms: 2.05,
      recoveryTime: '140 ms',
      recoveryMs: 140,
      memoryOverhead: '110 MB',
      memoryMb: 110,
      slaTarget: '99.999%',
    },
  },
  {
    id: 'consensusmesh',
    index: 8,
    name: 'ConsensusMesh',
    alias: 'RaftCore',
    tagline: 'Distributed Consensus Engine (Raft)',
    category: 'Consensus & Coordination',
    description:
      'Linearizable replicated state machine implementing Raft leader election, randomized election timeouts, AppendEntries log replication, and pre-vote split-vote defense.',
    complexityBadges: ['Raft Quorum', 'O(N) Broadcast', 'Split-Vote Defense'],
    primaryComplexity: 'O(N) Quorum',
    failureModePrevented: 'Split-Brain Leadership & Stale-Read Inconsistency',
    mitigationMechanism:
      'Enforces strict term monotonicity, Pre-Vote phase before term increment, and majority quorum commit rules so at most one leader can be elected per term.',
    widgetType: 'raft-quorum',
    accentColor: 'amber',
    repoSlug: 'ConsensusMesh',
    dockerCommand:
      'docker run -d --name consensusmesh -p 8088:8080 -e CLUSTER_NODES=5 ghcr.io/subhu770/consensusmesh:latest',
    techStack: ['Go / Rust', 'Raft Protocol', 'WAL', 'gRPC'],
    architectureHighlights: [
      'Pre-Vote extension prevents partitioned nodes from disrupting healthy leaders with term bumps',
      'Pipelined AppendEntries RPCs with log compaction snapshots',
      'ReadIndex optimization serving linearizable reads without writing to the WAL',
    ],
    benchmark: {
      throughputOps: 52000,
      throughputLabel: '52,000 ops/s',
      p50Ms: 1.45,
      p95Ms: 3.20,
      p99Ms: 5.10,
      recoveryTime: '220 ms',
      recoveryMs: 220,
      memoryOverhead: '68 MB',
      memoryMb: 68,
      slaTarget: '99.999%',
    },
  },
  {
    id: 'loadweaver',
    index: 9,
    name: 'LoadWeaver',
    tagline: 'L4/L7 Distributed Load Balancer & Health Prober',
    category: 'Traffic & Edge',
    description:
      'Adaptive reverse proxy and L4/L7 traffic router featuring consistent hashing, power-of-two-choices least-connections, and per-upstream active circuit breakers.',
    complexityBadges: ['O(1) P2C Route', 'Circuit Breaker', 'Active Probes'],
    primaryComplexity: 'O(1) / O(log N)',
    failureModePrevented: 'Cascade Failures & Grey-Failure Upstream Blackholing',
    mitigationMechanism:
      'Passive outlier detection + active HTTP/TCP health probes trip the half-open circuit breaker within milliseconds, isolating degraded upstreams before thread pools saturate.',
    widgetType: 'circuit-breaker',
    accentColor: 'cyan',
    repoSlug: 'LoadWeaver',
    dockerCommand:
      'docker run -d --name loadweaver -p 8089:8080 -e STRATEGY=least_conn ghcr.io/subhu770/loadweaver:latest',
    techStack: ['Go', 'L4/L7 Proxy', 'Circuit Breaker', 'Epoll'],
    architectureHighlights: [
      'Power-of-Two-Choices (P2C) least-connections routing with O(1) selection overhead',
      'Closed -> Open -> Half-Open state machine with configurable error-rate thresholds',
      'Zero-downtime hot-reload of upstream pools and TLS certificates',
    ],
    benchmark: {
      throughputOps: 146000,
      throughputLabel: '146,000 ops/s',
      p50Ms: 0.39,
      p95Ms: 0.94,
      p99Ms: 1.62,
      recoveryTime: '15 ms',
      recoveryMs: 15,
      memoryOverhead: '44 MB',
      memoryMb: 44,
      slaTarget: '99.999%',
    },
  },
  {
    id: 'sagaflow',
    index: 10,
    name: 'SagaFlow',
    tagline: 'Distributed Transaction Coordinator (Saga & 2PC)',
    category: 'Consensus & Coordination',
    description:
      'Deterministic workflow coordinator supporting both Saga orchestration with automated compensating rollbacks and Two-Phase Commit (2PC) with durable coordinator WAL.',
    complexityBadges: ['Saga DAG', '2PC / Compensate', 'Idempotent WAL'],
    primaryComplexity: 'O(S) Steps',
    failureModePrevented: 'Partial Distributed State & Orphaned Microservice Mutations',
    mitigationMechanism:
      'Persists every forward step and compensation intent to an idempotent write-ahead log before dispatch, guaranteeing eventual consistency even across coordinator crashes.',
    widgetType: 'saga-pipeline',
    accentColor: 'violet',
    repoSlug: 'SagaFlow',
    dockerCommand:
      'docker run -d --name sagaflow -p 8090:8080 -e MODE=SAGA_ORCHESTRATION ghcr.io/subhu770/sagaflow:latest',
    techStack: ['TypeScript / Go', 'Saga / 2PC', 'WAL', 'Idempotency'],
    architectureHighlights: [
      'Hybrid orchestrator: Saga forward/compensate DAGs + strict 2PC prepare/commit mode',
      'Idempotency key deduplication across retried compensating transactions',
      'Crash-recovery replay engine reconstructs in-flight transaction state from WAL',
    ],
    benchmark: {
      throughputOps: 38000,
      throughputLabel: '38,000 ops/s',
      p50Ms: 2.15,
      p95Ms: 4.80,
      p99Ms: 7.45,
      recoveryTime: '160 ms',
      recoveryMs: 160,
      memoryOverhead: '76 MB',
      memoryMb: 76,
      slaTarget: '99.999%',
    },
  },
];

/**
 * Computes aggregate live metrics across all 10 engines.
 */
export const AGGREGATE_CLUSTER_STATS = {
  totalEngines: DISTRIBUTED_ENGINES.length,
  aggregateOpsPerSec: DISTRIBUTED_ENGINES.reduce(
    (sum, engine) => sum + engine.benchmark.throughputOps,
    0
  ),
  slaTarget: '99.999%',
  medianP50Ms: Number(
    (
      DISTRIBUTED_ENGINES.reduce((sum, e) => sum + e.benchmark.p50Ms, 0) /
      DISTRIBUTED_ENGINES.length
    ).toFixed(2)
  ),
  totalMemoryMb: DISTRIBUTED_ENGINES.reduce(
    (sum, e) => sum + e.benchmark.memoryMb,
    0
  ),
};
