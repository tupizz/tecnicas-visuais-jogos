# Ch. 1: Architecture, Performance, and Games

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** I · Introduction
- **Pages:** pp. 17-27
- **Focus:** Foundation
- **Skill:** `game-architecture-tradeoffs` (https://tecnicas-visuais-jogos.vercel.app/skills/game-architecture-tradeoffs/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA (00:00–04:01, 4m 01s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#arquitetura-performance

## Core intent

Balance clean architecture for fast iteration with real runtime speed — without speculative abstractions or blind premature optimization.

## How it works in practice

Nystrom defines coupling simply: if you must understand file B to safely edit file A, then A is coupled to B. Good architecture exists to shrink how much code you must hold in your head before making a change.

Performance and decoupling pull in opposite directions: abstractions add indirection (pointers, virtual dispatch, copies) that hurt CPU caches. Optimizing too early freezes iteration; over-abstracting slows the game down.

Rapid prototyping demands throwaway discipline: prototype code exists to test whether a mechanic is fun, not to become engine bedrock. If you refuse to delete or cleanly rebuild prototype spaghetti, it poisons the rest of development.

The production rule is to keep clean, simple boundaries across the cold 90% of the codebase and focus data-oriented engineering on the hot 10% where a profiler proves frame time is actually spent.

## Structure & flow

```text
Production balance loop:
  1. Keep pure rules and data separate from rendering and I/O
  2. Prototype fast to prove fun — discard or rebuild cleanly before scaling
  3. Measure on target hardware (median, p95, memory peaks, GC)
  4. Optimize the proven hotspot behind a stable interface
```

## When to use

Before introducing a generic framework, shipping prototype code straight into production, or rewriting a module on a hunch about speed.

## When to avoid & pitfalls

Building future-proof frameworks for hypothetical features, or scattering obscure micro-optimizations across cold startup code.

## Design decisions in the chapter

### When should you abstract?

Only when real duplication or frequent change justifies the indirection. Every extra layer carries cognitive, memory and debugging cost.

### When should you trade encapsulation for speed?

Only after profiling exposes a hot path (frame loop, culling, physics, streaming), keeping the ugly fast path behind a clear API.

### Throwaway prototype vs. production code?

Label experiments clearly as disposable; once the mechanic proves fun, establish clean module boundaries before stacking five more systems on top.

## Cost & verification

- **Cost / trade-off:** Zero runtime overhead by itself; governs the complexity budget and iteration speed of the whole codebase.
- **How to verify:** Measure how long it takes to add a new level or material variant alongside CPU/GPU times in your main loop.
