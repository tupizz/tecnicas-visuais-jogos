# Ch. 12: Collision & Rigid Body Dynamics

- **Book:** Game Engine Architecture, 2nd Ed. (Jason Gregory)
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 647-742
- **Focus:** Physics & Space
- **Skill:** `rigid-body-integrators-constraints` (https://tecnicas-visuais-jogos.vercel.app/skills/rigid-body-integrators-constraints/SKILL.md)
- **Animated video chapter (pt-BR):** https://youtu.be/Us7hVK9ckhk?t=1256 (20:56–23:00, 2m 04s)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#colisao-fisica

## Chapter summary

Covers the 96-page physics stack: collision detection (convex decomposition, SAT, Minkowski/GJK+EPA, CCD, Broadphase/Midphase/Narrowphase, Phantoms), rigid-body dynamics (numerical integrators, 3D Inertia Tensor, Impulse/PGS solvers, Baumgarte, welding, sleeping, joints) and character/camera integration.

## Section map & key mechanics

### 12.1-12.2 — Do you want physics? & Middleware survey

Weighs design, engineering and art impacts (full dynamics shines in sandboxes/puzzles, while kinematic collision beats full physics in tight platformers/story games), surveying Bullet, PhysX, Havok and ODE.

### 12.3.1-12.3.4 — Convexity, Convex Decomposition & Primitives

Why concave *poly soups* are slow and ambiguous for penetration depth: decompose into **convex hulls** or **compound shapes**. Cost ladder: Sphere -> **Capsule** (gold standard for walking characters!) -> AABB -> OBB -> **k-DOP** -> Convex Hull -> Poly Soup.

### 12.3.5 — Analytical Narrowphase: SAT, Minkowski / GJK+EPA & CCD

**Separating Axis Theorem (SAT)** for OBBs/polygons, **Minkowski Difference + GJK** (ultra-fast convex overlap via *support mapping*) + **EPA** (extracts penetration depth and contact normal) and **Continuous Collision Detection (CCD / Swept Shapes)** to stop fast bullets or cameras tunneling through thin walls.

### 12.3.6-12.3.8 — Broadphase -> Midphase -> Narrowphase, Queries & Filtering

Cuts `O(n²)` to near `O(n)` using **temporal coherency**, **Sweep-and-Prune (SAP)**, **Spatial Hashing / Grids** and **Dynamic BVH**. Queries: **Raycasts**, **Shape Casts** and **Phantoms / Triggers** (sensor volumes with no physical pushback), filtered by 32-bit `categoryBits & maskBits` + collision materials.

### 12.4.1-12.4.4 — Center of Mass, Separability & Numerical Integrators

Rigid motion splits into translation of the **Center of Mass** plus rotation around it. Compares **Explicit Euler** (unstable! injects phantom energy into springs!), **Symplectic / Semi-Implicit Euler** (updates velocity first, then position — the game-engine gold standard!), **Velocity Verlet** (2nd order, ideal for cloth/ropes) and **RK4** (high precision, 4x evaluations).

### 12.4.5-12.4.6 — 3D Angular Dynamics & the Inertia Tensor

In 3D, rotational inertia becomes a 3x3 matrix: the **Inertia Tensor (`I`)**, rotated into world space each step by `I_world = R · I_body · R^T`, linking torque (`τ = r × F`), angular momentum (`L = I · ω`) and angular velocity (`ω`).

### 12.4.7-12.4.10 — Collision Response, Constraints, Edge Welding & Sleeping Islands

Shows why **Penalty Forces** (stiff springs) blow up; production engines use **Impulse + Constraint Solvers (Sequential Impulse / PGS)** with Coulomb friction cones, **Baumgarte stabilization** (fixes overlap drift smoothly), **Edge Welding** (stops sliding boxes snagging on flat internal triangle seams!), **Contact Islands & Sleeping** (0 CPU on resting piles) and **Joints** (hinge, ball-socket, prismatic, ragdolls, powered).

### 12.5-12.6 — Game Integration: Physics-Driven vs. Kinematic vs. Static Bodies

Separates **Physics-Driven** bodies (crates/debris), **Game-Driven / Kinematic** bodies (elevators, characters — player controllers use kinematic shape sweeps, almost never raw rigid bodies!) and **Static** world geometry, plus bullet traces, blasts, destructibles and **camera anti-clip sweeps**.

## Architecture & workflow

```text
Collision / Picking Pipeline (rejects 99% before narrowphase):
  1. Broadphase (2D Grid / SAP / BVH)   ──> candidate pairs in ~O(n)
  2. Layer & Mask (32-bit bitmask)      ──> skips foliage, fog, triggers
  3. Midphase (local triangle BVH)      ──> isolates 2-8 triangles
  4. Narrowphase (Capsule / SAT / GJK)  ──> exact point, normal & depth

Stable Dynamics (Symplectic Euler on fixed dt):
  v += (F / m) * dt;   p += v * dt;   // velocity BEFORE position!
```

## Key production decisions

### Kinematic collision vs. full rigid-body player controller

Raw rigid-body players slide down slopes, bounce off stairs and snag on ledges. Use a kinematic capsule with *collide-and-slide* sweeps and explicit slope/step limits.

### Which numerical integrator should you pick?

Default to **Symplectic Euler** on a fixed timestep (`dt = 1/60`): cheap, energy-bounded and used by PhysX/Bullet/Box2D; reach for **Verlet** on simple ropes/cloth.

### How do you kill ghost snags on flat floors?

Enable **Edge Welding** (suppresses coplanar internal triangle normals) and never collide directly against high-poly visual meshes.

## Numerical Integrators Compared (Section 12.4.4)

| Integrator | Order | Stability / Energy | Game Usage |
| --- | --- | --- | --- |
| Explicit Euler | 1st | Poor — adds energy, explodes springs | Avoid in physics! |
| Symplectic (Semi-Implicit) | 1st | Excellent — bounds energy smoothly | Engine gold standard (PhysX, Bullet, Box2D) |
| Velocity Verlet | 2nd | Very good, time-reversible | Cloth, ropes, particles & distance constraints |
| Runge-Kutta 4 (RK4) | 4th | Highest accuracy, 4x force evals/step | Orbital math, long ballistics, critical vehicles |

## Common pitfalls

Colliding against high-detail visual meshes (slow and snags players), using Explicit Euler or variable `dt` (tunneling through walls) or omitting Edge Welding on triangulated floors.
