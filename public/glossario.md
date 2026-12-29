# Game Engineering Glossary (61 Interactive Terms)

> Interactive labs: https://tecnicas-visuais-jogos.vercel.app/glossario

## Processor (CPU · Central Processing Unit)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#cpu
- **Definition:** It runs the game logic and prepares the instructions to draw each frame.
- **How it works:** undefined
- **Test in your game:** Compare the logic and rendering times. Lowering the resolution barely helps when the delay is in the logic.

## Graphics processor (GPU · Graphics Processing Unit)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#gpu
- **Definition:** It processes in parallel the geometry, light and colors that form the image.
- **How it works:** undefined
- **Test in your game:** Measure the GPU time of both versions. The CPU and the GPU can work at the same time, so adding their times is usually misleading.

## Frame budget (FPS, frames per second)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#orcamento
- **Definition:** It is the time available to produce each image at the desired rate. At 60 frames per second, 1,000 ÷ 60 gives about 16.7 ms per frame.
- **How it works:** undefined
- **Test in your game:** These numbers are computed targets. Record how many frames go over the target as you run through the woods.

## Even frame delivery (Frame pacing)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#cadencia
- **Definition:** It describes how regularly frames appear on screen. Uneven intervals make a smooth camera seem to take small jumps.
- **How it works:** undefined
- **Test in your game:** Compare the distribution and the spikes. The FPS average can hide a long pause or a queue of finished images.

## Performance analysis (Profiling · profiler)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#perfil
- **Definition:** It measures where the game spends time and memory during a specific action.
- **How it works:** undefined
- **Test in your game:** On the real target, compare the typical time, the worst stretch and the 95th percentile, the value that 95% of the frames do not exceed. Note the resolution and quality as well.

## Draw command (Draw call)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#draw-call
- **Definition:** It is a command for the card to draw geometry. One object can need more than one command if it has several materials or a shadow pass.
- **How it works:** undefined
- **Test in your game:** Record the calls and the CPU time. Fewer commands can still draw the same number of pixels.

## Grouped draws (Batching)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#batching
- **Definition:** It gathers compatible draws to reduce the work of preparing commands. One way is to merge static meshes that use the same material.
- **How it works:** undefined
- **Test in your game:** Compare memory and calls per street. A group that is too large can keep hidden pieces in the draw.

## Instanced copies (GPU instancing)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#instancing
- **Definition:** The game provides one model and a list of transforms. The card repeats the shape, each copy with its own position, scale or color.
- **How it works:** undefined
- **Test in your game:** See whether color variation breaks the material groups. Compare the time with the treetops near and far from the camera.

## The same pixel drawn again (Overdraw)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#overdraw
- **Definition:** Several surfaces cover the same point on screen. Layers of transparent smoke can require computing every overlapping color.
- **How it works:** undefined
- **Test in your game:** Compare the GPU cost with the same particle count. Reducing the covered area can be worth more than removing a few drops.

## Pixel throughput (Fill rate)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#fill-rate
- **Definition:** It is the capacity to process or write pixels per unit of time. Covering a larger screen can exhaust it even with little geometry.
- **How it works:** undefined
- **Test in your game:** If the time drops, look into the material cost and the memory traffic too. The resolution test alone does not identify the cause.

## Visibility culling (Frustum culling · occlusion culling)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#culling
- **Definition:** The first discards what is outside the view volume of the camera. The second also tries to exclude what a wall or another obstacle hides.
- **How it works:** undefined
- **Test in your game:** Compare calls and CPU time. In an open field there may be too few obstacles to make up for the cost of the test.

## Level of detail (LOD)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#lod
- **Definition:** It swaps the representation of an object according to the size it takes up on screen.
- **How it works:** undefined
- **Test in your game:** Walk back and forth across the switching distance. Look for jumps in the silhouette and compare triangles and frame time.

