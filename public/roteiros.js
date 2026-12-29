// Each script has a goal, three interventions, what to preserve and a test inside the game.
// Same keys as ../roteiros.js. The browser loads only the file for the current language.
export const modos={adicionar:'Add',corrigir:'Fix',otimizar:'Optimize'};
export const plataformas={atual:'Project platform',android:'Android',ios:'iPhone and iPad',web:'Browser',pc:'PC'};
export const engines={atual:'Project engine',godot:'Godot',unity:'Unity',unreal:'Unreal Engine',three:'Three.js'};
export const situacoes={
  piso:['Floor flickering as you walk','decal','corrigir'],
  floresta:['Stuttering in a dense forest','instancia','otimizar'],
  pulo:['Jump with a consistent response','deslocamento'],
  tiros:['Shots that leave impact marks','decal'],
  camera:['Camera that follows the player','quaternion'],
  setores:['Loading by sectors','clipmap'],
  patrulha:['Guard that investigates noises','culling'],
  matsynth:['Matsynth materials','pbr'],
  checkpoint:['Saving and resuming the game','wfc'],
  'data-locality':['Pack hot data into SoA arrays for CPU cache','instancia','otimizar'],
  'spatial-partition':['2D/3D spatial index (grid, quadtree or BVH)','culling','otimizar'],
  'dirty-flag':['Skip redundant per-frame work with Dirty Flag','culling','otimizar'],
  'double-buffer':['Atomic tear-free swap with Double Buffer','sombra','adicionar'],
  'event-queue':['Prioritized frame-budgeted Event Queue','lod','otimizar'],
  alocadores:['Cut GC churn and fragmentation with pools','particulas','otimizar'],
  'texturas-gpu':['Hardware-compressed GPU textures (ASTC/KTX2)','splat','otimizar'],
  'job-system':['Split chunk generation and decode into parallel jobs','clipmap','otimizar'],
  handles:['Safe generational Handles for streamed worlds','clipmap','corrigir'],
  desacoplar:['Decouple entities with Component, Type Object & FSM','gramatica','adicionar'],
  'ux-hud':['Diegetic/spatial HUD, menu focus & UFOV','blur','adicionar'],
  acessibilidade:['WCAG contrast, captions, remapping & colorblind safety','cor','adicionar'],
  'elegancia-regras':['Core mechanism, real decisions & input randomness','wfc','otimizar'],
  'dialogo-arvore':['Hub-and-Spoke dialogue tree, barks & criteria rules','gramatica','adicionar'],
  'narrativa-ambiente':['Environmental storytelling through world & city props','interior','adicionar']
};
export const roteiros={};
function plano(id,grupo,alvo,adicionar,corrigir,otimizar,preservar,teste){
  roteiros[id]={grupo,alvo,adicionar,corrigir,otimizar,preservar,teste};
}

plano('ruido','mapa','continuous hills between map chunks',
  'Combine low-frequency noise for the valley with a smaller layer for the ridges.',
  'Reproduce the step at the border and check that both sides read the same global position and seed.',
  'Measure the generation time per chunk and remove the frequencies smaller than the mesh spacing.',
  'the position of the trails','generate two neighbors in reverse order and compare the edges');
plano('erosao','mapa','grooves that converge on the hillside',
  'Accumulate the runoff in a height map, remove sediment on the way down and deposit it where the current loses strength.',
  'If craters appear, record one pass of the water and limit the removal by the local height difference.',
  'Compare the preparation time at two resolutions and store the finished relief when the terrain is fixed.',
  'the passages and the riverbed','follow a groove to its outlet and cross the bank with collision turned on');
plano('wfc','mapa','connected rooms with aligned doors',
  'Define the allowed connections, propagate constraints and reserve a route between entrance and exit.',
  'Save the seed of the room that ran out of options and go back to the last valid choice with a limit on attempts.',
  'Count the backtracks and precompute valid neighbors per tile and orientation.',
  'the keys and the order of progression','validate the route on several maps and repeat the first seed that failed');
plano('splat','material','moss in the cracks and rock on the open faces',
  'Blend the layers with a cavity mask and break up the transition with fine noise.',
  'Isolate the mask channels and normalize the weights if black bands appear in the blend.',
  'Count the texture reads and compare a distant version with layers already combined.',
  'the scale of the rock veins','bring the camera close to the border and check that the moss follows the crack');
plano('triplanar','material','a texture that does not stretch on vertical faces',
  'Project along the three axes and weight each view by the direction of the surface.',
  'Check the signs and orientation of each axis if the rock shows a seam on the diagonals.',
  'Compare the time of the triple blend with a simple projection in the almost flat areas.',
  'the grain size in meters','walk around the rock and compare ground, corner and wall');
plano('instancia','objetos','many copies of a tree with variation in size',
  'Share the mesh and the material per group and store position, scale and color per copy.',
  'If the batch disappears when you turn, draw the bounds of the set and include the extent of the treetops.',
  'Compare draw calls with GPU time using groups per sector and a single batch.',
  'the solid trunks and the current layout','cross a clearing looking back and check the count of visible trees');
plano('lod','objetos','a stable silhouette as you move away from the trees',
  'Choose simplified versions by the projected size of the treetop and align the pivots.',
  'Handle the oscillation between two levels with different thresholds on the way in and on the way out.',
  'Measure triangles and frame time by distance before switching models earlier.',
  'the collision and the width of the treetop','move forward and back slowly at the exact switching distance');
