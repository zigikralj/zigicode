---
title: Nebula Dashboard
summary: An enterprise cloud analytics platform that handles millions of monthly events, providing low-latency queries and real-time visualization dashboards.
tags: ['Next.js', 'GraphQL', 'AWS']
theme: nebula
order: 1
role: Lead Full-Stack Architect
metrics:
  - '< 45ms p95 Query Latency'
  - '12M+ Monthly Events'
  - '99.98% Uptime SLA'
---

## Overview

Nebula Dashboard was engineered to unify fragmented cloud telemetry across multi-region AWS deployments into a single, responsive command center for engineering and operations teams.

## The Challenge

Legacy BI dashboards suffered from multi-second query stalls during traffic spikes and forced operators to jump across multiple monitoring tools to correlate latency regressions with deployment events.

## Architecture

- **Frontend & Edge Layer**: Built with Next.js App Router, streaming server components, and virtualized canvas charts so dense time-series datasets render at 60 FPS without main-thread jank.
- **Typed GraphQL Federation**: Unified billing, trace, and infrastructure metrics behind a schema-checked GraphQL API with persisted queries and cursor pagination.
- **AWS Ingestion Pipeline**: Buffered high-throughput event streams through Kinesis into partitioned columnar storage with hot Redis rollups for sub-50ms live dashboards.

## Results

Engineering teams cut incident triage time in half while handling 12M+ monthly telemetry events with predictable infrastructure costs.