## Loading on demand (Asset streaming)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#streaming
- **Definition:** It brings assets into memory as the game gets closer to where they will be used.
- **How it works:** undefined
- **Test in your game:** Take the bend at full speed and turn back at once. Measure the pause on the first visit and the memory peak while two sectors are kept.

## Texture residency (Mipmap streaming)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#mip-streaming
- **Definition:** It chooses which texture resolutions stay in memory. The game can load only a small version for a distant object.
- **How it works:** undefined
- **Test in your game:** Check the memory and the time until the surface is sharp. On a tight budget, the texture can stay blurry near the camera.

## Texture coordinates (UV mapping)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#uv
- **Definition:** U and V are two axes that say where to fetch a color in the image. They usually follow the width and height of the texture.
- **How it works:** undefined
- **Test in your game:** Look for stretched squares and broken lines at the seams. On rocks without good mapping, try three-way projection.

## Smaller versions of the texture (Mipmaps · mipmapping)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#mipmaps
- **Definition:** A sequence of reduced images represents the same surface when it covers few pixels.
- **How it works:** undefined
- **Test in your game:** Look for shimmer at a distance and loss of detail up close. The sequence uses extra memory when it is fully loaded.

## Vertex program (Vertex shader)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#vertices
- **Definition:** It is the stage that computes the position of the mesh points. It can also pass colors and coordinates on to the drawing of the surface.
- **How it works:** undefined
- **Test in your game:** Freeze the wave and look at the base and the shadow. Too few segments make the blade stiff, and tight visibility bounds can cut off the movement.

## Fragment program (Fragment shader · pixel shader)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#fragmentos
- **Definition:** It computes the contribution of one part of the surface to the image. A pixel can receive several fragments.
- **How it works:** undefined
- **Test in your game:** Compare the material with a flat color version in the same framing. Watch the GPU time when the wall fills the screen.

## Image memory (Framebuffer · render target)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#framebuffer
- **Definition:** It groups drawing destinations, such as color and depth. A pass can store the view in a texture for the next pass to read.
- **How it works:** undefined
- **Test in your game:** Show the intermediate image alone and check the scale when resizing the window. Each copy takes memory.

## Depth map (Depth buffer · Z-buffer)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#profundidade
- **Definition:** It stores depths to decide which surfaces pass the visibility test. In perspective, the numbers usually do not represent meters directly.
- **How it works:** undefined
- **Test in your game:** Inspect the map alone and check transparent surfaces, which may not write depth.

## Competing surfaces (Z-fighting)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#z-fighting
- **Definition:** Two faces on almost the same plane alternate in the image because the depth test cannot separate them in a stable way.
- **How it works:** undefined
- **Test in your game:** Remove duplicates and check the camera clipping planes. Repeat the same path, including from afar. Too large a gap can make the stripe float.

## Shimmer in motion (Temporal aliasing)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#aliasing
- **Definition:** A detail smaller than a pixel can appear in one frame and disappear in the next when the camera changes position.
- **How it works:** undefined
- **Test in your game:** Compare still and moving images at the same exposure. Check the texture filtering first and the geometric edges next.

## Temporal smoothing (TAA · Temporal Anti-Aliasing)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#taa
- **Definition:** It combines samples from the current frame with the history of previous images to stabilize fine details.
- **How it works:** undefined
- **Test in your game:** Look for a trail behind fast objects and at newly revealed edges. Compare in motion, at the same resolution.

## Multisample smoothing (MSAA · Multisample Anti-Aliasing)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#msaa
- **Definition:** It samples the coverage of an edge at several points of the pixel. It mostly helps the outline of triangles.
- **How it works:** undefined
- **Test in your game:** Watch the memory of the render targets and the edges of cutout leaves. The filter can leave the texture inside untouched.

