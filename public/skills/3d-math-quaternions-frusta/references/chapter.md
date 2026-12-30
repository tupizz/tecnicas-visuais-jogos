# Ch. 4: 3D Math, Bounding Volumes & SIMD

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** I · Foundations
- **Pages:** pp. 165-228
- **Focus:** Math
- **Skill:** `3d-math-quaternions-frusta` (https://tecnicas-visuais-jogos.vercel.app/skills/3d-math-quaternions-frusta/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=326 (05:26–07:26, 2m 00s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#matematica-3d

## Chapter summary

Unifies practical 3D math for games: 3D-to-2D projection tricks, coordinate spaces and change of basis, normal inverse-transpose matrices, full rotational representation comparison (Euler, Matrix, Quaternion, SQT, Dual Quaternion), bounding volumes, SIMD and PRNGs.

## Section map & key mechanics

### 4.1-4.2 — Solving 3D in 2D, points, vectors and products

Projecting 3D problems onto a 2D plane (simplifies AI/terrain/camera math), left-handed vs. right-handed systems, points vs. vectors, **dot product** (angles, projection, front/back half-space test `dot > 0`, lighting), **cross product** (surface normals & pseudovectors) and linear interpolation (`lerp`).

### 4.3 — Matrices, change of basis & transforming normals

Homogeneous 4x4 matrices (`w=1` points vs. `w=0` directions), Model -> World -> View -> Clip chain, **Change of Basis** (the first 3 columns/rows ARE the unit `right`, `up`, `forward` basis vectors and the 4th is translation!), fast orthonormal inverses (`M^T`), Gram-Schmidt re-orthogonalization, **inverse transpose `(M^-1)^T`** for normals under non-uniform scale, and row-major vs. column-major conventions.

### 4.4 — Unit quaternions, shortest arc & SLERP vs. NLERP

Unit quaternion `q = [v·sin(θ/2), cos(θ/2)]` encodes 3D rotation in 4 floats with zero gimbal lock; composition via `q_total = q2 · q1`; rotating vectors `v' = q·v·q^-1`; **mandatory hemisphere check (`if dot(q1,q2) < 0` negate one!)** so interpolation always follows the shortest arc; `SLERP` (exact angular speed) vs. `NLERP` (fast, commutative).

### 4.5 — Rotational representations compared & Dual Quaternions

Compares degrees of freedom and trade-offs across Euler angles, 3x3 Matrices, Axis-Angle, Quaternions, **SQT** (Scale + Quaternion + Translation — animation standard) and **Dual Quaternions** (8 floats combining rigid rotation + translation with zero candy-wrapper skinning collapse).

### 4.6 — Useful geometric objects & bounding volumes

Rays/segments (Moller-Trumbore intersection), planes (`n·p + d = 0`), bounding spheres, AABBs (fast), OBBs (tight under rotation), **k-DOPs** (discrete oriented polytopes), **Frusta** (6 planes extracted directly from `P×V` via Gribb-Hartmann) and convex polyhedral regions.

### 4.7-4.8 — Hardware SIMD (SSE/NEON) & deterministic PRNGs

128-bit registers (`__m128`) processing 4 floats per instruction (why **SoA** vectorizes 4 objects cleanly at 100% lane utilization vs. AoS!), plus fast deterministic PRNGs (LCG, Mersenne Twister, Mother-of-All and Xorshift) seeded per subsystem.

## Architecture & workflow

```text
3D space pipeline:
  Local (Model) ─[M]─> World ─[V]─> View ─[P]─> Clip ─[÷w]─> NDC ─> Screen
  Normals under non-uniform scale:  N_world = normalize(mat3(transpose(inverse(M))) * N_local)
  Quaternion shortest-arc check:    if (dot(q1, q2) < 0) q2 = -q2;  // avoids 350-deg spin!
```

## Key production decisions

### SLERP vs. NLERP

Use SLERP for cameras and wide arcs where constant angular speed matters; use NLERP for short animation steps (much cheaper, commutative and visually identical).

### Sphere vs. AABB vs. OBB vs. k-DOP

Spheres are rotation-invariant (6 dot products against the frustum — ideal broad filter); AABBs fit buildings/blocks tightly; OBBs and k-DOPs fit slender rotated props (cars, blades).

### SIMD in AoS vs. SoA

AoS (`x,y,z,w` of 1 vector) requires pricey lane shuffles; SoA (`xxxx`, `yyyy`, `zzzz` of 4 objects) runs 4 objects in lockstep per instruction at full width.

## 3D Rotation Representations Compared (Section 4.5)

| Representation | Floats | Gimbal Lock? | Interpolation | Best Use |
| --- | --- | --- | --- | --- |
| Euler Angles | 3 | Yes (at ±90 deg) | Poor (order-dependent) | Editor UI & simple yaw/pitch cameras |
| 3x3 Matrix | 9 | No | Costly (needs Gram-Schmidt) | Transforming many vectors on CPU/GPU |
| Axis + Angle | 4 | No | Awkward to compose | Physics angular velocity, intuitive twists |
| Unit Quaternion | 4 | No | Excellent (SLERP / NLERP) | Runtime cameras, physics & animation (SQT) |
| Dual Quaternion | 8 (rot+pos) | No | Excellent (ScLERP/DLB) | Volume-preserving skinning without twist collapse |

## Common pitfalls

Transforming normals with a non-uniformly scaled model matrix (skews lighting), omitting `dot(q1,q2) < 0` before quaternion interpolation (350-degree flip!) or sharing one global PRNG stream across subsystems.