plano('clipmap','mapa','detailed terrain around the player',
  'Arrange meshes in rings of increasing spacing and connect the edges between resolutions.',
  'If gaps appear, snap the center to the grid and check the sampling where the rings meet.',
  'Measure the height transfer while walking and update only the strips that came into view.',
  'the global position of the trees','cross a boundary diagonally and then test a teleport');
plano('culling','objetos','objects that stay visible as you go through a door',
  'Discard volumes outside the field of view and test occlusion by large opaque walls.',
  'Isolate the early disappearance by turning off each kind of culling and review the bounds of animated models.',
  'Compare the CPU query time and the GPU drawing time with the door open and closed.',
  'the logic of enemies off screen','peek around both corners and check that every object comes back');
plano('impostor','objetos','distant trees with the silhouette of the nearby ones',
  'Capture the treetop from several angles and choose the closest view for the distant card.',
  'If the treetop turns in jumps, check the pivot, the order of the views and the transition between angles.',
  'Compare the memory of the image sheet and the transparent area drawn when you reduce views or margins.',
  'the perceived height and shadow','walk in a circle at the transition from model to card');
plano('interior','material','apparent depth behind the windows',
  'Intersect the view direction with one virtual room per window and use the face it hits to read the interior.',
  'If the room slides, recompute the direction in facade space and check the bounds of each window.',
  'Compare the cost of the virtual room with a flat texture on windows that cover few pixels.',
  'the frames and the real openings','walk sideways along the facade and see the side wall come into view');
plano('normal','material','pores in the rock that respond to light',
  'Read the normals as data and transform the directions to the space used by the lighting.',
  'Light it from the side to tell an inverted green channel from wrong tangents at a seam.',
  'Compare memory and shimmer in motion when you reduce the map used on distant objects.',
  'the silhouette of the rock','turn a grazing light and look at both sides of the seam');
plano('parallax','material','apparent depth between the bricks',
  'Shift the texture read by the height and the camera direction in surface space.',
  'If the grout sticks out, check the direction of the height and limit the shift at grazing angles.',
  'Vary the number of steps by distance and compare the GPU time on the wall in perspective.',
  'the edges of the wall','walk along the wall and look at the bottom of the grout');
plano('decal','material','impact marks attached to the right wall',
  'Project the mark oriented by the contact normal and limit the volume to the wall that was hit.',
  'If the mark crosses the corner, isolate the receivers and reduce the projection depth.',
  'Count the active marks and recycle the oldest ones out of view before shortening the life of the recent ones.',
  'the color of the surrounding material','hit a thin corner and examine the back');
plano('pbr','material','polished gold next to matte wood',
  'Separate color, roughness and metalness and give the gold an environment to reflect.',
  'If the gold turns black, check the environment first and then the linear read of the property maps.',
  'Compare the memory and the reads when you pack compatible data maps into separate channels.',
  'the camera exposure','turn both objects under the same sky and compare the reflection');
plano('sss','material','soft light on the thin edge of the ear',
  'Use thickness to limit how much of the backlight passes through the tissue.',
  'If the face looks like wax, check the scattering scale and remove the effect from the eyes and hair.',
  'Compare the GPU time of the close-up detail with a simple transmission on the distant character.',
  'the contrast of the eyes','move the light from back to front and watch the nose and ears');
plano('toon','material','readable shadow bands on the character',
  'Convert diffuse light into bands and reserve a distinct value for the main shadow.',
  'If the band flickers on the cheek, examine the normals and smooth only the switching threshold.',
  'Compare the cost of a small ramp with computing several thresholds per light.',
  'the palette and the expression','turn the face slowly and check how it reads at thumbnail size');
plano('ibl','luz','sky reflections that make sense on the metal',
  'Prepare the environment for diffuse light and for reflections at different roughness values.',
  'If the highlight comes from the wrong side, align the rotation and exposure of the capture with the visible sky.',
  'Measure memory and update cost when you reduce the resolution of distant captures.',
  'the direction of the sunlight','compare a polished sphere and a matte one under two sky rotations');
plano('gi','luz','light bounced from the colored wall onto the floor',
  'Use the indirect lighting available in the project and separate fixed geometry from moving characters.',
  'Isolate leaks in the corner by checking the wall thickness and the position of the indirect samples.',
  'Compare GPU time and memory when you bake the static part of the light instead of recomputing it.',
  'how the direct shadow reads','turn off the light and check what stays baked in the corner');
plano('ao','luz','visible contact between boxes and floor',
  'Dim the ambient light where surfaces meet, with a radius that suits the box.',
  'Look for a second application of occlusion if the gaps turn black even under direct light.',
  'Compare GPU time and contact definition with occlusion at a lower resolution.',
  'the brightness of the open faces','raise the box and watch the contact shadow shrink');
plano('sombra','luz','a soft edge on the shadow of the railing',
  'Filter neighboring depth comparisons in the shadow map with a fixed radius.',
  'If the shadow detaches from the ground, adjust the bias to the scale of the scene and check for blotches on the surface.',
  'Compare cost and jagged edges when you limit the distance of the detailed shadows.',
  'the contact between the feet and the ground','walk close to the railing and watch the pattern of the bars on the ground');
