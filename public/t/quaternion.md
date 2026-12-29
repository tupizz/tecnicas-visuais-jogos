# Rotation without gimbal lock (quaternion rotation)

- **Web page:** https://tecnicas-visuais-jogos.vercel.app/t/quaternion
- **Mobile cost (estimate):** Saves
- **Use when:** Airplanes, spaceships, free cameras, character bones.
- **Avoid when:** Doors or wheels that turn on a single axis. One angle is enough.
- **Games:** Flight, space, animation

## What to notice

Both start and end at the same points. The one on the left goes over the top and the one on the right goes straight there.

## How it works

1. With three angles, two axes can line up. The airplane loses one movement and locks.
2. The quaternion stores the whole rotation in four numbers: around which axis, and how much.
3. To go from one orientation to another, it follows the shortest path at constant speed.

## AI prompt template

Store the airplane rotation in a quaternion. Apply pitch, roll and yaw as small rotations on the airplane’s own axes every frame, normalize, and use slerp to smooth the camera. Do not convert to angles in the middle of the calculation.

## Related Agent Skills

- [command-pattern-replay](https://tecnicas-visuais-jogos.vercel.app/skills/command-pattern-replay/SKILL.md)
- [state-machines-hfsm](https://tecnicas-visuais-jogos.vercel.app/skills/state-machines-hfsm/SKILL.md)
- [game-loop-fixed-timestep](https://tecnicas-visuais-jogos.vercel.app/skills/game-loop-fixed-timestep/SKILL.md)
- [3d-math-quaternions-frusta](https://tecnicas-visuais-jogos.vercel.app/skills/3d-math-quaternions-frusta/SKILL.md)
- [job-system-multicore-loop](https://tecnicas-visuais-jogos.vercel.app/skills/job-system-multicore-loop/SKILL.md)
- [hid-input-contexts-gestures](https://tecnicas-visuais-jogos.vercel.app/skills/hid-input-contexts-gestures/SKILL.md)
- [skeletal-animation-blending](https://tecnicas-visuais-jogos.vercel.app/skills/skeletal-animation-blending/SKILL.md)
- [camera-feel-multiplayer-loop](https://tecnicas-visuais-jogos.vercel.app/skills/camera-feel-multiplayer-loop/SKILL.md)
- [animation-blend-trees-ik](https://tecnicas-visuais-jogos.vercel.app/skills/animation-blend-trees-ik/SKILL.md)
- [multiplayer-prediction-lag-comp](https://tecnicas-visuais-jogos.vercel.app/skills/multiplayer-prediction-lag-comp/SKILL.md)
