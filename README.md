<div align="center">

# Engineering Systems Handbook

<img src="site-assets/brand.png" width="52" height="52" alt="">

**A Research-Backed Technical Reference for Full-Stack Architecture, Distributed Systems, Algorithms, and Production DevOps.**

[Live demo](https://engineering-systems-handbook.vercel.app) · [Portfolio entry](https://amanrahangdale.vercel.app/engineering-handbook/)

[![License: MIT](https://img.shields.io/badge/License-MIT-00d4ff.svg?style=flat-square)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)
[![Maintenance](https://img.shields.io/badge/Maintained-Yes-blue.svg?style=flat-square)](#)
[![Docs](https://img.shields.io/badge/Format-Research%20%26%20Practical-blueviolet.svg?style=flat-square)](#table-of-contents)

*Bridging foundational computer science papers with modern production engineering.*

[System Design](docs/01-system-design-patterns.md) • [Backend & APIs](docs/02-backend-api-engineering.md) • [Frontend Performance](docs/03-frontend-performance-architecture.md) • [DSA Patterns](docs/04-dsa-complexity-reference.md) • [Git & DevOps](docs/05-git-devops-workflows.md) • [Research Library](references/research-papers-and-docs.md)

</div>

> Start with the system-design guide for architecture decisions, or open the templates when you need an ADR or technical design document.

---

## Abstract

Modern software engineering often suffers from a gap between academic computer science fundamentals and day-to-day production code. **Engineering Systems Handbook** is a curated, structured technical reference that synthesizes foundational theory with practical implementation patterns used in real-world systems.

Every section synthesizes canonical research papers, RFC specifications, and battle-tested industry patterns into concise, actionable documentation and reusable templates.

---

## Repository Architecture

```text
engineering-systems-handbook/
├── docs/
│   ├── 01-system-design-patterns.md          # CAP, Caching, Rate Limiting, Sharding
│   ├── 02-backend-api-engineering.md         # REST/gRPC, Auth, Idempotency, DB Indexing
│   ├── 03-frontend-performance-architecture.md # Rendering Modes, CRP, Core Web Vitals
│   ├── 04-dsa-complexity-reference.md        # Big-O & Algorithmic Pattern Recognition
│   └── 05-git-devops-workflows.md            # Conventional Commits, Docker, CI/CD
├── references/
│   └── research-papers-and-docs.md           # Annotated CS Papers, RFCs & Official Docs
├── templates/
│   ├── docker-compose.template.yml           # Production-ready App + Postgres + Redis stack
│   └── github-action-ci.yml                  # Automated Lint, Test & Build CI Pipeline
├── CONTRIBUTING.md                           # Contribution & style guidelines
├── LICENSE                                   # MIT License
└── README.md
```

---

## Table of Contents

| Module | Focus Area | Key Topics Covered |
| :--- | :--- | :--- |
| **[01. System Design](docs/01-system-design-patterns.md)** | Distributed Architecture | CAP/PACELC Theorems, Load Balancing, Caching Strategies, Token Bucket Rate Limiting, Sharding |
| **[02. Backend & APIs](docs/02-backend-api-engineering.md)** | Service Engineering | REST vs GraphQL vs gRPC, Idempotency Keys, JWT/OAuth2 Security, B-Tree vs Hash Indexes |
| **[03. Frontend Architecture](docs/03-frontend-performance-architecture.md)** | Web Performance | CSR/SSR/SSG/ISR Tradeoffs, Critical Rendering Path, Core Web Vitals, Bundle Splitting |
| **[04. DSA & Complexity](docs/04-dsa-complexity-reference.md)** | Algorithms | Time/Space Complexity Matrix, Pattern Recognition Playbook (Sliding Window, DP, Graphs) |
| **[05. Git & DevOps](docs/05-git-devops-workflows.md)** | Delivery & Infra | Conventional Commits, Trunk-Based Development, Multi-Stage Dockerfiles, CI/CD |
| **[06. Research Library](references/research-papers-and-docs.md)** | Primary Sources | Dynamo, Raft, MapReduce, REST Dissertation, HTTP/3 RFC, OWASP Top 10 |

---

## Quick Start

Clone the repository locally to search across notes or reuse the infrastructure templates:

```bash
git clone https://github.com/amanrahangdale0/engineering-systems-handbook.git
cd engineering-systems-handbook
```

To copy a starter CI workflow into your own project:

```bash
mkdir -p /path/to/your-project/.github/workflows
cp templates/github-action-ci.yml /path/to/your-project/.github/workflows/ci.yml
```

---

## Core References & Foundational Reading

This repository is grounded in primary technical literature and official specifications:

1. **Fielding, R. T. (2000).** *Architectural Styles and the Design of Network-based Software Architectures* (REST Dissertation). UC Irvine.
2. **DeCandia, G., et al. (2007).** *Dynamo: Amazon's Highly Available Key-value Store*. ACM SOSP.
3. **Ongaro, D., & Ousterhout, J. (2014).** *In Search of an Understandable Consensus Algorithm (Raft)*. USENIX ATC.
4. **Dean, J., & Ghemawat, S. (2004).** *MapReduce: Simplified Data Processing on Large Clusters*. OSDI.
5. **RFC 9110 (2022).** *HTTP Semantics*. IETF.
6. **OWASP Foundation.** *OWASP Top 10 Web Application Security Risks*.

See the full annotated bibliography in [`references/research-papers-and-docs.md`](references/research-papers-and-docs.md).

---

## Citation

If you reference this handbook in academic notes, technical blogs, or study groups, you may cite it as:

```bibtex
@misc{engineering_systems_handbook_2026,
  author       = {Aman Jaiprakash Rahangdale},
  title        = {Engineering Systems Handbook: A Research-Backed Technical Reference},
  year         = {2026},
  publisher    = {GitHub},
  journal      = {GitHub repository},
  howpublished = {\url{https://github.com/amanrahangdale0/engineering-systems-handbook}}
}
```

---

## Contributing

Contributions, corrections, and new architectural deep-dives are welcome. Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) before opening a Pull Request.

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.