plano('fresnel','material','a stronger reflection at grazing angles',
  'Modulate the reflected share by the orientation of the surface relative to the camera.',
  'If the outline takes over the whole face, check the space and direction of the view and normal vectors.',
  'Compare the cost of the angle calculation with that of the reflection reads before simplifying the material.',
  'the color seen head on','tilt the camera until it almost touches the surface');
plano('reflexo','luz','a cabin reflection aligned with the shore',
  'Mirror the camera on the water plane and clip the geometry left on the wrong side.',
  'If the bottom appears above the shore, check the clipping plane with the ripples turned off.',
  'Measure the second draw of the scene and remove small objects from the capture before lowering its resolution.',
  'the transparency and the river current','slide the camera parallel to the shore and follow the reflected base');
plano('causticas','material','moving nets of light on the bottom of the lake',
  'Project the animated pattern onto the underwater rocks and dim it with depth.',
  'If the lines follow the camera or the fish, anchor the projection to the lake and isolate the receivers.',
  'Compare the cost of the animated pattern with a short precomputed sequence over the same area.',
  'the swimming of the koi','pause the fish and check that the light keeps crossing the bottom');
plano('neblina','luz','fog with depth in the woods',
  'Distribute density near the ground and integrate light and attenuation along the view.',
  'If there is banding in the air, isolate the sample spacing and the reuse of previous frames.',
  'Compare cost and definition when you shorten the detailed volume and use haze far away.',
  'the silhouette of the enemies','walk from the clearing to the dense part looking toward the sun');
plano('raios','luz','sunbeams through the gaps in the roof',
  'Use the opening between the boards to limit the light scattered in the air.',
  'If the beam passes through the wood, check the volume shadows and the clipping of the obstacles.',
  'Compare the time of the pass at two resolutions and see how much the narrow beams lose.',
  'the exposure of the interior','cover one gap and see whether only that beam disappears');
plano('rayleigh','luz','mountains that turn blue with distance',
  'Vary the atmospheric scattering with the path of the light and the height of the sun.',
  'If the foreground turns blue, separate the contribution of the air from the global color correction and check the distance unit.',
  'Compare the per-pixel calculation with a lookup table and measure the cost of updating the sky.',
  'the colors of the character','compare two hills at different distances at noon and at sunset');
plano('particulas','objetos','petals that fall and spin at varied rhythms',
  'Distribute spawns in the treetop and vary rotation, duration and falling speed per particle.',
  'If the set vanishes at the edge of the screen, check the emitter bounds until the last petal touches the ground.',
  'Measure the overlapping transparent area and reduce empty margins before cutting the amount.',
  'the sunbeams and the current wind','look up from under the treetop and walk through the falling petals');
plano('bloom','tela','a diffuse glow around the lantern',
  'Isolate high intensities and spread the light at progressive scales before the output to the screen.',
  'If the white wall glows too, check the exposure and the point where the values were clamped.',
  'Measure the cost per blur level and remove what barely changes the halo.',
  'the text outlines and the color of the lamp','turn off only the glow and confirm that the core stays lit');
plano('aces','tela','detail in both the bright window and the dark interior',
  'Apply the available tone conversion only once, at the output of the high dynamic range scene.',
  'If the scene loses contrast, look for duplicate conversions and check the order of exposure and output.',
  'Look for redundant output passes and compare time and color after combining the compatible ones.',
  'the interface colors','compare a grayscale ramp and the window frame with the exposure locked');
plano('aa','tela','stable edges on the fence while walking',
  'Isolate mesh outlines and texture detail before choosing the available smoothing.',
  'If the fence leaves a trail, inspect the motion vectors and discard invalid history on camera cuts.',
  'Compare the available modes at the same resolution and record GPU time and target memory.',
  'the sharpness of the crosshair','move sideways past the fence and stop suddenly');
plano('quaternion','logica','a short, continuous turn when aiming',
  'Interpolate unit orientations along the short arc and control the progress by elapsed time.',
  'Isolate the jump when crossing zero degrees and check the order of local and global rotations.',
  'Record the cost of the grouped updates and skip recomputing targets that are still and already aligned.',
  'the aiming sensitivity','aim from 359 to 1 degree and test a full turn as well');

plano('raiz','material','the base of the grass blended into the hillside',
  'Darken the foot of each blade with a height weight and bring the soil color closer to the base.',
  'If the tip darkens, view the weight on the mesh and invert the range only where needed.',
  'Compare the cost of the height texture with weights stored in the blade vertices.',
  'the color of the tips and the wind','examine the joint with the terrain from the front and from above');
plano('variacao','material','roof tiles and leaves with close tones and no obvious repetition',
  'Derive a stable variation per piece and reserve the dry tones for small groups.',
  'If the color flickers, replace the transient index with a persistent key for the piece.',
  'Compare draw calls before and after passing color per instance in the shared material.',
  'the palette and how the shapes read','move the camera away and return to the same piece after reloading the sector');
plano('vento','material','gusts that cross the grass while the roots stay fixed',
  'Give the base zero weight and increase it up to the tip. Use the position of the clump in the world to delay the wave along the hillside.',
  'If the foot slips, paint the weight in gray and check the displacement at the base. If everything sways together, review the phase by position.',
  'Measure the cost per vertex in the densest stretch and simplify distant oscillations while keeping the main wave.',
  'the position of the roots, the color and the shadows','pause at the maximum bend and follow the gust from one clump to the next');
