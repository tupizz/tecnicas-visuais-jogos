# Make an animated 3D game character

> A free skill and a step-by-step guide to go from one sentence to an animated character, with the prompts, the cost and the mistakes of a real one.
> Page with the guard in 3D: https://tecnicas-visuais-jogos.vercel.app/personagem-3d · Skill: https://tecnicas-visuais-jogos.vercel.app/skills/animated-3d-character/SKILL.md

## The guard

- US$ 1.20 in pictures and sculpture
- 9,322 triangles
- 31 bones
- 11 animations
- 723 kB file for the web

| Clip | Frames at 30 fps | What he does |
| --- | --- | --- |
| `idle` | 96 | He breathes and runs his eyes down the rim, looking for a scratch. The shield does not move. |
| `idle_b` | 110 | A speck of dirt! He breathes on it and holds the shield up to the light. |
| `run` | 18 | The club swings freely. The shield travels like a full tray. |
| `attack` | 32 | The club comes down and the shield goes as far away as his arm allows. Then he looks at it. |
| `attack_b` | 32 | A blow from the side, with the shield safe behind his back. |
| `ability` | 52 | He puts his own body between the blow and the shield, then answers with his helmet. |
| `hit` | 12 | He offers the metal shoulder and pulls the shield out of reach. |
| `stunned` | 48 | His whole body sways. The shield stays where it is. |
| `spawn` | 34 | He jumps off the cart with the shield overhead and checks it before he looks around. |
| `death` | 60 | He falls on his back holding the shield up. One last look: not a scratch. |
| `victory` | 80 | The club goes up and stops halfway, too close to the shield. He hugs the shield instead. |

## What the skill does

- **Turns your sentence into a brief.** Who the character is, its outline, what each hand carries and the one rule that every animation must show.
- **Writes the prompts** for concept, correction, views, weapons and texture, and shows them before spending.
- **Watches the money.** It writes down each order, adds up and stops at the ceiling you set.
- **Compares the views** before the sculpture, which is the expensive order.
- **Guides the construction:** light mesh, weapons, skeleton, weights and animations.
- **Measures the file** with a small program that comes with the skill. It finds loops that jump, feet under the floor and stretched skin, and names the bones that cause it.
- **Exports and checks** the character on a real page, on a computer and on a phone.

## What you need and what it costs

| You need | For | Cost |
| --- | --- | --- |
| An agent that reads files and runs commands | Claude Code, Codex, Cursor or similar | Your own plan |
| A picture service | Concept, views, weapons and texture | US$ 0.55 for the 11 pictures of the guard |
| A picture-to-3D service | The sculpture | US$ 0.65 for one sculpture |
| Blender, or another 3D program | Mesh, skeleton and animations | Free |
| Node 18 or newer | The program that measures the file | Free |
| 3D Character Fluid Animation, optional | Automates much of the construction | Sold separately. US$ 39 when we looked, on 31 December 2026 |

## Install

```bash
DIR=~/.agents/skills/animated-3d-character
mkdir -p "$DIR/references" "$DIR/scripts"
for f in SKILL.md references/build.md references/guard-example.md references/prompts.md references/troubleshooting.md scripts/check-glb.mjs; do
  curl -fsSL https://tecnicas-visuais-jogos.vercel.app/skills/animated-3d-character/$f -o "$DIR/$f"
done
```

## Example requests

### Start from one sentence

Use the animated-3d-character skill. I want a lighthouse keeper on two legs who is afraid of the dark and never lets go of the lantern. The game is seen from above, on a phone, in three.js. Spend at most US$ 3. Show me the brief and the prompts before you order anything.

### Plan without spending

Use the animated-3d-character skill with a ceiling of zero. Write the brief, the acting rule, what each animation shows and all the prompts. Do not order pictures or models.

### Animate a model you already have

Use the animated-3d-character skill. The sculpture is in model/raw.glb, so start at step 7. Make rest, run and one attack, and stop so I can look at them.

### Fix a tear

Use the animated-3d-character skill. In hero.glb the scarf tears when the head turns during the attack. Measure the file, tell me which bones hold the stretched skin and fix the cause.

## Step by step

### 1. Find the rule of the character

