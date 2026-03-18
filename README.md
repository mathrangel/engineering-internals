# engineering-internals

> A structured reference covering the core disciplines of modern software engineering — from distributed systems and cloud architecture to security, databases, and SRE practices.

---

## What this is

This repository is a working knowledge base built to go deep into the fundamentals that underpin production-grade engineering. It combines concept notes, annotated implementations, architecture decision records (ADRs), and curated references — organized by discipline.

The goal is not breadth for breadth's sake, but a rigorous treatment of the topics that matter most in system design, cloud infrastructure, and engineering practice at scale.

---

## Disciplines

| # | Area | Focus |
|---|------|--------|
| 1 | **System Design** | Scalability patterns, trade-offs, capacity estimation, design interviews |
| 2 | **AWS / Cloud** | SAA-C03 coverage, core services, architecture best practices |
| 3 | **Distributed Systems** | Consensus, replication, CAP/PACELC, clocks, fault tolerance |
| 4 | **Security** | Auth models, threat modeling, encryption, secure design principles |
| 5 | **Software Engineering Practices** | Design patterns, refactoring, code quality, testing strategies |
| 6 | **Databases** | Storage engines, indexing, transactions, SQL vs NoSQL trade-offs |
| 7 | **Networking & Infrastructure** | TCP/IP, DNS, load balancing, CDN, proxies |
| 8 | **Algorithms & Data Structures** | Core structures, complexity analysis, problem patterns |
| 9 | **SRE & Observability** | SLOs/SLIs/SLAs, incident response, logging, tracing, dashboards |

---

## Repository structure

```
engineering-internals/
├── system-design/
│   ├── concepts/          # Core patterns and trade-offs
│   ├── case-studies/      # Real system breakdowns (URL shortener, Twitter, etc.)
│   └── adr/               # Architecture Decision Records
│
├── aws/
│   ├── services/          # Per-service deep dives
│   ├── architectures/     # Reference architectures and patterns
│   └── saa-c03/           # SAA-C03 exam-focused notes
│
├── distributed-systems/
│   ├── concepts/          # CAP, consensus, replication, clocks
│   └── implementations/   # Working code for distributed primitives
│
├── security/
│   ├── concepts/          # Auth, encryption, threat modeling
│   └── labs/              # Hands-on security exercises
│
├── se-practices/
│   ├── design-patterns/
│   ├── testing/
│   └── code-quality/
│
├── databases/
│   ├── internals/         # Storage engines, indexing, WAL
│   ├── sql/
│   └── nosql/
│
├── networking/
│   ├── protocols/
│   └── infrastructure/
│
├── algorithms/
│   ├── data-structures/
│   └── problem-patterns/
│
└── sre/
    ├── reliability/       # SLOs, error budgets, incident management
    └── observability/     # Logging, metrics, tracing
```

Each directory follows a consistent structure:
- `concepts/` — written notes, mental models, and trade-off analysis
- `implementations/` or `labs/` — working code or exercises
- `adr/` — architecture decisions with context and rationale (where applicable)

---

## Achievements

| Status | Milestone |
|--------|-----------|
| ⬜ | Complete System Design fundamentals module |
| ⬜ | AWS SAA-C03 certification |
| ⬜ | Implement distributed primitives (leader election, distributed lock) |
| ⬜ | Complete Databases internals module |
| ⬜ | Complete Networking & Infrastructure module |
| ⬜ | Complete Security concepts module |
| ⬜ | Complete SRE & Observability module |
| ⬜ | Complete Algorithms & Data Structures core patterns |
| ⬜ | Complete SE Practices — design patterns and testing |

---

## How notes are written

Each concept note follows this structure:

```
## [Concept name]

**What it is** — one-sentence definition
**Why it matters** — practical relevance
**How it works** — mechanics, internals
**Trade-offs** — when to use / when not to
**References** — primary sources, papers, or docs
```

ADRs follow the [MADR](https://adr.github.io/madr/) format.

---

## References

Primary sources used across this repo:

- *Designing Data-Intensive Applications* — Martin Kleppmann
- *Systems Design Interview* — Alex Xu
- *The SRE Book* — Google
- AWS Documentation & Well-Architected Framework
- MIT 6.824 Distributed Systems lecture notes
- *Computer Networks: A Top-Down Approach* — Kurose & Ross