plano('dispersao','mapa','bushes gathered off the road',
  'Choose positions with a density mask, a minimum distance and a slope limit. Separate that choice from the drawing of the copies.',
  'If plants grow on the road, check the space of the mask and the margin around the edges.',
  'Measure the time to choose points per sector and reuse positions when the surface does not change.',
  'the clear trail and the seed','travel the road in both directions and reload a bend');
plano('recorte','material','leaves with sky visible between the tips',
  'Discard the fragments outside the leaf using the alpha channel and apply the same cutout to the shadow.',
  'If the leaf vanishes from afar, inspect the coverage in the smaller texture levels and the cutoff threshold.',
  'Measure the overlap in the treetop and trim empty areas of the card before reducing the number of leaves.',
  'the pierced shadow and the back of the leaves','look at it against the sky and move back to the last change of detail');
plano('deslocamento','material','cracks that change the profile of the rock',
  'Distribute vertices in the cracks and displace by height along the normal. Recompute the lighting of the new shape.',
  'If the rock splits at the joint, check the samples and positions on the shared edges.',
  'Compare triangles and GPU time with real relief up close and a normal map far away.',
  'the fit of the rocks and the walkable area','look at the silhouette from the side and test the collision with the player');
plano('desgaste','material','chipped paint with exposed material at the corners',
  'Weight the wear by contact and moisture and reveal the wood or metal underneath with its own roughness.',
  'If the rust shines like polished metal, view the metalness mask and separate oxide from bare metal.',
  'Compare the cost of the dynamic layers with a baked mask on pieces that do not move.',
  'the paint in the protected areas','turn a light over a chip and look at the edge of the paint');
plano('vidro','material','a phone visible through the glass with a side reflection',
  'Combine transmission and reflection by viewing angle and handle the draw order of the panes.',
  'If the phone disappears behind two panes, isolate each layer and check the depth and order of the transparent surfaces.',
  'Compare the cost of the overlapping layers with a simple approximation for distant shop windows.',
  'how the keypad reads and the frames','look at it head on and at a grazing angle from both sides');
plano('veios','material','continuous grain along the plank',
  'Deform elongated bands with smooth noise in the local coordinates of each piece.',
  'If the wood slides, check the projection during rotation and fix the pattern to the object.',
  'Compare computing the noise with a pregenerated texture and measure the extra memory.',
  'the direction of the cut and the knots','turn a plank and bring the camera close to a joint');
plano('nuvens','luz','clouds with shaded areas and bright edges',
  'Model large masses before the details and modulate the light by the thickness it crosses.',
  'If the sky boils, freeze the wind and isolate the sampling changes between frames.',
  'Compare cost and stability with fewer samples in the almost empty stretches of sky.',
  'the horizon and the direction of the sun','follow a cloud edge as you turn the camera');
plano('bruma','luz','separation between near and distant hills',
  'Bring the color of the distant scenery closer to the horizon color according to the viewing distance.',
  'If the foreground looks milky, check the distance scale and the sum with the local fog.',
  'Measure the cost of a simple band of haze in place of the distant volume.',
  'the contrast of the nearby character','frame three hillsides and move forward to the second one');
plano('foco','tela','a sharp phone in front of the blurred road',
  'Fix the focus distance on the phone and modulate the blur by the distance to that plane.',
  'If the background leaks onto the cord, separate the near and far samples at the edge of the object.',
  'Measure the pass while reducing the maximum radius before lowering the resolution of the blurred areas.',
  'the subtitles and the phone display','bring the camera closer and check the transition at the outline of the handset');
plano('blur','tela','a softened background when the inventory opens',
  'Blur a capture of the scene before drawing the menu items.',
  'If the text blurs, check the order of the layers. If the edge darkens, review the reads outside the image.',
  'Measure the difference between two passes, one per axis, and a two-dimensional filter of equivalent width.',
  'the sharpness of the icons and the current pause','open and close the inventory while moving and compare the corners of the screen');
plano('halation','tela','a warm, narrow edge next to the bright areas',
  'Isolate the highlights and return a small reddish portion to the high-contrast edges.',
  'If the whole frame turns red, look at the mask without the diffuse glow and restrict the band to the outline.',
  'Compare time and halo width when the highlight extraction is shared with bloom.',
  'the blacks far from the source','toggle the effect on a white sign over a dark background');
plano('flare','tela','lens reflections aligned with the sun',
  'Place secondary images on the axis between the source and the center of the screen and modulate them by the visibility of the source.',
  'If the reflection shows through the wall, check the occlusion and the transition as it leaves the screen.',
  'Compare the cost of a few localized reflections with searching for bright points across the whole screen.',
  'how the crosshair reads','move the sun behind a pole and then out of the frame');
plano('cor','tela','a warm late afternoon with shadows you can still read',
  'With a fixed exposure, adjust the contrast first and then the light and shadow colors separately.',
  'If the face turns orange, check the color table input with a neutral table and review the saturation.',
  'Measure the cost of applying several corrections or one combined table and compare gradients.',
  'the danger signs and the menu colors','compare skin, sky and shadow with the correction on and off');