## Transparency cutout (Alpha test · alpha cutout)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#alfa
- **Definition:** It uses a threshold to keep or discard each fragment. A leaf can have a cutout outline without blending the background at every point.
- **How it works:** undefined
- **Test in your game:** Check the treetop from afar. As the texture shrinks, the filter can erase thin parts. For translucent glass, a binary cutoff is usually not enough.

## Physically based materials (PBR · Physically Based Rendering)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#pbr
- **Definition:** The light a material returns depends on the properties of its surface. The paint color is kept separate from the light that falls on it.
- **How it works:** undefined
- **Test in your game:** Turn off the environment reflections for a moment. A metal with nothing to reflect can look black even with the right maps.

## Roughness and metalness (Roughness map · metalness map)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#aspereza
- **Definition:** Roughness widens and softens the reflection. Metalness says where the exposed surface behaves as metal.
- **How it works:** undefined
- **Test in your game:** Turn a single light. If the rough part looks like a mirror, check whether the map holds smoothness, which uses the inverse scale.

## Surface direction map (Normal map)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#normal
- **Definition:** It changes the direction the light considers at each point. The bumps stay inside the original outline.
- **How it works:** undefined
- **Test in your game:** Sweep a light from side to side. If the grooves turn into ridges, check the direction of the green channel and the orientation of the tangents.

## Layer mask (Blend mask)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#mascara
- **Definition:** One value per point defines how much of each layer goes in. Between black and white there is room for transitions.
- **How it works:** undefined
- **Test in your game:** Look at the mask in gray before blending. A white band at the base explains why the foot of the grass leaves the ground.

## Light captured from the surroundings (IBL · Image-Based Lighting)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#ibl
- **Definition:** It uses an image of the surroundings to estimate the light arriving from many directions.
- **How it works:** undefined
- **Test in your game:** Rotate the sky without moving the objects. See whether the lit side and the reflection change together. The capture does not follow a door that opens.

## Bounced light (GI · Global Illumination)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#gi
- **Definition:** It includes the light that meets other surfaces before reaching the observed point.
- **How it works:** undefined
- **Test in your game:** Turn off the main light. Lighting baked into a texture can remain even when the lamp goes out.

## Occlusion in the image (SSAO · Screen Space Ambient Occlusion)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#ssao
- **Definition:** It estimates how much ambient light the neighborhood blocks from nearby points in the image and their depths.
- **How it works:** undefined
- **Test in your game:** Move the box to the edge of the screen. The contribution of a neighbor can vanish when it goes out of view.

## Horizon-based occlusion (GTAO · Ground-Truth Ambient Occlusion)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#gtao
- **Definition:** It estimates the opening around a point by looking for obstacles in slices of the image. It is still limited by what the camera sees.
- **How it works:** undefined
- **Test in your game:** Inspect noise in motion, smudges behind thin objects and GPU time. A strong filter can erase the contacts you wanted.

## Shadow filtering (PCF · Percentage-Closer Filtering)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#pcf
- **Definition:** It compares the depth of the point with several samples of the shadow map and computes the fraction that is lit.
- **How it works:** undefined
- **Test in your game:** Move the railing away from the ground. If the soft band stays the same width and needs to grow, try PCSS.

## Variable-width penumbra (PCSS · Percentage-Closer Soft Shadows)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#pcss
- **Definition:** It finds what blocks the light, estimates the penumbra width and chooses the area the filter will read.
- **How it works:** undefined
- **Test in your game:** Compare it with fixed PCF from the same camera. Check that the extra search fits in the frame and that the thin shadow of the wire still shows.

## Reflection by viewing angle (Fresnel effect)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#fresnel
- **Definition:** When we look at water or a window pane from a grazing angle, we see a larger share of reflected light.
- **How it works:** undefined
- **Test in your game:** Move the camera in an arc. A bright stripe that is always in the same spot may be painted on the texture.

## Scattering under the surface (SSS · Subsurface Scattering)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#sss
- **Definition:** Light enters the material, changes direction and can leave at another point. That softens the passage between light and shadow.
- **How it works:** undefined
- **Test in your game:** Move the light behind the ear. If the whole face looks like wax, check the scale of the distance the light travels.

