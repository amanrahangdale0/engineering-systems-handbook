# 01. System Design & Distributed Architecture Patterns

## 1. Theoretical Foundations: CAP & PACELC

### CAP Theorem (Brewer, 2000; Gilbert & Lynch, 2002)
In a distributed data store experiencing a **Network Partition (P)**, the system must choose between:
- **Consistency (C):** Every read receives the most recent write or an error (linearizability).
- **Availability (A):** Every request receives a non-error response, without guarantee that it contains the most recent write.

### PACELC Extension (Abadi, 2012)
> If there is a **P**artition, trade off **A**vailability vs **C**onsistency; **E**lse (normal operation), trade off **L**atency vs **C**onsistency.

| System | Partition Behavior | Normal Operation | Typical Use Case |
| :--- | :--- | :--- | :--- |
| **PostgreSQL (Sync)** | CP | EC | Financial ledgers, relational integrity |
| **MongoDB (Default)** | CP | EC | Document stores with primary-secondary replication |
| **Cassandra / DynamoDB** | AP | EL | High-write telemetry, shopping carts, feeds |
| **Redis Cluster** | AP | EL | Low-latency caching, session state |

---

## 2. High-Level Request Flow Architecture

```text
                       +------------------+
                       |   Client / App   |
                       +--------+---------+
                                | HTTPS / HTTP3
                                v
                       +------------------+
                       |   CDN / Edge     |  <-- Static assets & edge caching
                       +--------+---------+
                                |
                                v
                       +------------------+
                       |  Load Balancer   |  <-- L7 (Nginx / Envoy / ALB)
                       |  & Rate Limiter  |
                       +--------+---------+
                                |
                 +--------------+--------------+
                 v                             v
        +----------------+            +----------------+
        |  API Server 1  |            |  API Server 2  |  <-- Stateless Nodes
        +-------+--------+            +--------+-------+
                |                              |
                +--------------+---------------+
                               |
                +--------------+---------------+
                v                              v
       +-----------------+            +------------------+
       |  Redis Cluster  |            | Primary Database |
       | (Cache / Queue) |            |  (Read Replicas) |
       +-----------------+            +------------------+
```

---

## 3. Caching Strategies

| Pattern | Mechanism | Best For | Pitfall |
| :--- | :--- | :--- | :--- |
| **Cache-Aside (Lazy)** | App checks cache -> miss -> reads DB -> populates cache | Read-heavy general workloads | Cache stampede on cold keys |
| **Write-Through** | App writes to cache & DB synchronously | Strong cache-DB consistency | Higher write latency |
| **Write-Back (Behind)** | App writes to cache; async flush to DB | Write-heavy counters/analytics | Data loss risk if cache node crashes |

**Cache Stampede Mitigation:** Use TTL jitter (`base_ttl + random(0, 60s)`), request coalescing (singleflight), or probabilistic early expiration.

---

## 4. Rate Limiting Algorithms

1. **Token Bucket:** Tokens refill at a fixed rate up to bucket capacity. Allows controlled bursts. *(Used by AWS API Gateway & Stripe).*
2. **Leaky Bucket:** Requests enter a FIFO queue and drain at a constant rate. Smooths traffic spikes.
3. **Sliding Window Log / Counter:** Tracks timestamps or weighted sub-windows in Redis (`ZREMRANGEBYSCORE` + `ZADD`). Prevents boundary-burst issues found in Fixed Window counters.

---

## 5. Database Scaling Checklist

1. **Indexing & Query Profiling:** Always run `EXPLAIN ANALYZE` before scaling hardware.
2. **Connection Pooling:** Use PgBouncer or built-in pools to prevent connection exhaustion.
3. **Read Replicas:** Offload analytical and read-heavy queries (handle replication lag carefully).
4. **Vertical Partitioning:** Split wide tables by column access frequency.
5. **Horizontal Sharding:** Partition rows across nodes using Consistent Hashing to minimize key remapping during node additions.
