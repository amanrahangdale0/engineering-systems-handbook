# 05. Git, Docker & Production DevOps Workflows

## 1. Conventional Commits Specification

Structured commit messages enable automated changelogs and semantic versioning:

```text
<type>(<optional-scope>): <short imperative summary>

Examples:
feat(auth): implement refresh token rotation
fix(api): handle null payload in webhook verifier
perf(db): add composite index on orders(user_id, created_at)
docs(readme): add BibTeX citation and RFC references
refactor(cache): extract redis connection pool factory
```

---

## 2. Clean Git Hygiene Commands

```bash
# Rebase feature branch cleanly onto latest main
git fetch origin
git rebase origin/main

# Interactive squash of noisy WIP commits before opening a PR
git rebase -i HEAD~4

# Safe force push after rebasing a personal feature branch
git push --force-with-lease

# Find the exact commit that introduced a regression
git bisect start
git bisect bad HEAD
git bisect good <known-good-commit-hash>
```

---

## 3. Multi-Stage Dockerfile Best Practices

Use multi-stage builds to separate compilation toolchains from the runtime image, drastically reducing image size and attack surface:

```dockerfile
# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Production Runtime
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/package*.json ./
RUN npm ci --omit=dev
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

---

## 4. Production Deployment Checklist

- [ ] **Health Checks:** Expose `/healthz` (liveness) and `/readyz` (readiness verifying DB/Redis connectivity).
- [ ] **Graceful Shutdown:** Trap `SIGTERM` / `SIGINT`, stop accepting new HTTP connections, drain in-flight requests, and close DB pools.
- [ ] **Structured Logging:** Emit JSON logs with `timestamp`, `level`, `request_id`, and `latency_ms`.
- [ ] **Secrets Management:** Never commit `.env` files; inject secrets via environment/vault at runtime.