plano('grao','tela','subtle grain in the smooth areas of the image',
  'Vary the grain in screen coordinates and control its strength by brightness before drawing the interface.',
  'If a repeated weave appears, examine the size of the pattern and how it changes between frames.',
  'Compare the cost of computed noise with a small texture and check the repetition in full screen.',
  'the legibility of the text','pause on a gradient sky and move the camera again');
plano('emissao','luz','a lit lantern with visible light on the floor',
  'Make the paper emit and test the indirect contribution before adding a local light for the floor.',
  'If only the paper lights up, turn off bloom and check which sources actually light the floor.',
  'Measure the cost of the nearby lights and keep only the lit material on distant lanterns when the difference cannot be noticed.',
  'the exposure and the details of the paper','turn off the lantern and compare the floor without moving the camera');
plano('bioluz','material','a glowing trail that fades behind the hull',
  'Record the passage of the hull on the surface and gradually reduce the emission at the older points.',
  'If the band follows the whole boat, store the positions in world space and reset the trail on teleport.',
  'Measure memory and time when you limit the updated area to the surroundings of the boat.',
  'the reflection of the water and the boat controls','make a turn, stop and wait for the last stretch to fade');
plano('colonizacao','mapa','branches that fill the treetop without covering the window',
  'Distribute attraction points in the allowed volume and extend nearby branches until the points they reach are used up.',
  'If the trunk stops early, show the points without a neighbor and check the attraction radius before creating more branches.',
  'Count the proximity queries and compare the time of the full search with a spatial division of the points.',
  'the window opening and the base of the trunk','look through the window after generating the treetop with different seeds');
plano('fractal','mapa','a tree with forks that get thinner and thinner',
  'Repeat the splitting rule with decreasing length and thickness and impose a maximum depth.',
  'If the children come loose, view the tip of the parent branch and check the local transform of each fork.',
  'Count the branches per level and stop subdividing when the projected detail no longer shows.',
  'the first forks and the silhouette','compare the tree up close and from the other side of the river');
plano('gramatica','mapa','a facade that accepts different widths',
  'Divide the facade into base, floors and roof. Fill it with whole modules and distribute the leftover space at the margins.',
  'If a window cuts into the corner, show the bounds of each module and reserve a minimum width for the column.',
  'Measure the rebuild time and regenerate only the modules affected by the edit.',
  'the usable door and the alignment of the roof tiles','apply the rule to a narrow facade and to another with an odd width');
plano('refracao','material','rocks seen through the ripples of the lake',
  'Shift the read of the underwater scene by the slope of the surface and limit the shift near the shore.',
  'If the character on the shore leaks into the water, compare depths before accepting the shifted sample.',
  'Measure the cost of the color copy and reuse a compatible capture that is already available.',
  'the sky reflection and the silhouette of the shore','point the camera down and follow a rock to the edge');
plano('carpas','material','koi with a flexible tail and a stable head',
  'Separate the path of the fish from the wave that grows toward the tail. Vary the phase per fish.',
  'If the head swings too much, show the weight along the body and check the local orientation of the mesh.',
  'Compare the update time per fish with deforming the copies on the graphics processor.',
  'the caustics and the path through the lake','pause the light on the bottom and follow the school through a turn');
plano('pcss','luz','a shadow that is firm at the contact and soft far from the pole',
  'Estimate the distance to the blocker and use it to vary the radius of the shadow filter.',
  'If the soft band stays constant, show the blocker that was found and check the depth units.',
  'Compare the blocker search with the fixed filter and limit the samples where the penumbra is small.',
  'the direction of the sun and the shadow of the wires','compare the base and the tip of the shadow under the same light');
plano('gtao','luz','soft contact in the gaps between rocks',
  'Estimate horizons along image directions from the depth and limit the radius to the scale of the rocks.',
  'If the silhouette gets a dark band, check the depth jumps and the filter at the edges.',
  'Compare time, noise and trails with fewer search directions and keep the same contact scale.',
  'the areas exposed to direct light','move the camera slowly until the gap goes out of view');
plano('fluxo','material','foam that goes around the rock and continues downriver',
  'Read the two direction components of the flow map and alternate two shift phases to avoid stretching the foam.',
  'If the current returns in jumps, apply a test grid and check the neutral point of the map and the blend between phases.',
  'Compare the cost of the double read with a simple current in the distant stretches.',
  'the reflection and the geometry of the shore','isolate the foam and follow two full cycles next to the rock');

plano('matsynth','material','a Matsynth floor with deep joints and rain reflections at the low points',
  'Prepare two 2 m sets outside the game, seed 17, wet 0 and 0.75. Switch dry and wet together in color, normal and roughness. Record the recipe and the revision. Keep the UV scale.',
  'Freeze the camera and switch between color, normal and roughness. Compare them with the height before fixing raised joints, a matte reflection on the water or a visible seam. Check that the three maps use the same seed and repeat.',
  'Compare 512 and 256 px per tile with mips and the target compression. Separate generation time, bytes transferred, peak memory and drawing cost. Load the wet variant on demand without freezing the first switch. Drop the height map if it is not sampled.',
  'the collision, the outline of the floor and the reference lighting',
  'turn the light and cross four tiles at 0.5, 2 and 8 m. Look for shimmer, jumps at the joints and stones that change place when it rains');
