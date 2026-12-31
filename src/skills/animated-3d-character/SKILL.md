---
name: animated-3d-character
description: "Guide the making of an animated 3D game character from one sentence to a checked .glb file: character rule, picture prompts, spending ceiling, matching views, AI sculpture, light mesh, built props, skeleton and weights, clips, measuring, export and a browser check. Use when someone asks for an animated game character, hero, enemy or creature, wants to turn a picture into a rigged model, or needs to fix torn skin, bent wrists or loops that jump in a character .glb."
license: MIT
compatibility: "Works with any agent that can read files and run commands. Node 18+ for the bundled checker. Blender or another 3D program for mesh, skeleton and clips. An image service and an image-to-3D service are optional and paid separately."
metadata:
  author: tupizz/tecnicas-visuais-jogos
  version: "1.0.0"
  domain: "characters"
  canonical_url: "https://tecnicas-visuais-jogos.vercel.app/skills/animated-3d-character"
  raw_url: "https://tecnicas-visuais-jogos.vercel.app/skills/animated-3d-character/SKILL.md"
  guide_url: "https://tecnicas-visuais-jogos.vercel.app/personagem-3d"
---

# Animated 3D game character

> Written from one real job: a caravan guard who is terrified of scratching his shield. 11 pictures, 1 sculpture, US$ 1.20 in services, 9,322 triangles, 31 bones, 11 clips.
> The full story, with pictures and the guard in 3D: https://tecnicas-visuais-jogos.vercel.app/personagem-3d

## Default recommendation

Decide who the character is before what it looks like, and turn that into **one acting rule** that every clip must obey. Then spend in the order of the price of a mistake: words are free, a picture costs cents, a sculpture costs more, and a skeleton on the wrong sculpture costs a day.

## Load only what the step needs

- [references/prompts.md](references/prompts.md): before ordering any picture (steps 2 to 5).
- [references/build.md](references/build.md): before touching the mesh, skeleton or clips (steps 6 to 10).
- [references/troubleshooting.md](references/troubleshooting.md): when something looks wrong or a number is out of range.
- [references/guard-example.md](references/guard-example.md): when you want to see how the guard answered each step.
- [scripts/check-glb.mjs](scripts/check-glb.mjs): run it after every export (steps 9 to 12).

## Before you start

Ask only for what is missing, all in one message:

1. Who is it, and what does this character fear or protect?
2. What does it do in the game, and from which camera will people see it?
3. Which engine or web page will load it, and are there limits for triangles, bones or file size?
4. What is the most you may spend on outside services? With no answer the ceiling is zero: do the free steps and stop.

If the person has no limits in mind, propose these for a character seen on a phone: 10,000 triangles, 40 bones, one 1024 px material, 1 MB compressed.

Work in one folder per character: `brief.md`, `prompts/`, `art/`, `model/`, `out/` and `ledger.json`. Never write a key, a token or the path of a key file in any of them.

## Workflow checklist

Progress:

- [ ] Step 1: **Character rule.** Write a one-page brief: who it is in two sentences, the silhouette in one line, what each hand carries, what is seen from behind and from above, what must never appear, and the acting rule. Test the rule by saying what each clip does with it.
- [ ] Step 2: **Prompts on paper.** Write the prompts for the concept pictures and show them with the brief. Order nothing until the owner agrees.
- [ ] Step 3: **Spending ceiling.** Create `ledger.json`. Before every order, write the item and its highest price, then add up. If the total would pass the ceiling, do not order: explain and ask.
- [ ] Step 4: **Concept.** Order two pictures, one at rest and one in the main action. Compare both with the brief, not only with your taste. Correct the better one by naming the few things that change and saying that all the rest stays.
- [ ] Step 5: **Views.** From the approved picture order front, right side, back and left side: same pose, empty hands, arms away from the body, legs apart, no perspective. Put them side by side over horizontal lines. Helmet, belt, hands and feet must meet the same lines and every part must exist in every view. Order the props and a strip of their materials separately.
- [ ] Step 6: **Sculpture.** Only now order the image-to-3D model, once. Look at it from eight sides and from below before accepting it. Keep the untouched original.
- [ ] Step 7: **Light mesh.** Close holes, reduce to the triangle limit, unwrap, bake colour and relief from the sculpture onto the light mesh, and repaint what the generator smeared.
- [ ] Step 8: **Built props.** Build weapon, shield and other hard things from simple shapes by code or by hand. Each one belongs to a single bone.
- [ ] Step 9: **Skeleton and weights.** Read the joint positions off the sculpture. Hard parts follow one bone, cloth follows the body under it, and only the joints blend. Bend every joint to its limit and look before you write a clip.
- [ ] Step 10: **Clips.** Start with rest, run and one attack. Get those right, then make the others. Every clip has to show the acting rule.
- [ ] Step 11: **Measure and look.** Run the checker, look at the worst frames from close by, find the cause, change one thing, repeat. Expect about three rounds.
- [ ] Step 12: **Export and check in the browser.** Write one compressed file for the web and one plain file for editors. Open the web file on a page, play every clip, look at the console, and open it on a phone.

Stop and show the owner twice: after step 5, because the sculpture is the expensive order, and after the first three clips, because taste is cheaper to correct there.

## Gotchas

- **Asking for the sculpture with the weapon in the hand.** The generator melts it into the glove. Views have empty hands.
- **A part that exists in only one view.** The guard had a pack that showed from the front and not from behind. Erase it or draw it everywhere before the sculpture, because the generator will invent the missing side.
- **Starting again when one detail is wrong.** A correction costs one picture and keeps what already works.
- **Splitting the body by height alone.** A helmet that hangs lower in front will leave its tip stuck to the scarf. Split by shape and colour as well.
- **Trusting a good number.** A clip can pass every limit and still look dead. A clip can look fine from the game camera and tear from close by.
- **Fixing the place where it shows.** The tear at the guard's shoulder plate came from cloth that followed the head bone. Changing the plate did nothing.
- **Reporting what was not checked.** Say which clips you looked at, from which side, and which numbers come from the compressed file, where the checker cannot see the skin.

## Validation loop

1. Run `node scripts/check-glb.mjs out/character-plain.glb --loops idle,run --max-triangles 10000 --max-bones 40` with your own names and limits.
2. For each clip open the frame with the longest stretch, from close by, and also the first, the middle and the last frame from the front, the side and behind.
3. Ask of every clip: with the sound off and the name hidden, would someone know who this is and what is happening?
4. Fix the cause, export and run it again. Keep the last good version next to the new one.
5. The character is ready when the limits hold, the loops do not jump, the feet stay on the floor, the web file opens without console errors, and whatever is still imperfect is written down for the owner.

## If the reader has the paid pack

[3D Character Fluid Animation](https://fluidanimation.dev) is a separate commercial skill by another author. It automates much of steps 4 to 12 and is what built the guard. This skill does not include it, has no affiliation with it and works without it.

- Look for an installed skill called `3d-character-fluid-animation`. If it is there, let its own instructions run the orders and the construction. Keep this skill for the character rule, the approval points, the questions of the validation loop and the final report.
- Use one ledger. If the pack keeps its own, do not start a second one.
- If it is not there, continue with general tools. Do not tell the person that they need to buy it, and do not look for copies.
- Its files are licensed to the buyer. Never paste its manual or code into a public repository, an issue or a page.

## Final report

Give the owner the file paths, the total from the ledger, triangles, bones and clips from the checker, the pictures or film that show the result, and a short list of what is still imperfect.
