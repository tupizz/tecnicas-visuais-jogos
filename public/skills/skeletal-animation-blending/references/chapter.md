# Ch. 11: Animation Systems

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 543-646
- **Focus:** Motion
- **Skill:** `skeletal-animation-blending` (https://tecnicas-visuais-jogos.vercel.app/skills/skeletal-animation-blending/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Mampqi_BVZM?t=1139 (18:59–20:56, 1m 57s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-animacao

## Chapter summary

Covers character and articulated motion across 104 pages: morph targets, flat skeleton arrays, SQT poses, normalized phase time, LBS vs. Dual Quaternion skinning, Blending (Cross-Fade, 2D Delaunay, Masked & Additive), IK/Ragdolls, 48-bit compression, Root Motion and Action State Machines.

## Section map & key mechanics

### 11.1 — Animation methods as data compression

Compares cel, rigid hierarchical, **Morph Targets / Blend Shapes** (per-vertex interpolation — gold standard for facial expressions!) and skinned skeletal animation, highlighting Gregory’s core insight: every animation scheme compresses thousands of vertex paths into compact controls.

### 11.2-11.3 — Flat skeleton arrays, Bind Pose & SQT Poses

Stores joints in a **flat array sorted parent-before-child** (each joint holds `parentIndex` — linear cache-friendly traversal with zero recursion!). Distinguishes **Bind Pose (`B_j`)**, **Local Pose (`P_j` in SQT)** and **Global Pose (`G_j = G_parent · P_j`)**, noting non-uniform joint scale pitfalls.

### 11.4 — Clips, Fencepost Problem, Normalized Phase, Retargeting & Metachannels

Covers the **fencepost problem** in looping clips (last sample matches first), **Normalized Time / Phase `u ∈ [0, 1]`** (synchronizes walk and run cycles of different lengths so feet stay in step!), **Animation Retargeting** across proportions and **Metachannels** (triggering footsteps, VFX and hitbox windows).

### 11.5 — Skinning Math (LBS vs. Dual Quaternion Skinning)

Each vertex binds up to 4 joints (`Σ w_i = 1`). Skinning matrices precompute `K_j = M_j · B_j^-1` into the **Matrix Palette** sent to the Vertex Shader. Where **Linear Blend Skinning (LBS)** collapses volume on severe twists ("candy-wrapper artifact" at wrists/shoulders), **Dual Quaternion Skinning (DQS)** preserves volume cleanly.

### 11.6 — Animation Blending: Cross-Fade, 2D Delaunay, Masked & Additive

Contrasts **Smooth Cross-Fades** (both clips advance) vs. **Frozen Cross-Fades**; **1D & 2D triangular (Delaunay) Blend Spaces** for omnidirectional locomotion; **Partial-Skeleton Masked Blending** (per-joint weights: aim upper body while running lower body); and **Additive Blending (`D = S · R^-1`)** for fatigue, locomotion noise, **Aim/Look-At** and **overloading the time axis** (encoding aim left-to-right along clip time `t`!).

### 11.7 — Post-Processing: Procedural Overlays, Inverse Kinematics (IK) & Ragdolls

Post-blend adjustments: **2-bone analytic IK** and iterative solvers (CCD / FABRIK) for foot locking on slopes/stairs and hand registration on handles/weapons, procedural look-at overlays and smooth animated-to-**Ragdoll** handoffs.

### 11.8 — Animation Compression Techniques

Static channel omission (most joints rotate only, never translate/scale), **smallest-three quaternion quantization** (drops the largest component and reconstructs via square root — shrinks 128 bits down to **48 bits**!), keyframe/curve fitting (Catmull-Rom/B-splines) and selective clip streaming.

### 11.9-11.12 — Parallel Pipeline, Blend Trees, ASM, Transition Matrix & Root Motion

Compares flat weighted averages vs. **Expression Blend Trees** evaluated in parallel jobs, **Action State Machines (ASM)** with a **Transition Matrix** (organizes N x N transitions cleanly), **Root Motion Extraction** (drives character motion directly from root-bone travel to eliminate foot sliding!), **Attachments** and interobject registration.

## Architecture & workflow

```text
Compressed Clips (48-bit SQT) ─> Blend Tree / ASM (Transition Matrix + Phase u)
  ─> Local Pose (LERP + Masked + Additive) ─> Global Pose + Root Motion + 2-Bone IK
  ─> Matrix Palette (K_j = M_j · B_j^-1) ─> Vertex Shader Skinning (<= 4 joints/vert)
```

## Key production decisions

### Vertex animation vs. skeletal skinning

For wind-blown foliage, water, banners or fish schools, procedural Vertex Shader deformation (with vertex weights) is orders of magnitude cheaper than full skeletons.

### Masked Partial Blending vs. Additive Blending

Use **Masked Blending** when upper-body action completely replaces base motion (reloading a rifle); use **Additive Blending** when motion should layer on top of natural locomotion bounce (breathing, aiming, leaning into turns).

### Root Motion vs. Code-Driven Movement

Root Motion eliminates 100% of foot skating in realistic grounded games (*Uncharted*/*The Last of Us*); twitch competitive games favor code-driven motion with clip playback rate scaling.

### Animation LOD & hysteresis

Step distant skeletons at 15-30 Hz or freeze when culled, and put hysteresis on ASM transition thresholds to prevent rapid jitter.

## Animation Blending Techniques Compared (Section 11.6)

| Blend Type | Mechanism / Formula | Solves Which Problem? | Common Pitfall |
| --- | --- | --- | --- |
| Cross-Fade (LERP) | lerp(A, B, β) over time | Smooth action-to-action blend | Crossed legs if phase u is not synchronized |
| 1D / 2D Blend Space | Barycentric Delaunay triangles | Continuous walk/run/strafe | Mismatched cycle lengths drift out of phase |
| Partial (Masked) | Per-joint weight β_j (0..1) | Aim upper body + run lower body | Stiff hips if mask cut is too abrupt |
| Additive (Diff) | D = S · R^-1; Out = Base · D^α | Aim/look-at, fatigue, hit flinch | Joint hyper-extension if stacking heavy additives |

## Common pitfalls

Evaluating 60 Hz full skeletons off-screen, omitting `dot(q1,q2) < 0` in cross-fades (backwards limb snap), using LBS on extreme wrist twists or blending walk/run cycles without normalized phase sync.