const canais={
  atual:'Use albedo in sRGB, linear data and an OpenGL +Y tangent normal adapted to the engine. Stone has zero metalness.',
  three:'In MeshStandardMaterial, use map in SRGBColorSpace, normalMap +Y and roughnessMap (G) without color conversion. Use roughness 1 and metalness 0.',
  unreal:'Connect Base Color in sRGB, linear Roughness and Metallic 0. Import nor_gl as Normalmap and invert the green only once for DirectX.',
  unity:'If you use URP Lit with Metallic Alpha, use Base Map in sRGB, Normal Map +Y and a linear mask with R zero and A equal to 1 minus the roughness. Check the pipeline before packing.',
  godot:'In StandardMaterial3D, use Albedo in sRGB, Normal Map +Y, linear Roughness and Metallic zero. In ORMMaterial3D, reserve G for roughness and B for metalness.'
};
plano('piso','material','a stable floor that does not flicker as you walk',
  'Prepare a test strip with floor, painted mark and detailed texture. Include removable diagnostic controls for each layer.',
  'Hide the mark and look for overlapping surfaces (z-fighting). If the shimmer persists, try a flat color and compare mipmaps and filtering from afar. Fix the isolated cause before changing the camera.',
  'Compare the cost of building the mark into the material with drawing it on top. Check the mipmap memory and the stability in motion.',
  'the markings, the collision height and the camera range','record the same walk at a grazing view, up close and from afar, and stop on the mark');
plano('floresta','objetos','a walk through the dense forest without stutters',
  'Create a strip of forest by sectors with repeatable scattering, tree instances and levels of detail by distance.',
  'Separate the spike on first entry from continuous slowness. Isolate loading, collisions, shadows and transparent leaves one variable at a time.',
  'Compare CPU and GPU while repeating the trail. If the cost is in the draw calls, group copies by sector. If it is in the pixels, reduce leaf overlap. If only the entry stutters, look into loading and material preparation.',
  'the apparent density, the clear trail and the trunk collisions','cross the woods right after opening the game and again with the assets already loaded, including a quick turn');
plano('pulo','logica','a jump that responds to input near the edge',
  'Keep the input until the next physics step, accept a short window after leaving the ground and consume the command only once.',
  'Record contact, input and impulse per step. Fix commands that are lost or applied again during the fall.',
  'Measure the ground queries per step and reuse valid physics contacts without missing the moment of landing.',
  'the jump height, the moving platforms and the current controls','jump before and after the edge at two drawing rates and confirm that holding the command does not repeat the jump');
plano('tiros','logica','fast shots that leave one mark per impact',
  'Query the segment traveled between two steps, ignore the shooter and reuse the impact objects with a limited reserve.',
  'Record the target and step of each hit. Avoid double damage and clear the previous state when recycling a shot.',
  'Measure allocations during bursts and size the reserve by the observed peak. When it runs out, drop only the cosmetic effect.',
  'the damage, the fire rate and the team of the shooter','shoot at a thin wall, exhaust the reserve and check the hits even without free marks');
plano('camera','logica','a camera that follows the player without jerks',
  'Follow the interpolated pose and smooth the rotation by elapsed time. Reset the tracking on teleport.',
  'Compare the physics moment with the camera moment and look for a second update that overwrites the interpolated pose.',
  'Measure obstruction queries and repeated updates per frame before lowering the frequency.',
  'manual control and the distance from walls','run in a zigzag, go through a door and respawn at the saved point');
plano('setores','mapa','entry into the next sector without freezing the game',
  'Load the neighbors ahead of time and activate each chunk when its meshes and collisions are ready. Cancel or discard outdated results.',
  'Mark the start of the read, the creation of objects and the upload to the GPU to find the spike during the crossing.',
  'Measure peak memory and activation time. Spread the creation over frames and release distant sectors that are not in use.',
  'the progress and the shared assets','cross a boundary, go back before loading ends and try again with a slow read');
plano('patrulha','logica','a guard who investigates the noise and returns to the patrol',
  'Create patrol, investigation and return states. Project the target onto the walkable area and use a sight query before the chase.',
  'Record the transitions and handle an unreachable clue by returning to a valid point, without recomputing the route every frame.',
  'Measure routes and queries per guard. Spread out distant checks without delaying the alert of the guards nearby.',
  'the obstacles, the perception range and the priority of the chase','make a noise behind a wall, cross the bridge and get out of sight');
plano('checkpoint','logica','a safe return to the last saved point',
  'Store version, region, valid position and persistent changes. Validate the new save before replacing the previous one.',
  'If the player falls when loading, wait for the sector collision and validate the return point. Handle an invalid file without overwriting the original.',
  'Measure the size and time of the save and record only the changes needed to rebuild the sector.',
  'old saves and the items already collected','save after opening a chest, restart and load twice. Simulate a failure only on a test copy');

plano('data-locality','objetos','contiguous hot data in flat SoA arrays',
  'Separate fields read every frame (position, radius, visibility) into contiguous TypedArrays or flat arrays separate from cold metadata.',
  'Check index sync after swap-and-pop removals and ensure no stale reference points to the swapped element.',
  'Measure CPU time of the culling or update loop and GC pauses before and after removing micro-allocations and scattered objects.',
  'visual output, draw ordering and existing tests','walk the densest stretch of the map comparing median, p95 and heap snapshots');
