# Ch. 11: Animation Systems

- **Book:** Game Engine Architecture (2nd ed.) — Jason Gregory
- **Part:** III · Graphics, Motion and Sound
- **Pages:** pp. 543-646
- **Focus:** Motion
- **Skill:** `skeletal-animation-blending` (https://tecnicas-visuais-jogos.vercel.app/skills/skeletal-animation-blending/SKILL.md)
- **Interactive web page:** https://tecnicas-visuais-jogos.vercel.app/livros/engine#sistema-animacao

## Chapter summary

Covers articulated character and object animation: hierarchical skeletons, SQT poses, clips, GPU matrix-palette skinning, linear/additive/partial blending, IK, curve compression and Action State Machines (ASM).

## Section map & key mechanics

### 11.1-11.4 — Animation kinds, skeletons, poses & clips

Rigid-body animation, morph targets, skeletal hierarchies, local vs. model space, SQT poses and looping clips with meta-channels (footstep sound triggers).

### 11.5 — Skinning & matrix palette generation

Precomputed inverse bind-pose (`B_j^-1`) times current model pose (`M_j`) yields skinning matrix `K_j = M_j · B_j^-1`; weighted vertex blending across up to 4 joints in the Vertex Shader (Linear Blend Skinning or **Dual Quaternion Skinning** to prevent candy-wrapper twist collapse).

### 11.6-11.7 — Blending & post-processing

Smooth cross-fades, 1D/2D Blend Spaces (speed x direction), partial-skeleton masked layers (upper vs. lower body), **additive blending** (`D = S · R^-1`), 2-bone analytic IK / FABRIK foot locking for uneven terrain and ragdoll physics handoff.

### 11.8-11.12 — Compression, parallel pipelines & Action State Machines

**Smallest-three quaternion quantization** (packs a 128-bit quaternion into 48 bits!), channel omission, curve keyframe reduction, parallel job pose evaluation and Action State Machines (ASM) with hysteresis and meta-channel triggers.

## Architecture & data flow

```text
Compressed Clips ─> Blend Tree / ASM ─> Local Pose (SQT)
  ─> Global Pose + IK ─> Matrix Palette ─> Vertex Shader Skinning
```

## Key engineering decisions

### Vertex animation vs. skeletal skinning

For wind-blown foliage, water, banners or swimming fish, procedural Vertex Shader deformation (with vertex weights) is orders of magnitude cheaper than full skeletons.

### Transition hysteresis

Use slightly different enter/exit thresholds (e.g. start running at 3.2 m/s, drop to walk at 2.8 m/s) to stop jitter at the boundary.

## Common pitfalls

Evaluating full 60 Hz skeletal poses on off-screen or distant characters (use distance-based animation LOD or pose throttling).
