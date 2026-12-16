# Stonic AI Agent UE (C++ Prototype)

This folder contains a native Unreal Engine C++ project scaffold for the Stonic AI visual agent.

## Requirements
- Unreal Engine 5.4 or a compatible UE5 release
- Visual Studio 2022 with the **Game development with C++** workload (Windows)
- A GPU that supports the selected UE5 rendering features

## Open
1. Open `StonicAgentUE.uproject` with Unreal Engine.
2. Allow Unreal to generate project files / compile the C++ module.
3. Create or open a level.
4. Add **StonicCore** from the Place Actors panel to the level.
5. Set up a camera and lighting in the level, then press Play.

## What is implemented
- Native C++ actor with a code-built sci-fi android silhouette.
- Animated hover and slow rotation.
- Emissive eye/chest accents and a pulsing point light.
- Editable animation and accent parameters in the Details panel.

## Important limitations
This is a starter prototype, not a finished photorealistic human or complete AI assistant. The actor currently uses Unreal's built-in primitive meshes. For realistic character quality, import a properly licensed high-detail skeletal mesh, PBR texture maps, facial rig, and animation set. Then replace the primitive components with a skeletal mesh and drive it with Animation Blueprints / Control Rig. Lumen, Nanite, Virtual Shadow Maps, and high-quality post-processing should be configured in the project level according to target hardware.

No build or Unreal Editor validation has been run in this environment. Treat this as source code committed to the repository, not as a tested packaged application.
