# DistributedHub — Distributed Systems Mission Control

> Unified portfolio showcase and live command console orchestrating **10 fault-tolerant distributed infrastructure micro-engines** engineered from first principles by **[Subham Sethy](https://github.com/subhu770)** — prioritizing `O(1)` / `O(log N)` data structures, zero-copy memory pipelines, consensus quorums, and deterministic failover.

**[Launch Live Mission Control Dashboard (DistributedHub)](https://distributed-hub.vercel.app)**

---

## Systems Topology Overview

```mermaid
flowchart LR
  Client["Client Traffic & Telemetry"] --> LW["LoadWeaver (L4/L7 + Circuit Breaker)"]
  Client --> ER["EdgeRate (O(1) Redis Lua Limiter)"]
  Client --> ZA["ZeroAuth (OIDC / PKCE S256 / JWKS)"]

  LW --> CM["CacheMesh (Murmur3 VNodes + O(1) LRU)"]
  LW --> S3["S3Chunker (SHA-256 CAS + MinIO)"]
  ER --> SP["StreamPulse (Zero-Copy Ring Buffer)"]
  SP --> EM["EventMesh (Append-Only Commit Log)"]

  EM --> SF["SagaFlow (Saga DAG / 2PC WAL)"]
  SF --> CT["ChronoTask (O(log N) Min-Heap + Redlock)"]
  CT --> RAFT["ConsensusMesh / RaftCore (Quorum WAL)"]
```

---

## Distributed Systems & Infrastructure Engineering Suite

| # | Engine | Core Architecture & Complexity | Failure Mode Mitigated | Repository |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **EdgeRate** | Distributed Token-Bucket & Sliding Window (`O(1)` Redis Lua) | Thundering herd & race-condition burst bypass | [Code](https://github.com/subhu770/EdgeRate) |
| **02** | **StreamPulse** | Zero-Copy Pre-Allocated Ring Buffer & Sliding Window (`O(1)`) | GC stop-the-world pauses & heap exhaustion | [Code](https://github.com/subhu770/StreamPulse) |
| **03** | **CacheMesh** | Consistent Hashing Ring (Murmur3 VNodes) + Sentinel DLL (`O(1)`) | Cache stampede & cascading rebalance misses | [Code](https://github.com/subhu770/CacheMesh) |
| **04** | **ChronoTask** | Binary Min-Heap Priority Queue (`O(log N)`) + Redlock Leases | Double-execution & zombie worker split-brain | [Code](https://github.com/subhu770/ChronoTask) |
| **05** | **ZeroAuth** | Multi-Tenant OAuth2/OIDC, PKCE S256 & Automated RS256 JWKS | Refresh token replay & cross-tenant privilege escalation | [Code](https://github.com/subhu770/ZeroAuth) |
| **06** | **S3Chunker** | S3 Multipart Streaming & SHA-256 Content-Addressable Storage | Partial upload corruption & redundant blob storage bloat | [Code](https://github.com/subhu770/S3Chunker) |
| **07** | **EventMesh** | Append-Only Segmented Commit Log (`O(1)` Index) & Consumer Groups | Consumer offset drift & random disk I/O bottlenecks | [Code](https://github.com/subhu770/EventMesh) |
| **08** | **ConsensusMesh** | Raft Leader Election, Heartbeats & Replicated State Machine | Split-brain leadership & stale-read inconsistency | [Code](https://github.com/subhu770/ConsensusMesh) |
| **09** | **LoadWeaver** | L4/L7 Reverse Proxy, Power-of-Two-Choices & Circuit Breakers | Cascade failure & grey-failure upstream blackholing | [Code](https://github.com/subhu770/LoadWeaver) |
| **10** | **SagaFlow** | Deterministic Saga Orchestrator, 2PC & Compensating Rollbacks | Partial distributed state & orphaned mutations | [Code](https://github.com/subhu770/SagaFlow) |

---

## Console Capabilities

- **Hero Command Deck**: Live aggregate cluster telemetry (`10` active engines, `1,000,000+` verified benchmark ops/s, `99.999%` SLA targets, and algorithmic complexity guarantees).
- **Interactive Topology Matrix**: Category filtering, keyword search, tailored live simulated telemetry widgets per engine, 1-click copyable `docker run` commands, and a slide-over **Deep Dive Inspector**.
- **Algorithm Comparator**: Multi-tab trade-off matrices covering **Hash Algorithms** (`MurmurHash3`, `SHA-256`, `CRC32`, `Consistent Hashing Rings`), **Concurrency & Coordination** (`Redlock`, `Raft Quorum`, `2PC / Saga`), and **Storage Engines** (`Append-Only Log`, `B-Tree`, `Lock-Free Ring Buffer`).
- **Audited Benchmark Console**: Sortable performance leaderboard (`ops/s`, `p50`/`p95`/`p99` latencies, recovery time, memory overhead) with 1-click **JSON** and **Markdown** audit exports.

---

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/subhu770/DistributedHub.git
cd DistributedHub

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Verification

```bash
npm run build
npm run lint
```

---

## Author

**Subham Sethy** — Distributed Systems Engineer · AIML · B.Tech  
GitHub: [github.com/subhu770](https://github.com/subhu770)