Write who it is in two sentences and what it fears or protects. Turn that into one rule of acting. Add the outline in one line, what each hand carries and what must never appear.

**Go on when** you can say what each animation does with the rule.

**With the guard**, the shield always leaves the danger first, and afterwards he checks the rim.

### 2. Write the prompts before ordering

A prompt is the written request for a picture. Describe the outline first, then the parts, then the pose and the camera. Read it with the person who decides. Changing a word here costs nothing.

**Go on when** the owner has approved the character and the prompts.

**With the guard**, concept and prompts were shown before the first cent was spent.

### 3. Set the ceiling

Choose the most you accept to spend. Write each order down before making it, with its highest price. If the sum would pass the ceiling, the agent stops and asks.

**Go on when** the ceiling is written in the project.

**With the guard**, the ceiling was US$ 5 and the job closed at US$ 1.20.

### 4. Draw the concept and correct it

Order two pictures: one at rest and one in the main action. Pick the better one. Ask for the few changes it needs and say that everything else stays the same.

**Go on when** the picture agrees with the rule and with the brief.

**With the guard**, the first shield had chips on the rim, which a guard like him would never allow. The metal shoulder plate was missing too. One correction fixed both.

![First concept: the shield rim is chipped and both shoulders are cloth](https://tecnicas-visuais-jogos.vercel.app/guarda/conceito-antes.webp)

![Corrected concept: smooth shield rim and a bronze plate on his right shoulder](https://tecnicas-visuais-jogos.vercel.app/guarda/conceito-depois.webp)

### 5. Draw the four sides

Order front, right, back and left in the same pose: arms away from the body, legs apart, hands empty. Put them side by side over horizontal lines and compare heights, parts and hands.

**Go on when** every part appears at the same height in every view where it should be seen.

**With the guard**, a pack showed up only in the front view. It was erased before the sculpture.

![Front, right, back and left of the guard over the same horizontal lines](https://tecnicas-visuais-jogos.vercel.app/guarda/vistas.webp)

### 6. Order the sculpture

A picture-to-3D service turns the views into a detailed model. It is the most expensive order, so it happens once and only after the views agree. Look at the result from all sides and keep the original.

**Go on when** the back and the hands are as good as the front.

**With the guard**, one order, accepted the first time.

![The sculpture seen from the front and from behind, with empty hands](https://tecnicas-visuais-jogos.vercel.app/guarda/escultura.webp)

### 7. Make a light copy

The surface of a 3D model is made of triangles, and a sculpture has far too many for a game. Build a simpler surface, keep more triangles in the head, hands and joints, and copy the colours onto it.

**Go on when** you cannot tell the copy from the sculpture at the size of the game.

**With the guard**, 9,322 triangles, under the limit of 10,000. The texture was repainted once.

![The guard drawn only with the lines of his triangles](https://tecnicas-visuais-jogos.vercel.app/guarda/malha.webp)

### 8. Build what it carries

Weapons and shields come out cleaner when they are built from simple shapes instead of sculpted. They also stay sharp from close by and can turn in the hand.

**Go on when** the outline is smooth and each object follows one bone.

**With the guard**, club and shield were built by code. The shield needed a rim with 36 sides to stop looking like a polygon.

![Three drawings of the shield: front, side and back](https://tecnicas-visuais-jogos.vercel.app/guarda/escudo.webp)

![The club with the hub of a cart wheel, from three sides](https://tecnicas-visuais-jogos.vercel.app/guarda/porrete.webp)

### 9. Put in the skeleton

Animations move bones, and the bones pull the skin. A **weight** says how much each point of the skin follows each bone. Metal follows one bone, cloth follows the body under it, and only the joints mix two.

**Go on when** head, arms and legs reach their limits without tearing the skin.

**With the guard**, 31 bones, placed by measuring the sculpture. Most of the defects below started here.

![The guard half transparent, with his bones drawn in blue inside](https://tecnicas-visuais-jogos.vercel.app/guarda/ossos.webp)

### 10. Animate with the rule

Start with rest, run and one attack. A good blow has a pause that warns, a fast fall, a frame of contact and a slow return. Show these three before making the others.

**Go on when** someone recognises the character without sound and without a name.

**With the guard**, in the attack the club waits at frame 8, lands at 12, and at 19 he is already looking at the shield.

![Five frames of the attack: wind-up, pause, fall, contact and the look at the shield](https://tecnicas-visuais-jogos.vercel.app/guarda/ataque.webp)

### 11. Measure, look, correct

Run the measuring program and open the worst frames from close by. Find the cause, change one thing and measure again. With several suspects, test each one in its own copy and compare.

**Go on when** the numbers are within the limits **and** the animation looks right.

**With the guard**, the three loops close without a jump. The neck still stretches when seen from very close.

### 12. Export and open it in the browser

Save a plain file for Blender and game engines and a compressed one for the web. Open the web file on a page, play everything, read the console and try a phone.

**Go on when** the page opens the final file without errors.

**With the guard**, 3.42 MB in the plain file and 723 kB in the compressed one. It is the file running at the top of this page.

## The mindset

### Personality before polygons

Each animation answers a question: what does this person fear and protect? The guard was remembered for the shield before he had a single triangle.

### Spend last, and in order

A mistake on paper is free. In a picture it costs cents. In the sculpture it costs more, and in the skeleton it costs your day.

### The number shows where, the eye decides

A clip with good measures and an ugly picture still has a defect. The opposite happens too: a stretch that nobody can see from the camera of the game.

### Look for the cause

The tear showed at the shoulder plate, so we changed the plate and nothing improved. The scarf was following the head. We only saw it by asking which bones held the stretched points.

### Test ideas in separate copies

Three copies with one change each, side by side, teach more than three attempts in a row on the same file.

## What went wrong and why

| What we saw | Why it happened | What solved it |
| --- | --- | --- |
| Dark tear between shoulder plate and neck when the helmet turns | Scarf and plate had up to 80% of their weight on the head bone | Scarf and shoulders now follow the chest. Only the helmet turns |
| Tip of the helmet stuck to the scarf | The two were separated by height alone, and the helmet hangs lower in front | Separate them by shape and colour too |
| A long triangle in the scarf | One point served both helmet and scarf | Half of the weight to each. The error fell by half and still shows from close by |
| Dented shoulder plate | Its dark grooves were taken for leather because of the colour | Each point asks its neighbours before it decides |
| Wrist bent too far | The club was posed without thinking of the forearm | Club and elbow adjusted together, with a small table of values |
| Shield arm tearing the shoulder | The shield went too far back | A shorter reach. His fear is still easy to read |
| Shield with corners | Too few sides | A rim with 36 sides |
| Shield passing through the hand in the fall | The body lay down and the shield did not follow | The shield rests further forward |

## The optional paid pack

The guard was built with [3D Character Fluid Animation](https://fluidanimation.dev), a commercial skill by another author. It automates much of the work from the pictures to the final file.

**It is separate, it is not included here and you do not need it to use our skill.** This library has no affiliation with it. You can only get it from its author, at [fluidanimation.dev](https://fluidanimation.dev).

If you have it installed, our skill hands the orders and the construction over to it, and keeps the character rule, the approvals and the final check. If you do not, the agent works with Blender and general tools. That takes more work and depends more on the agent.

## Limits

- We have made one character this way. We have not yet built a second one with this skill and only general tools, so expect to correct the course.
- The guard is not perfect. Come close to his neck in the attack and you will see the scarf stretch. In one frame of the side attack the forearm turns 60 degrees, right at the limit.
- He has no visual effects, no sound and no face that moves.
- The cost covers pictures and sculpture on 31 December 2026. It leaves out the agent, the optional pack and your time, which we did not record.
- The steps are for characters with two legs. The idea serves animals too, but skeleton and movement change a lot.
- Before publishing a game, read the terms of the services you used and check that the character does not resemble one that already exists.

## Files

- Plain model: https://tecnicas-visuais-jogos.vercel.app/guarda/guarda-da-caravana-plain.glb
- Compressed model: https://tecnicas-visuais-jogos.vercel.app/guarda/guarda-da-caravana.glb
- Film: https://tecnicas-visuais-jogos.vercel.app/guarda/filme.mp4
