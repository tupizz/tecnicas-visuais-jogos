---
name: interactive-dialogue-trees-barks
description: "Write punchy, playable game dialogue using Hub-and-Spoke conversation graphs, tone-honest choice labels, 15-25 word spoken turn caps, and varied combat/ambient barks. Use when authoring NPC conversations, RPG choices, or ambient voice lines."
license: MIT
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  source_book: "The Game Narrative Toolbox (Heussner, Finley, Hepler & Lemay)"
  source_chapter: "Ch. 7: Dialogue Craft: Ambient Barks vs. Interactive Trees"
  source_pages: "Ch. 7 · pp. 159-184"
  domain: "narrative"
  part: "III · Production, Dialogue, Cutscenes & Troubleshooting"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/interactive-dialogue-trees-barks"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/interactive-dialogue-trees-barks/SKILL.md"
---

# Interactive Dialogue Trees (Hub-and-Spoke) & Concise Barks

> Source: **The Game Narrative Toolbox (Heussner, Finley, Hepler & Lemay)** — Ch. 7 (Ch. 7 · pp. 159-184).
> Load [references/chapter.md](references/chapter.md) only if you need the full chapter section map, trade-off decisions, or extended context.

## Default recommendation

Structure interactive talks as **Hub-and-Spoke** graphs (optional lore questions loop cleanly back; one clear exit advances), cap spoken turns to ~15-25 words (3-8 words for combat barks), cut filler greetings, and make choice labels match spoken tone honestly.

## Workflow checklist

Progress:
- [ ] Step 1: Enter every conversation late and leave early: delete empty "Hello, how are you?" small-talk nodes.
- [ ] Step 2: Use **Hub-and-Spoke** for optional lore/investigation questions (marking asked spokes visited/dimmed) with an unmistakable forward/exit choice.
- [ ] Step 3: Cap spoken turns at **~15-25 words** (1-2 crisp sentences) and ambient/combat barks at **3-8 words**; read every line aloud for natural breath.
- [ ] Step 4: Audit choice paraphrase labels: the button summary MUST honestly signal the tone and consequence of what the character actually says.
- [ ] Step 5: Author 3-5 variants per frequent bark (and flag comic punchlines as *play-once* so jokes never repeat awkwardly).

## Structural blueprint

```text
Hub-and-Spoke Node:
  [Opening 12 words] -> HUB: (Optional Q1 -> back) | (Optional Q2 -> back) | [Action/Leave -> next]
```

## Gotchas & LLM anti-patterns

- LLMs naturally write 90-word literary paragraphs that overflow dialogue boxes and feel tedious to click through.
- Misleading paraphrase choices (clicking "Calmly disagree" and hearing the hero scream insults) infuriate players.
- Triggering exposition-heavy dialogue during intense combat ensures players miss both the story and the fight.

## Validation loop & acceptance gate

1. Apply the pattern behind a clean module boundary.
2. Run verification: Run an automated lint over dialogue JSON/CSV asserting spoken turns `<= 28 words`, combat barks `<= 10 words`, 0 dead-end hub nodes, and every frequent bark has `>= 3` variants.
3. If the gate fails, inspect the bottleneck or failing invariant, fix it, and re-run until green.

## Why this matters in the AI era

Directly fixes the #1 flaw of LLM-written game dialogue: bloated, robotic walls of text.

## Related library references

- Full interactive chapter: https://tecnicas-visuais-jogos.vercel.app/livros/narrativa#dialogo-ambiente-interativo
- Detailed chapter reference: [references/chapter.md](references/chapter.md)

### Visual techniques
- [Depth of field](https://tecnicas-visuais-jogos.vercel.app/t/foco.md)

### Interactive glossary labs
- Finite state machine (https://tecnicas-visuais-jogos.vercel.app/glossario#fsm)
- Object reserve (https://tecnicas-visuais-jogos.vercel.app/glossario#pool)
