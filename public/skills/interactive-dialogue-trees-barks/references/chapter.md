# Ch. 7: Dialogue Craft: Ambient Barks vs. Interactive Trees

- **Book:** The Game Narrative Toolbox (Heussner, Finley, Hepler & Lemay)
- **Part:** III · Production, Dialogue, Cutscenes & Troubleshooting
- **Pages:** Ch. 7 · pp. 159-184
- **Focus:** Dialogue
- **Skill:** `interactive-dialogue-trees-barks` (https://tecnicas-visuais-jogos.vercel.app/skills/interactive-dialogue-trees-barks/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/narrativa#dialogo-ambiente-interativo

## Chapter summary

Hands-on craft for both core dialogue formats — **Ambient (*Barks*)** and **Interactive (Trees/Hubs)** — tailored to action games, RPGs, MMOs and mobile/social.

## Section map & key mechanics

### 7.1-7.2 — Ambient Dialogue (Barks) & Action Games

*Barks* are ultra-short lines (3-10 words) triggered by engine events (combat, weather, idle, flanking). In action games every line communicates tactical state + personality instantly, backed by 3-5 variants and cooldowns to stop robotic looping.

### 7.3 — Interactive Dialogue: Hub-and-Spoke & Honest Choice Labels

Structure conversations around **Hub-and-Spoke** nodes (optional lore spokes return to the hub cleanly) plus forward-moving commitments. Choice paraphrase labels MUST accurately match the tone and intent of the spoken line!

### 7.4-7.5 — MMOs, Mobile/Social & Universal Quality Rules

Mobile/social games demand crisp 1-2 sentence bursts per tap. Universal rules: **cut empty small-talk greetings**, enter scenes late and leave early, read every line **out loud** and cap spoken turns to ~15-25 words!

## Architecture & workflow

```text
Hub-and-Spoke Interactive Dialogue (clean, zero dead ends):
                  ┌──> [Ask about Clue A] ──┐
  [Opening] ──> [CENTRAL HUB] ◀─────────────┘
                  ├──> [Ask about Lore B] ──┘
                  └──> [Commit / Advance] ──> (Set flag + Next beat)
```

## Key production decisions

### Paraphrase labels vs. verbatim choice text?

Short paraphrases work smoothly in voiced games (stopping players from reading the exact line before hearing it), provided the tone never betrays player intent (e.g. clicking "Disagree" and watching your hero insult an ally!).

### Ideal word count per spoken line?

Target ~15-25 words (1-2 sentences) in RPG/action dialogue, and 3-8 words for combat barks.

## Ambient Barks vs. Interactive Dialogue (Ch. 7)

| Dimension | Ambient / Barks | Interactive (Trees / Hubs) |
| --- | --- | --- |
| Typical length | 3-10 words | 10-25 words per turn |
| Trigger | Engine event (damage, alert, zone) | Player initiation / scene trigger |
| Primary hazard | Annoying repetition ("machine gun") | Text walls / misleading choice labels |
| Golden rule | 3-5 variants + cooldown + priority | Hub-and-Spoke + tone-honest labels |

## Common pitfalls

Cramming 8-line monologues into tiny boxes, surprising players with an out-of-character spoken line, looping one combat bark 20 times or never reading dialogue aloud.