## Light emission (Emissive material)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#emissao
- **Definition:** It makes the surface look lit. Its contribution to the lighting of the walls depends on the indirect light technique or on a separate light.
- **How it works:** undefined
- **Test in your game:** Toggle the emission and check the wall at a fixed exposure. If only the paper changes, the material does not light its neighborhood yet.

## Wide brightness range (HDR · High Dynamic Range)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#hdr
- **Definition:** It keeps intensities above ordinary white while the scene is still being computed. That helps tell a lamp from a white wall.
- **How it works:** undefined
- **Test in your game:** Inspect the image before it is converted for the screen. If everything is already clamped to white, the filter loses the difference between intensities.

## Tone conversion (Tone mapping · ACES, Academy Color Encoding System)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#tom
- **Definition:** It compresses the brightness of the scene into what the screen can show. A curve inspired by ACES covers only part of that color system.
- **How it works:** undefined
- **Test in your game:** See whether there is still detail in the clouds and the skin. Two conversions in a row can flatten the contrast.

## Color conversion table (LUT · Look-Up Table)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#lut
- **Definition:** It stores output colors for a set of input colors. The game looks up the table and interpolates between neighbors.
- **How it works:** undefined
- **Test in your game:** Test a neutral table first. If the image changes, check the input range and the step where it is applied.

## Depth of field (DOF · focus distance)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#dof
- **Definition:** The distance to the focus plane determines how much sharpness each area loses. In a uniform blur, distance plays no part.
- **How it works:** undefined
- **Test in your game:** Look for background color leaking onto the phone cord. Reduce the aperture or review the separation between the planes.

## Scattering in the air (Volume scattering)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#volume
- **Definition:** Droplets and particles send part of the light toward the camera and part out of the line of sight.
- **How it works:** undefined
- **Test in your game:** Move the obstacle. A color applied only by distance can separate planes, but it does not describe the shadow the obstacle casts in the fog.

## Direction field (Flow map)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#fluxo
- **Definition:** Two channels of one texture say where to shift the reading of another, such as the foam texture.
- **How it works:** undefined
- **Test in your game:** Swap the foam for a grid. Look for seams in the repetition and stretching in the bend. The visual current does not drag the boat on its own.

## Generation seed (Random seed)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#semente
- **Definition:** It chooses the starting point of the pseudorandom number sequence. With the same algorithm, inputs and call order, a setting can be repeated.
- **How it works:** undefined
- **Test in your game:** Reload the map and compare positions. When you change versions, keep the parameters too and check that the generator is still compatible.

## Choice by neighborhood (WFC · Wave Function Collapse)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#wfc
- **Definition:** Each cell of the map starts with several tile options. One choice removes incompatible possibilities from its neighbors, and the constraint spreads.
- **How it works:** undefined
- **Test in your game:** Keep the seed if a cell runs out of options. Test the path to the exit as well. A local fit does not guarantee a map you can cross.

## Rule-based branching (Recursion · branching)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#recursao
- **Definition:** Each branch repeats the rule at a smaller scale until it reaches a limit. The number of tips can grow quickly.
- **How it works:** undefined
- **Test in your game:** Count the branches before increasing the depth. Double the camera distance and see how many still show.

## Attraction points (Space colonization)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#atratores
- **Definition:** The points in the volume of the treetop show the space still free. Nearby branches grow toward them and discard the points they reach.
- **How it works:** undefined
- **Test in your game:** Show the remaining points. If no branch gets to them, check the influence distance and the starting position of the trunk.

## Particle system (Particle emitter)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#particulas
- **Definition:** An emitter creates elements with their own duration, speed and look. At the end of its life, each element can give way to another.
- **How it works:** undefined
- **Test in your game:** Watch the peak of live particles during several impacts. If the cost grows only when the camera gets close, look into the covered area.

