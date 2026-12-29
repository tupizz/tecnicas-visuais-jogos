# Ch. 11: Bytecode (Virtual Machine)

- **Book:** Game Programming Patterns — Robert Nystrom
- **Part:** IV · Behavioral Patterns
- **Pages:** pp. 164-188
- **Focus:** Executable Data
- **Skill:** `bytecode-behavior-vm` (https://tecnicas-visuais-jogos.vercel.app/skills/bytecode-behavior-vm/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#bytecode

## Core intent

Give behavior the flexibility of data by encoding it as compact instructions executed by a lightweight sandboxed virtual machine.

## How it works in practice

Define a small instruction set (`OP_ADD`, `OP_PLAY_SOUND`, `OP_DAMAGE`) stored in a contiguous byte array.

A stack-based VM reads opcodes sequentially, pops operands, executes safe engine primitives and pushes results.

Because bytecode is dense, linear in memory and sandboxed, it outperforms tree-walking interpreters and lets designers ship rules or spells without recompiling native code.

## Structure & flow

```text
Data:     [OP_LITERAL, 10, OP_GET_HP, OP_ADD, OP_SET_HP]
Stack VM: push(10) ─> push(hp) ─> push(10+hp) ─> apply()
```

## When to use

Games requiring designer-authored or modded composable behaviors (spells, card rules, safe sandboxes) where embedding Lua is too heavy.

## When to avoid & pitfalls

Most Web/JS projects (where the runtime already has a JIT) or cases where simple declarative Type Objects / JSON suffice.

## Design decisions in the chapter

### Stack VM or register VM?

Stack VMs are much simpler to write and emit smaller bytecode; register VMs execute fewer instructions per expression.

### How is bytecode authored?

Never hand-edit bytes: build a small visual node graph or text compiler that validates errors before emitting bytecode.

## Cost & verification

- **Cost / trade-off:** Fast linear cache execution, but high tooling cost for compiler, debugger and error diagnostics.
- **How to verify:** Confirm a simple data table (Type Object) cannot solve the problem before investing in a custom VM.
