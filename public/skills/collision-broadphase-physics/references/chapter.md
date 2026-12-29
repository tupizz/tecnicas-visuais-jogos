# Ch. 12: Collision & Rigid Body Dynamics

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 647-742
- **Focus:** Physics & Space
- **Skill:** `collision-broadphase-physics` (https://tecnicas-visuais-jogos.vercel.app/skills/collision-broadphase-physics/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#colisao-fisica

## Chapter summary

Explains how to build or integrate fast collision detection (Broadphase -> Midphase -> Narrowphase, analytical primitives, SAT/GJK, raycasts/sweeps) and stable rigid-body dynamics (integrators, impulses and constraints).

## Section map & key mechanics

### 12.1-12.2 — Do you want physics & middleware survey

Evaluates whether you need full dynamics or dedicated geometric/kinematic collision (far cheaper and more predictable for walking and cameras), surveying Bullet, PhysX, Havok and ODE.

### 12.3.1-12.3.5 — Collision primitives & analytical narrowphase

Spheres, capsules (gold standard for walking characters!), AABBs, OBBs, k-DOPs, convex hulls and triangle meshes; Minkowski difference + exact tests via Separating Axis Theorem (**SAT**) and **GJK + EPA** (for penetration depth and contact normal).

### 12.3.6 — Performance optimizations (Broadphase & Coherence)

Cuts `O(n²)` to near `O(n)` using **Sweep-and-Prune (SAP)**, **Spatial Hashing / Grids**, **Dynamic BVH**, **temporal coherence** and **sleeping islands** for resting bodies.

### 12.3.7-12.3.8 — Collision queries & filtering

**Raycasts**, **shape casts / Continuous Collision Detection (CCD)** (preventing bullet tunneling or camera wall clipping) and 32-bit `categoryBits & maskBits` filtering.

### 12.4-12.6 — Rigid body dynamics & integration

Explicit vs. semi-implicit integrators (**Symplectic Euler** / **Velocity Verlet**), fixed timesteps, impulse contact resolution + **Baumgarte stabilization**, friction cones, Sequential Impulse / PGS constraint solvers and ragdoll syncing.

## Architecture & data flow

```text
Collision / Picking Pipeline:
  1. Broadphase (2D Grid / SAP / BVH)   ──> rejects 99% of candidates
  2. Layer & Mask (bitmask filter)      ──> skips foliage, fog, triggers
  3. Midphase (local triangle BVH)      ──> isolates a few triangles
  4. Narrowphase (Capsule / SAT / Ray)  ──> exact hit point & normal
```

## Key engineering decisions

### Kinematic collision vs. full rigid-body engine

For walking exploration, camera clipping and touch picking, dedicated geometric collision (capsule vs. ground height + walls + grid broadphase) is far leaner and more controllable.

### Click/touch raycasting in large worlds

Never traverse the whole scene graph testing every mesh; step a 2D DDA through the sector grid and test only the 2-5 intersected cells.

## Common pitfalls

Using high-detail visual meshes as collision geometry (slow and snags players on tiny ledges), or stepping physics with variable `dt` (tunneling through walls on lag spikes).