## Moving the vertices (Vertex animation)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#deformacao
- **Definition:** It deforms points of the mesh every frame. Different weights along the body control where the animation pulls harder.
- **How it works:** undefined
- **Test in your game:** Pause at the extreme of the curve. See whether the body crosses the shore or the roots leave their place. Check the shadow and the bounds used for culling.

## Quaternion rotation (SLERP, Spherical Linear Interpolation)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#quaternion
- **Definition:** A unit-length quaternion represents an orientation in 3D. Spherical interpolation travels between two orientations along the short arc.
- **How it works:** undefined
- **Test in your game:** Cross from 359 to 1 degree. Check that the camera takes the short arc without flipping the horizon.

## Simulation step (Fixed timestep · delta time)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#passo
- **Definition:** The step is the interval of time the simulation advances per update. With a fixed step, a frame can contain no physics updates or several.
- **How it works:** undefined
- **Test in your game:** Compare the height and duration of the jump at different drawing rates. Limit the catch-up after a long pause to avoid a growing queue of steps.

## Motion between steps (Physics interpolation)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#interpolacao
- **Definition:** It combines two known poses to show positions in between when drawing and physics run at different rates.
- **How it works:** undefined
- **Test in your game:** Lower the physics rate during the test. The smoothing can cost a small visual delay. Check the response when you change direction.

## Animation transition (Transition rule · blending)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#transicao
- **Definition:** A condition decides when to leave one animation and enter another. The blend controls how the poses meet.
- **How it works:** undefined
- **Test in your game:** Make the speed oscillate at the boundary. A switch every frame causes shaking even when the koi moves smoothly.

## Game cycle (Game loop)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#loop
- **Definition:** It reads commands, advances the world and draws the result. Physics, animation and drawing can each have their own rate.
- **How it works:** undefined
- **Test in your game:** Pause for several seconds and resume. Check whether the first frame skips the animation or creates a burst of delayed events.

## Collision layers (Collision layer · collision mask)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#colisao
- **Definition:** The layer identifies which group the body belongs to. The mask selects the groups it looks for in the physics query.
- **How it works:** undefined
- **Test in your game:** Show the collision shapes. Jump at the edge of a step and walk through the grass. Changing the visible mesh can leave the old collision in place.

## Ray query (Ray casting · raycast)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#raio
- **Definition:** A query checks what crosses a segment, for example, between the eyes of the guard and the player.
- **How it works:** undefined
- **Test in your game:** Draw the segment and mark the first contact. A ray without width can pass through a gap too narrow for the projectile.

## Object reserve (Object pooling · object pool)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#pool
- **Definition:** It keeps objects available for reuse without creating and destroying a copy for every event.
- **How it works:** undefined
- **Test in your game:** Fire a burst larger than the reserve. Define what happens when it runs out. Compare allocations and the memory held at the end of the fight.

## Finite state machine (FSM)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#fsm
- **Definition:** A character is in one state at a time in this machine. Events and conditions determine the allowed transitions.
- **How it works:** undefined
- **Test in your game:** Show the state and the cause of the last change. Test hearing the player while the guard is already chasing, to avoid conflicting orders.

## Navigation mesh (NavMesh)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#navmesh
- **Definition:** It describes the area where the agent can plan a route. The passage between connected regions guides the pathfinding.
- **How it works:** undefined
- **Test in your game:** Draw the computed path and compare it with the one actually taken. A valid route still needs movement and handling of moving obstacles.

## Return point (Checkpoint · save state)

- **Anchor:** https://tecnicas-visuais-jogos.vercel.app/glossario#checkpoint
- **Definition:** It records the state needed to resume the game, such as the region, a safe position and the doors already opened.
- **How it works:** undefined
- **Test in your game:** Close the game and load it twice. Check that the chest is still empty and that an invalid file offers recovery instead of erasing progress.
