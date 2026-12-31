# From sculpture to finished clips

These steps use Blender as the example because it is free. Any 3D program with a skeleton and a glTF exporter will do.

## Light mesh

1. Keep the original file. Work on a copy.
2. Put the soles on the floor at height zero, the body on the centre line and the face toward the front of your engine. Set the real height.
3. Delete loose pieces, close holes and join the parts that belong to the body.
4. Reduce the triangles. Give more of them to the head, the hands and the joints. An elbow needs at least three rings of edges to bend.
5. Unwrap the mesh. Check that no two pieces of the texture overlap and leave a few pixels between them.
6. Bake colour and relief from the sculpture onto the light mesh.
7. Look at both at game size. If you cannot tell them apart there, the mesh is good enough.

## Props built apart

- Use cylinders, boxes and rings with bevelled edges. A round shield needs enough sides: the guard's rim has 36, because with fewer the outline showed corners.
- Place the grip at the origin of the prop. Then it can turn inside the hand.
- Give the whole prop to one bone, with full weight.
- Leave the face of the prop toward the camera in the rest pose. It is often the brightest thing on the character.

## Skeleton

- Read each joint off the sculpture, from the front and from the side: the centre of the knee, not the kneecap.
- A character with two legs needs about 30 bones: hips, two or three for the spine, chest, neck, head, and for each side collar, arm, forearm, hand, a few fingers, thigh, shin, foot and toe.
- Give each hand its own bone for what it holds.
- Name left and right the same way everywhere.

## Weights

A weight says how much a point follows a bone. The weights of a point add up to 1, and most game engines read four bones per point.

1. **Hard things follow one bone:** helmet, plates, boots, buckles.
2. **Cloth follows the body underneath.** A scarf belongs to the chest, even where it touches the helmet.
3. **Only joints blend**, over a short distance on both sides.
4. **Name the region before you name the weight.** Decide whether a point is helmet, scarf or plate by its height, its shape and its colour together. Where colour is doubtful, for instance in dark grooves, let the neighbouring points vote.
5. **Points that serve two regions** need a decision: cut the mesh there, or give half to each bone and accept a small stretch.

Then test the limits: head turned and tilted all the way, arms up, forward and across the chest, elbow and wrist bent, a deep crouch. Fix the weights now. Every clip will use them.

## Clips

Name them for the game, in small letters: `idle`, `run`, `attack`, `ability`, `hit`, `stunned`, `spawn`, `death`, `victory`.
Eleven is a comfortable set. Three are enough to judge the character.

- Write the intention first: "The club comes down and the shield stays as far away as his arm allows."
- An attack has a wind-up that people can read, a fast blow, a frame of contact and a slow recovery. In the guard's attack the club waits on frame 8, falls on 10, lands on 12 and he looks at the shield on 19, at 30 frames per second.
- Move the hips first, then the chest, then the arm. Things that are heavy arrive late.
- The foot that carries the weight does not slide.
- A loop ends where it began. The last frame equals the first.
- Write down the frames where the game needs to act: contact, footstep, the moment the special takes effect.
- Wrist and forearm share the same movement. If the wrist bends too far, turning the forearm helps until the forearm twists too far. Try a small table of both values and choose the one where neither is at its limit.

## Try several ideas side by side

When you have three possible causes, make three copies of the file, change one thing in each and compare the same frame of all of them.
It is faster than doing and undoing, and you see which change did the work.

## Export

1. glTF binary (`.glb`), clips sampled at 30 frames per second, only the bones that move the skin.
2. **Plain file** for editors and engines: no compression.
3. **Web file:** compressed geometry and WebP textures. With glTF Transform: `npx @gltf-transform/cli optimize plain.glb web.glb --compress meshopt --texture-compress webp --simplify false`. Without the last option it also removes triangles: on the guard, 14 of them. The page then needs a meshopt decoder.
4. Run the checker on the plain file. On the web file it confirms size, triangles, bones and clips only.

## Check in the browser

- Confirm that the server answers with the file before you judge the viewer: `curl -I http://localhost:PORT/character.glb`.
- Play every clip. Turn around the character. Stop at the frame of contact.
- Read the console. A missing decoder and a wrong path look the same on screen: nothing appears.
- Open it on a phone and with reduced motion turned on.
