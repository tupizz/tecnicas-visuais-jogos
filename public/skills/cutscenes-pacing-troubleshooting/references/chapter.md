# Ch. 5: Common Pitfalls of Interactive Storytelling

- **Book:** Interactive Storytelling (Andrew Glassner)
- **Part:** IV-V · Merging Structures, Pitfalls & Story Environments (Ch. 8-14)
- **Pages:** Ch. 10 · pp. 259-290
- **Focus:** Pitfalls
- **Skill:** `cutscenes-pacing-troubleshooting` (https://tecnicas-visuais-jogos.vercel.app/skills/cutscenes-pacing-troubleshooting/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/storytelling#armadilhas-comuns-ficcao-interativa

## Chapter summary

One of the sharpest troubleshooting chapters in game narrative: catalogs immersion killers including **The Myth of Interactivity, Needless Demands, Moon Logic, Painful Repetition, Hidden Actions and Climactic Cutscenes that Steal Agency**.

## Section map & key mechanics

### 10.1 — The Myth of Interactivity, Deception & Hidden Actions

Hollow clicks with zero effect fake interactivity; **Deception** breaks implicit world rules; **Hidden Actions** and **Arbitrary Complexity ("Moon Logic")** force players to rub random inventory objects together just to progress!

### 10.2 — Repeat Painlessly & Broken Difficulty

**Repeat Painlessly:** never force players to sit through a 2-minute dialogue or 5-minute walk every time they fail a boss! Place retry checkpoints immediately before the challenge so experimentation stays joyful.

### 10.3 — Climactic Cutscenes (Agency Theft) & Player Profiling

**The cardinal sin of interactive narrative:** you play 10 hours to face the villain — and at the climactic instant the game takes control away and resolves the moment inside a **climactic cutscene** ("Wait — that character was ME!"). The climax MUST be played by the player!

## Architecture & workflow

```text
Interactive Narrative Blacklist (Glassner Ch. 10):
  x Climactic cutscene snatching control during the decisive moment
  x Painful repetition (die -> rewatch long speech before boss)
  x Moon Logic / hidden interactions with zero logical world clue
  x Deception / breaking the player’s contract mid-story
```

## Key production decisions

### How do you stage a huge climax without stealing control?

Let the player execute the final decisive action or choice directly on the controller (with dynamic in-engine staging around them), saving cutscenes strictly for the aftermath.

## Common pitfalls

Putting checkpoints before long speeches, shipping illogical puzzle solutions only the writer could guess or stripping control during the emotional peak.
