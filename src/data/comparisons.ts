import { ComparisonCategory } from '@/types/systems';

/**
 * Multi-tab algorithmic comparison matrices used by AlgorithmComparator.tsx.
 * Contrasts hashing, distributed coordination, and storage engine primitives
 * across the 10 DistributedHub engines.
 */
export const ALGORITHM_COMPARISONS: ComparisonCategory[] = [
  {
    id: 'hashing',
    label: 'Hash Algorithms',
    subtitle: 'MurmurHash3 vs SHA-256 vs CRC32 vs Consistent Hashing Rings',
    rows: [
      {
        algorithm: 'MurmurHash3 (128-bit / 32-bit)',
        timeComplexity: 'O(L) — ~3-6 GB/s CPU',
        spaceOverhead: 'O(1) — 4 to 16 bytes',
        consistencyModel: 'Deterministic Non-Cryptographic',
        faultTolerance: 'Low collision rate; uniform avalanche distribution',
        primaryUseCase: 'High-speed partition routing & bloom filters',
        tradeoffNote:
          'Vulnerable to HashDoS if untrusted keys are exposed without seed randomization; never use for integrity/auth.',
        usedInEngines: ['CacheMesh', 'EventMesh', 'LoadWeaver'],
      },
      {
        algorithm: 'SHA-256 (Cryptographic CAS)',
        timeComplexity: 'O(L) — Hardware SHA-NI accelerated',
        spaceOverhead: 'O(1) — 32 bytes digest',
        consistencyModel: 'Collision-Resistant Cryptographic',
        faultTolerance: '2^128 preimage/collision resistance',
        primaryUseCase: 'Content-Addressable Storage (CAS) & PKCE S256',
        tradeoffNote:
          '~10x slower than MurmurHash3 on non-accelerated CPUs, but mandatory when cryptographic deduplication or auth security is required.',
        usedInEngines: ['S3Chunker', 'ZeroAuth'],
      },
      {
        algorithm: 'CRC32 (Castagnoli Hardware)',
        timeComplexity: 'O(L) — Single-cycle SSE4.2 CRC32C',
        spaceOverhead: 'O(1) — 4 bytes',
        consistencyModel: 'Error-Detecting Checksum',
        faultTolerance: 'Detects all 1-bit, 2-bit, and burst errors <=32 bits',
        primaryUseCase: 'WAL frame integrity & network packet validation',
        tradeoffNote:
          'Ultra-cheap corruption detection for append-only log segments, not resilient against adversarial tampering.',
        usedInEngines: ['EventMesh', 'ConsensusMesh'],
      },
      {
        algorithm: 'Consistent Hashing Ring (VNodes)',
        timeComplexity: 'O(log V) binary search on ring',
        spaceOverhead: 'O(N × V) — ~160 VNodes/node',
        consistencyModel: 'Monotonic Key-to-Shard Mapping',
        faultTolerance: 'Bounds key migration to O(K / N) on topology churn',
        primaryUseCase: 'Stateful cache sharding & sticky L7 routing',
        tradeoffNote:
          'Requires virtual nodes (VNodes) to prevent uneven hot-shard skew; bounded-load variant caps max shard load.',
        usedInEngines: ['CacheMesh', 'LoadWeaver'],
      },
    ],
  },
  {
    id: 'consensus',
    label: 'Concurrency & Coordination',
    subtitle: 'Redlock Mutex vs Raft Quorum Consensus vs Two-Phase Commit (2PC)',
    rows: [
      {
        algorithm: 'Redis Redlock (Sliding Leases)',
        timeComplexity: 'O(N) — N independent Redis nodes (typically 5)',
        spaceOverhead: 'O(1) per active lock key',
        consistencyModel: 'AP-leaning Lease + Fencing Token',
        faultTolerance: 'Tolerates (N-1)/2 node crashes; requires monotonic clock',
        primaryUseCase: 'Distributed cron/task lease exclusivity',
        tradeoffNote:
          'Susceptible to GC pause / clock-jump lease expiry unless paired with monotonically increasing fencing tokens at the storage sink.',
        usedInEngines: ['ChronoTask', 'EdgeRate'],
      },
      {
        algorithm: 'Raft Quorum Consensus',
        timeComplexity: 'O(N) heartbeat/append broadcast',
        spaceOverhead: 'O(Log) WAL + state snapshots',
        consistencyModel: 'CP — Linearizable State Machine Replication',
        faultTolerance: 'Survives f failures with 2f + 1 nodes; Pre-Vote blocks split-vote storms',
        primaryUseCase: 'Leader election, metadata store, replicated WAL',
        tradeoffNote:
          'Higher write latency (1 RTT quorum fsync) than single-node caches; ReadIndex avoids log writes for linearizable reads.',
        usedInEngines: ['ConsensusMesh (RaftCore)'],
      },
      {
        algorithm: 'Two-Phase Commit (2PC) / Saga',
        timeComplexity: 'O(2P) messages (Prepare + Commit)',
        spaceOverhead: 'O(T) Coordinator WAL per tx',
        consistencyModel: 'Atomic Commit (2PC) vs Eventual Compensating (Saga)',
        faultTolerance: '2PC blocks if coordinator crashes post-Prepare; Saga recovers via compensating DAG',
        primaryUseCase: 'Cross-service distributed transactions & payments',
        tradeoffNote:
          'Saga avoids holding distributed locks across microservices at the cost of temporary dirty-read isolation (mitigated via semantic locks).',
        usedInEngines: ['SagaFlow'],
      },
    ],
  },
  {
    id: 'storage',
    label: 'Storage Engines',
    subtitle: 'Kafka Append-Only Log vs B-Tree Database vs In-Memory Ring Buffer',
    rows: [
      {
        algorithm: 'Kafka-Style Append-Only Segmented Log',
        timeComplexity: 'O(1) sequential append; O(log M) sparse index seek',
        spaceOverhead: 'Configurable retention segments + sparse .index',
        consistencyModel: 'Immutable Ordered Partition Log',
        faultTolerance: 'Durable via OS page-cache + fsync + ISR replication',
        primaryUseCase: 'High-throughput event streaming & replayable audit logs',
        tradeoffNote:
          'Zero random disk seeks yield 10x-50x higher write throughput than B-Trees, but point-key updates/deletes are unsupported.',
        usedInEngines: ['EventMesh', 'SagaFlow'],
      },
      {
        algorithm: 'B-Tree / B+Tree Disk Engine',
        timeComplexity: 'O(log N) read & in-place page write',
        spaceOverhead: 'O(N) + WAL + page fragmentation (~20-30%)',
        consistencyModel: 'ACID Serializable / Snapshot Isolation',
        faultTolerance: 'Redo/Undo WAL crash recovery',
        primaryUseCase: 'Transactional relational lookups & secondary indexes',
        tradeoffNote:
          'Random page-splits cause write amplification under heavy ingestion; ideal for read-heavy OLTP rather than telemetry streams.',
        usedInEngines: ['ZeroAuth (Tenant Policy)', 'S3Chunker (CAS Index)'],
      },
      {
        algorithm: 'Lock-Free In-Memory Ring Buffer',
        timeComplexity: 'O(1) atomic CAS enqueue/dequeue',
        spaceOverhead: 'Fixed O(C) pre-allocated contiguous slab',
        consistencyModel: 'Single/Multi-Producer Sequential Visibility',
        faultTolerance: 'Volatile (sheds oldest or applies backpressure on full)',
        primaryUseCase: 'Sub-millisecond telemetry aggregation & L1 metrics',
        tradeoffNote:
          'Eliminates GC pauses and heap allocations completely, trading off unbounded durability for deterministic sub-ms tail latency.',
        usedInEngines: ['StreamPulse', 'CacheMesh'],
      },
    ],
  },
];
