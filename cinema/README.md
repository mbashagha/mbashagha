# Cinema

Open simulator.html?gfx=cinema&view=game from the site root. Add &portrait=1 for the reverse opening. Tap once for the opening pass. Steer with touch, click a destination, or use WASD. C switches camera, L toggles light, M toggles audio, Space toggles blades.

The runtime uses Three.js with a dedicated character, camera, lighting, detail and audio layer. The garden border, terrace shell, collision model and mowing state are shared with earlier modes. The far vegetation and portions of the facade use photographic textures. The head study and sycamore border are generated assets. No original family photographs are needed in the build.

## Rebuilding the character

Run from the repository root with Blender 4.3 and gltfpack. The body input is the previous garden lab's authoring/garden/character/mo-realistic.blend. The deployed assets are already compiled.

    blender -b -P cinema/sculpt.py
    gltfpack -i cinema/head.glb -o cinema/mo.glb -cc -kn -km
    blender -b /path/to/mo-realistic.blend -P cinema/body.py
    gltfpack -i cinema/body.glb -o cinema/stride.glb -cc -kn -km -ke -noq

Keep names, skinning and unquantised body positions. The runtime uses bind positions for clothing UVs and leg placement. The two intermediate files head.glb and body.glb are disposable.
