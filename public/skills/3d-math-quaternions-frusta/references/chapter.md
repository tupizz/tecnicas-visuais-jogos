# Ch. 4: 3D Math, Bounding Volumes & SIMD

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** I · Foundations
- **Pages:** pp. 165-228
- **Focus:** Math
- **Skill:** `3d-math-quaternions-frusta` (https://tecnicas-visuais-jogos.vercel.app/skills/3d-math-quaternions-frusta/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#matematica-3d

## Chapter summary

Unifies practical 3D math for games: coordinate spaces, dot/cross products, transformation and normal matrices, quaternions and SQT, bounding volumes (AABB, OBB, spheres, frusta), SIMD intrinsics and deterministic PRNGs.

## Section map & key mechanics

### 4.1-4.2 — Points, vectors and coordinate systems

Points vs. vectors, dot product (angles, projections, lighting), cross product (surface normals), linear interpolation (`lerp`) and left-handed vs. right-handed systems.

### 4.3 — Matrices and coordinate spaces

Homogeneous 4x4 matrices (`w=1` points vs. `w=0` directions), Model -> World -> View -> Clip transforms, fast orthonormal inverses (`M^T`), Gram-Schmidt re-orthogonalization, transforming normals via the **inverse transpose `(M^-1)^T`** (critical under non-uniform scale!) and row-major vs. column-major storage.

### 4.4-4.5 — Quaternions, Euler, SQT & Dual Quaternions

Why Euler pitch/yaw/roll suffers *gimbal lock*, unit quaternions for 4-float rotations (`v' = q·v·q^-1`), shortest-arc hemisphere check (`if dot(q1,q2) < 0` negate one!) before `SLERP`/`NLERP`, Dual Quaternions for rigid transforms, and compact **SQT** (Scale + Quaternion + Translation) animation transforms.

### 4.6 — Useful geometric primitives

Rays/segments (Moller-Trumbore ray-triangle), planes (`n·p + d = 0`), bounding spheres, AABBs (fast overlap), OBBs (tighter under rotation) and frusta (6 planes extracted directly via Gribb-Hartmann from View-Projection for culling).

### 4.7-4.8 — SIMD math and pseudo-random number generators

SSE/NEON processing 4 floats per instruction; fast deterministic PRNGs (LCG, Mersenne Twister, Xorshift) keyed by stable seeds.

## Architecture & data flow

```text
3D space pipeline:
  Local (Model) ─[M]─> World ─[V]─> View ─[P]─> Clip ─[÷w]─> NDC ─> Screen
  Extract 6 Frustum planes directly from P×V for fast visibility culling.
```

## Key engineering decisions

### SLERP vs. NLERP

SLERP keeps constant angular speed (ideal for cameras); NLERP is much cheaper, commutative and indistinguishable over short animation steps.

### Sphere vs. AABB vs. OBB for culling

Spheres are rotation-invariant and cost 6 dot products against the frustum (great broad filter); AABBs fit buildings and city blocks much tighter.

## Common pitfalls

Transforming normals with a non-uniformly scaled model matrix (skews lighting) or sharing one global PRNG stream across subsystems (adding one rock reshuffles every tree).