plano('spatial-partition','objetos','fast spatial queries via 2D grid, quadtree or BVH',
  'Index static or moving objects by spatial cell and visit only cells inside the frustum or crossed by the ray (2D DDA).',
  'Check objects near cell borders and bounds expanded for wind or lean so nothing vanishes or stops being pickable.',
  'Compare culling and raycast time after doubling map area; street-level CPU cost per frame should stay nearly flat.',
  'picking accuracy, shadows and collisions','test clicks at sector corners and walk 10 blocks measuring CPU ms per frame');
plano('dirty-flag','objetos','on-demand recomputation only when inputs change',
  'Add a dirty flag or version counter to primary state (camera, lot, transform) and reuse the derived list while clean.',
  'Audit every mutation path (edits, teleports, resizes) that forgot to mark dirty and left stale visuals behind.',
  'Measure CPU time with a still camera and short turns; frustum culling, batch sorting and static map rebuilds should drop near zero.',
  'immediate response when moving the camera or editing an object','stand still 3 seconds, turn slowly and jump to a new spot checking every frame');
plano('double-buffer','luz','atomic swap between displayed and staging buffers',
  'Keep one buffer read-only for display while filling the next across several frames, flipping references only when complete.',
  'Ensure the staging buffer is fully cleared or rebuilt before swap and that cancellations never expose half-written data.',
  'Measure the extra memory of the second buffer and slice writes under a strict triangle or byte cap per frame.',
  'flicker-free visual continuity during transitions','walk continuously while the map or buffer updates and inspect frame by frame');
plano('event-queue','logica','a prioritized ring-buffer queue under a frame budget',
  'Push requests into a fixed ring buffer, drain only up to the per-frame time/byte budget and coalesce duplicate requests.',
  'Cancel stale entries when the camera leaves a zone and guard against overflow by dropping cosmetic items first.',
  'Measure frame-time spikes and GPU bytes uploaded during simultaneous chunk arrivals or sound bursts.',
  'causal order of critical events and immediate input response','trigger a burst of events or jump across sectors checking p95 and zero leaks');
plano('alocadores','logica','predictable memory with Object Pools and scratch buffers',
  'Preallocate fixed pools with O(1) free lists for recurring items and single-frame scratch buffers for temporary per-frame work.',
  'Reset every field when returning a slot to the pool and release transient CPU buffers right after GPU upload.',
  'Compare peak heap, uncollected garbage after 15 minutes and GC pause counts before and after removing string keys and per-frame allocations.',
  'behavior when pool capacity is reached','walk a long loop revisiting the same sectors and confirm memory flattens');
plano('texturas-gpu','material','hardware-compressed textures (ASTC/KTX2) loaded by proximity',
  'Condition textures at build time into native block formats (ASTC 4x4 on iOS/WebKit, BC7/ETC2 fallback), separating sRGB albedo from linear data maps.',
  'Inspect normal, roughness and class masks for block artifacts or inverted color space after compression.',
  'Measure texture VRAM, mobile bandwidth and download time while loading detailed surfaces only near the camera.',
  'close-up sharpness and accurate normal/mask reads','compare VRAM, startup time and close-up captures side by side on a real device');
plano('job-system','mapa','parallel chunk generation and decoding with zero-copy transfers',
  'Split work into self-contained per-sector jobs, run on a lean pool (1 lean worker on phones) and return TypedArrays via zero-copy Transferables.',
  'Tag every job with a generation/seed ID to discard late replies after a scene reset or teleport.',
  'Measure time to first frame, simultaneous peak RAM (page + workers) and main-thread time during traversal.',
  'world determinism regardless of worker completion order','test with 1 worker, 4 workers and no workers and compare outputs byte for byte');
plano('handles','logica','safe generational Handles (index + generation) in streamed sectors',
  'Replace raw pointers or array indices with a compact Handle packing table index and generation counter checked on every lookup.',
  'Unload and reload a sector while an old reference is still held and verify a safe null return instead of hitting a different object.',
  'Measure O(1) lookup cost in the dense table and verify free-list slot recycling with zero leaks.',
  'exact identity of every picked or selected object','unload, reload in a different order and tap the same objects confirming exact identity');
plano('desacoplar','logica','modular entities with Component, Type Object and FSM',
  'Split orthogonal domains into components, move families/species into Type Object tables and drive transitions through an FSM with onEnter/onExit.',
  'Remove conflicting boolean flags and hidden Singletons by passing dependencies explicitly for isolated tests and clean reloads.',
  'Group updates by domain in Batched Updates to preserve CPU cache locality alongside clean decoupling.',
  'all current behaviors and easy data-only expansion','add one new family purely in data and reload the scene twice with zero leaked state');
plano('ux-hud','tela','clear HUD, consistent gamepad/keyboard focus and visual hierarchy (UFOV)',
  'Classify every HUD element (diegetic, spatial, meta or non-diegetic), anchor critical alerts inside the useful field of view (UFOV) and centralize navigation in a Focus Manager.',
  'Fix lost focus when closing modals, safe-zone clipping across 16:9/ultrawide/mobile screens and indicators placed outside the player attention cone.',
  'Batch HUD widgets into a shared atlas, refresh bars only on dirty flags and hide idle widgets outside combat to lower overdraw and cognitive load.',
  'readability in motion and instant gamepad, keyboard and touch access','navigate every menu with D-pad/keyboard only and inspect safe zones on 16:9, 21:9 and portrait phones');
