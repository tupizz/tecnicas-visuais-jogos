---
name: save-games-phased-updates
description: "Design patch-proof Save Game systems (Checkpoints vs. Save Anywhere with schema versioning & handle remapping) and eliminate subtle one-frame-off attachment/camera lag via Phased Updates, Bucketed Updates, and Object State Caching. Use when implementing save/load or fixing cameras/weapons trailing 1 frame behind moving characters."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "Game Engine Architecture, 2nd Ed. (Jason Gregory)"
  source_chapter: "Ch. 15: World Streaming, Handles, Saves, Phased Updates & Scripting"
  source_pages: "pp. 869-978"
  domain: "streaming"
  part: "IV · Gameplay"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/save-games-phased-updates"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/save-games-phased-updates/SKILL.md"
---

# Versioned Save Games & Phased/Bucketed Updates (0-Frame Lag)

> Source: **Game Engine Architecture, 2nd Ed. (Jason Gregory)** — Ch. 15 (pp. 869-978).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Default to versioned **Checkpoints** (compact world deltas/flags); if shipping Save Anywhere, tag every save with a `schemaVersion` + migration chain and remap Handles cleanly. Eliminate 1-frame lag via **Phased + Bucketed Updates** (update parent vehicles/platforms in Bucket 0, riders/weapons in Bucket 1, Camera last).

## Workflow checklist

Progress:
- [ ] Step 1: Choose save granularity deliberately: **Checkpoints** (few KB, immune to mid-air/mid-script corrupt states) vs. **Save Anywhere** (full dynamic entity serialization + persistent GUID mapping).
- [ ] Step 2: Embed `schemaVersion` in every save header and write additive forward migration steps (`v1 -> v2 -> v3`) so game patches never corrupt player saves; write atomically (write temp -> checksum -> rename).
- [ ] Step 3: Order frame execution into explicit **Phases** (Pre-Physics -> Physics -> Post-Physics -> Animation -> Post-Anim -> Camera -> Render).
- [ ] Step 4: Split dependent gameplay objects into **Update Buckets** (Bucket 0: vehicles/moving platforms -> Bucket 1: passengers/attached weapons -> Bucket 2: camera) so children read current-frame parent transforms.
- [ ] Step 5: Where circular reads exist (AI querying neighbors), expose **Object State Caching** (frozen prior-tick snapshot) so results never depend on array iteration order.

## Structural blueprint

```text
Update Buckets (eliminates 1-frame camera & attachment jitter!):
  Bucket 0: Moving Platforms & Vehicles
  Bucket 1: Characters, Riders & Attached Weapons (reads Bucket 0!)
  Bucket 2: Camera Controller (reads Bucket 1!)
Save File: { magic, schemaVersion, checksum, checkpointId, worldFlags, remappedHandles }
```

## Gotchas & LLM anti-patterns

- Updating the camera or weapon BEFORE the player/vehicle moves makes held objects and cameras visibly jitter 1 frame behind at 60/120 Hz.
- Serializing raw runtime array indices or memory pointers in a save file breaks immediately when chunks load in a different order or a patch adds a new archetype.
- Overwriting a save file directly in-place without atomic swap + checksum risks permanently corrupting the player’s save on a crash or power loss.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Test save/load round-trip across a simulated schema bump (`v1 -> v2`) with checksum corruption recovery, and attach a rider + camera to a high-speed platform verifying 0.0 mm single-frame lag.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Prevents the two hardest late-stage production bugs in AI-built games: broken saves after patches and mysterious 1-frame camera/attachment stutter.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/engine#gameplay-chunks
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Levels of detail](https://tecnicas-visuais-jogos.vercel.app/t/lod.md)
- [Ringed terrain mesh](https://tecnicas-visuais-jogos.vercel.app/t/clipmap.md)
- [Hidden object culling](https://tecnicas-visuais-jogos.vercel.app/t/culling.md)
- [Impostor](https://tecnicas-visuais-jogos.vercel.app/t/impostor.md)

### Interactive glossary labs
- Loading on demand (https://tecnicas-visuais-jogos.vercel.app/glossario#streaming)
- Texture residency (https://tecnicas-visuais-jogos.vercel.app/glossario#mip-streaming)
- Return point (https://tecnicas-visuais-jogos.vercel.app/glossario#checkpoint)
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
