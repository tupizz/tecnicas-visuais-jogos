# Ch. 11: Bytecode (Virtual Machine)

- **Book:** Game Programming Patterns (Robert Nystrom)
- **Part:** IV · Behavioral Patterns
- **Pages:** pp. 164-188
- **Focus:** Executable Data
- **Skill:** `bytecode-behavior-vm` (https://tecnicas-visuais-jogos.vercel.app/skills/bytecode-behavior-vm/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/VLsxTAzx-JA?t=1367 (22:47–24:52, 2m 05s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/padroes#bytecode

## Core intent

Give behavior the flexibility of data by encoding it as compact instructions executed by a lightweight, safe, sandboxed virtual machine.

## How it works in practice

Whereas the classic GoF Interpreter builds pointer-heavy AST object trees that thrash CPU caches, Bytecode flattens behavior into a dense linear byte array (`Uint8Array`) streamed sequentially.

A stack-based VM reads opcodes in order, pops operands, invokes safe engine primitives (`OP_ADD`, `OP_PLAY_SOUND`, `OP_DAMAGE`) and pushes results — running inside a strict sandbox with an instruction cap ("gas limit") against infinite loops.

For stack values, Nystrom compares three representations: (1) single uniform type (all `int` or `double` — simplest), (2) a **tagged union** `{ type, union { int, double, str } }` for mixed types, and (3) NaN-boxing in full scripting VMs.

A practical instruction set spans 4 groups: literals/stack ops, arithmetic/comparisons, conditional jumps (`JMP`/`JZ`) and domain primitives — always emitted by a visual node editor or text compiler, never hand-assembled.

## Structure & flow

```text
Data:     [OP_LITERAL, 10, OP_GET_HP, OP_ADD, OP_SET_HP]
Stack VM (gas cap 256): push(10) ─> push(hp) ─> push(10+hp) ─> apply()

Typed stack value (Tagged Union):
  struct Value { ValueType type; union { int i; double d; const char* s; }; }
```

## When to use

Games requiring designer-authored, modded or AI-authored composable behaviors (spells, card rules, safe sandboxes) where embedding Lua is too heavy.

## When to avoid & pitfalls

Most Web/JS projects (where the runtime already has a JIT) or cases where simple declarative Type Objects / JSON suffice.

## Design decisions in the chapter

### Stack VM or register VM?

Stack VMs are much simpler to write and emit smaller bytecode; register VMs (like Lua 5+) execute fewer instructions per expression.

### How are values represented on the stack?

Stick to one numeric type (`double`/`int32`) if your domain allows; add a tagged union when you need mixed strings, booleans and entity handles.

### Which instructions should you expose?

Only high-level game primitives plus basic math and bounded jumps; never expose raw pointers or unrestricted allocation.

### How is bytecode authored?

Build a small visual node graph or text compiler that catches syntax and type errors before emitting bytes.

## Cost & verification

- **Cost / trade-off:** Fast linear cache execution and full sandboxing, but high tooling cost for compiler, debugger and error diagnostics.
- **How to verify:** Confirm a simple Type Object table or Lua cannot solve the problem first; if you ship a VM, fuzz-test 1,000 random programs against crashes and infinite loops.
