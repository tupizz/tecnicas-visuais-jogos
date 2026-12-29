# Ch. 1: Architecture, Performance, and Games

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** I · Introduction
- **Pages:** pp. 17-27
- **Focus:** Foundation
- **Skill:** `game-architecture-tradeoffs` (https://tecnicas-visuais-jogos.vercel.app/skills/game-architecture-tradeoffs/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#arquitetura-performance

## Core intent

Balance clean architecture for fast iteration with real runtime speed — without speculative abstractions or blind premature optimization.

## How it works in practice

Good software architecture minimizes how much code you must load into your head before making a safe change. Lower coupling between subsystems lowers the risk of distant regressions.

Performance and decoupling pull in opposite directions: abstractions add indirection (pointers, virtual dispatch, copies) that hurt CPU caches. Optimizing too early freezes iteration; over-abstracting slows the game down.

The practical game-dev rule is to keep boundaries simple, iterate quickly, and focus heavy engineering on the 10% of code where a profiler proves 90% of frame time is spent.

## Structure & flow

```text
Production balance loop:
  1. Keep pure rules and data separate from rendering and I/O
  2. Ship the simplest design that preserves the clean boundary
  3. Measure on target hardware (median, p95, memory peaks, GC)
  4. Optimize the proven hotspot behind a stable interface
```

## When to use

Before introducing a generic framework or rewriting a module on a hunch about speed.

## When to avoid & pitfalls

Building future-proof frameworks for hypothetical features, or scattering obscure micro-optimizations across cold startup code.

## Design decisions in the chapter

### When should you abstract?

Only when real duplication or frequent change justifies the indirection. Every extra layer carries cognitive and memory cost.

### When should you trade encapsulation for speed?

Only after profiling exposes a hot path (frame loop, culling, physics, streaming), keeping the ugly fast path behind a clear API.

## Cost & verification

- **Cost / trade-off:** Zero runtime overhead by itself; governs the complexity budget of the whole codebase.
- **How to verify:** Measure how long it takes to add a new level or material variant alongside CPU/GPU times in your main loop.
