# The caravan guard, step by step

Made on 31 December 2026. The construction ran with the paid pack 3D Character Fluid Animation, which is not part of this skill.
Pictures, film and the model: https://tecnicas-visuais-jogos.vercel.app/personagem-3d

## Brief

- **Request:** a veteran caravan guard on two legs who is terrified of scratching his shield. Ceiling: US$ 5.
- **Acting rule:** the shield always leaves the danger first, and afterwards he checks its rim.
- **Silhouette:** a huge helmet that leans forward and one perfect disc held away from the body, like a full tray.
- **Hands:** a club with the hub of a cart wheel in the right, the shield in the left.
- **From behind:** a rolled rug, wider than the helmet.
- **Never:** a scratch, a dent or an emblem on the shield.
- **Limits:** 1.2 m tall, 10,000 triangles, about 32 bones, less than 1 MB.

## What each clip does with the rule

| Clip | Length | What he does |
| --- | --- | --- |
| `idle` | 3.2 s, loop | Breathes. The helmet goes down the rim, looks, and leans back in relief. The shield stays still |
| `idle_b` | 3.7 s | Finds a speck, breathes on it and holds the shield against the light |
| `run` | 0.6 s, loop | Heavy trot. The club swings and the shield is carried like a tray |
| `attack` | 1.1 s | The club comes down. The shield is as far away as the arm allows, and he looks at it at once |
| `attack_b` | 1.1 s | Swings from the side, with the shield behind him for balance |
| `ability` | 1.7 s | Puts his body between the blow and the shield, then answers with the helmet |
| `hit` | 0.4 s | Offers the shoulder plate and pulls the shield away |
| `stunned` | 1.6 s, loop | Everything sways except the shield |
| `spawn` | 1.1 s | Jumps from the cart with the shield overhead and checks it before anything else |
| `death` | 2.0 s | Falls on his back holding the shield up, looks at it one last time and lets go |
| `victory` | 2.7 s | Raises the club, stops halfway because it came close to the shield, and hugs it |

## Ledger

| Order | Quantity | US$ |
| --- | --- | --- |
| Concept pictures | 2 | 0.10 |
| Correction | 1 | 0.05 |
| Views | 4 | 0.20 |
| Club, shield and material strip | 3 | 0.15 |
| Sculpture | 1 | 0.65 |
| Repainted texture | 1 | 0.05 |
| **Total** | 11 pictures and 1 sculpture | **1.20** |

Pictures by Nano Banana 3 at US$ 0.0504 each, sculpture by Tripo. Prices of that day.
It does not include the agent's subscription, the paid pack or anyone's time.

## Result

- 9,322 triangles, 31 bones, 1 material, 11 clips.
- 723 kB compressed for the web, 3.42 MB plain.
- The checker finds no jump in the three loops and the feet at most 0.2% of the height under the floor.
- It also finds what is still imperfect: in every clip the longest stretch is between helmet and chest, at the neck. The worst is 11.5% of the height, on frame 15 of `ability`.
- One frame of the second attack turns the forearm 60 degrees, right at the limit we had set.
- There are no visual effects.