plano('acessibilidade','tela','accessible UI with WCAG contrast, captions, remapping and colorblind-safe signals',
  'Enforce at least 4.5:1 contrast for text and 3:1 for icons, pair every color cue with a shape or pattern, add text scaling, backed captions and full input remapping.',
  'Inspect the scene under protanopia, deuteranopia and grayscale filters to fix color-only cues or small labels missing contrast backdrops.',
  'Drive colorblind filters and text scaling via lightweight tokens or uniforms without duplicating layouts or allocating extra materials per frame.',
  'art direction, HUD crispness and input latency','run grayscale and colorblind checks, verify captions over bright skies and remap primary actions');
plano('elegancia-regras','logica','lean rules around one core mechanism with meaningful decisions and input randomness',
  'Define one high-leverage core mechanism, replace output randomness (post-choice dice rolls) with input randomness (visible state before choosing) and cut secondary rules.',
  'Audit dominant strategies, degenerate loops or solvable puzzle traps and tune costs/constraints until at least two distinct playstyles compete.',
  'Measure decision depth per rule (elegance = emergent complexity / rule count), delete edge-case rules and teach mechanics through level-1 affordances instead of text walls.',
  'clarity of the core goal and fair player agency','play 10 quick runs trying to force one strategy and watch a new player start without a manual');
plano('dialogo-arvore','logica','Hub-and-Spoke dialogue trees, context-aware barks and localizable string IDs',
  'Store dialogue graphs as data with stable string IDs (zero hardcoded text), use Hub-and-Spoke structure with state memory and drive barks via criteria rules and cooldowns.',
  'Fix dead-end nodes, rapid bark repetition and lines too long to read in combat; validate state flags and missing-locale fallbacks.',
  'Evaluate bark rules in batches with category cooldowns and index lines by event/speaker for O(1) lookup without per-frame string allocations.',
  'each character distinct voice and tight sync between captions, voice audio and world state','play through multiple branches, trigger 5 rapid events to verify cooldowns and expand text by 35% for localization checks');
plano('narrativa-ambiente','mapa','layered environmental storytelling (architecture, wear cues and micro-vignettes)',
  'Stage the level in three narrative layers — macro (architecture/layout), meso (wear, signage and usage) and micro (left-behind props and vignettes) — tied to the district history.',
  'Fix scale contradictions, spotless textures in abandoned zones and unmotivated decorative props that break neighborhood believability.',
  'Reuse storytelling props via instancing/flyweight with per-instance tint and concentrate micro details along player sightlines while keeping clean silhouettes afar.',
  'navigation sightlines, clean collision and sector draw-call budgets','walk the area with all dialogue and HUD muted and ask a tester to describe who lived there and what happened');

// Guidance per engine, in this order: world, objects, surface, light, image and gameplay.
const ferramentas={
  atual:['the scenery generator','the object drawing system','the materials','the light setup','the camera effects chain','the simulation components'],
  godot:['the terrain scenes and resources','the scene nodes and the rendering monitor','the mesh materials and shaders','the environment and lights in the editor','the camera environment and the active renderer','the scene nodes and signals, separating physics from drawing'],
  unity:['the prefabs and the map data','the renderers and the Frame Debugger','the materials of the active render pipeline','the lights and lighting data of the scene','the camera passes of the active pipeline','the components and the update order of physics and image'],
  unreal:['the level actors and the generation rules','the mesh components and the drawing statistics','the material graph and its instances','the level lights and the lighting mode','the post-process volume and the camera','the actor components and events in Blueprint or C++'],
  three:['the geometry generation and the scene graph','the scene graph and the renderer statistics','the mesh material and the chosen renderer','the lights and environment of the scene','the chain of passes and the output conversion','the animation loop and the logic or physics layer of the project']
};
const conferir={
  atual:'Test on the target hardware.',
  android:'Use an Android device and check the stability after it warms up.',
  ios:'Check touch and frame time on an iOS or iPadOS device.',
  web:'Use the real resolution of the page and check again after switching tabs.',
  pc:'Fix the resolution and the graphics profile on the PC during the comparison.'
};
export function compor(id,modo,engine,plataforma,cena=''){
  const r=roteiros[id];
  const onde=ferramentas[engine][['mapa','objetos','material','luz','tela','logica'].indexOf(r.grupo)];
  const acao={adicionar:'Implement',corrigir:'Reproduce the defect before fixing it. I want',otimizar:'Optimize to get'}[modo];
  const prova=modo==='otimizar'
    ? 'Compare before and after on the same path and device. Report the median and the 95th percentile of the frame time in ms, and what got worse.'
    : modo==='corrigir'?'Show what caused the error and leave a test that failed before and passes after.'
    : 'Show how to turn the change on and off to compare it in the same scene.';
  return [
    acao+' '+r.alvo+' in the existing project. '+(cena.trim()?'Apply it here: '+cena.trim():'Use the current scene.'),
    engines[engine]+' · '+plataformas[plataforma]+'. Confirm the version and examine '+onde+' before editing. Reuse the existing structure.',
    r[modo]+(id==='matsynth'?' '+canais[engine]:'')+' Preserve '+r.preservar+'.',
    'To verify, '+r.teste+'. '+conferir[plataforma]+' '+prova+' If you cannot measure, say how to measure and mark the estimates.'
  ].join('\n\n');
}
