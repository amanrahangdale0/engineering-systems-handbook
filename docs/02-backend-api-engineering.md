# 02. Backend & API Engineering Reference

## 1. Protocol Selection Matrix

| Dimension | REST (HTTP/JSON) | GraphQL | gRPC (HTTP/2 + Protobuf) |
| :--- | :--- | :--- | :--- |
| **Payload Format** | JSON (Text) | JSON (Text) | Protocol Buffers (Binary) |
| **Contract** | OpenAPI / Swagger | Strongly-typed Schema (SDL) | `.proto` Interface Definition |
| **Caching** | Native HTTP caching (`ETag`, `Cache-Control`) | Requires client/normalized cache | Custom application-level |
| **Ideal Use Case** | Public APIs, CRUD services | Complex client-driven UIs, BFFs | Internal microservice-to-microservice RPC |

---

## 2. Idempotency in Distributed APIs

Network retries are inevitable. Mutations (especially payments or order creation) must be **idempotent**:

- Require clients to send an `Idempotency-Key: <UUIDv4>` header.
- Store `(idempotency_key, request_hash, response_payload, status)` in Redis or PostgreSQL with a unique constraint.
- If the same key arrives while processing, return `409 Conflict` or lock until completion.
- If the key already succeeded, return the cached response without re-executing business logic.

---

## 3. Authentication & Security Best Practices

### JWT & Session Hygiene
- Keep **Access Tokens** short-lived (5–15 minutes) and store them in memory.
- Store **Refresh Tokens** in `HttpOnly`, `Secure`, `SameSite=Strict` cookies with **Refresh Token Rotation** (invalidate the token family on reuse detection).
- Hash passwords with **Argon2id** (preferred) or **bcrypt** (cost factor >= 12). Never use SHA-256 directly for passwords.

### Essential HTTP Security Headers
```http
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Content-Security-Policy: default-src 'self'; object-src 'none'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
```

---

## 4. Database Indexing Fundamentals

- **B-Tree Index (Default):** Supports `=`, `<`, `<=`, `>`, `>=`, `BETWEEN`, and prefix `LIKE 'abc%'`.
- **Composite Index Rule (Leftmost Prefix):** An index on `(tenant_id, created_at)` accelerates queries filtering by `tenant_id` alone OR `(tenant_id, created_at)`, but NOT `created_at` alone.
- **GIN Index (PostgreSQL):** Essential for `JSONB`, arrays, and full-text search (`tsvector`).
- **Covering Index (`INCLUDE`):** Allows Index-Only Scans without fetching heap pages.

---

## 5. Standardized Error Response (RFC 9457 Problem Details)

```json
{
  "type": "https://api.example.com/errors/rate-limit-exceeded",
  "title": "Rate Limit Exceeded",
  "status": 429,
  "detail": "You have exceeded the limit of 100 requests per minute.",
  "instance": "/v1/orders",
  "retry_after_seconds": 42
}
```
