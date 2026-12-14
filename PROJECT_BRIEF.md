# Project Brief: Spatial 3D & Experimental UI Lab

## Visual & UI Direction
- **Aesthetic:** Japanese retro-kawaii meets Y2K liquid chrome (glossy polycarbonate, translucent pastel acrylic, pearlescent silver, cyber rim lighting).
- **Layout Architecture (Z-Index Sandwich):**
  1. **Back Layer:** Oversized low-opacity watermark typography (`CAPSULE // 00`).
  2. **Mid Layer:** Full-screen transparent Three.js WebGL canvas (`OrbitControls`, `ACESFilmicToneMapping`).
  3. **Typography Layer:** Split corner display headlines that sit slightly behind the 3D hero object so the 3D mesh overlaps the type.
  4. **Foreground HUD:** Minimal top pill navbar (`by jentlechu` + light/dark mode toggle), vertical numbered experiment switcher cards (`/01/` to `/04/`) pinned to the right edge with spring hover micro-interactions, and a bottom-left telemetry/orbit hint.

## Planned 3D Capsule Experiments
- **Capsule 01 (Gachapon Star Charm):** Two-tone procedural gachapon capsule (milky pastel bottom + refractive clear acrylic top dome) containing a floating liquid-chrome 4-point star with click-to-pop GSAP spring physics.
- **Capsule 02 (Tactile Material Totem):** Balanced stack of frosted glass, speckled stone, and brushed metallic primitives with cursor parallax.
- **Capsule 03 (Y2K Pocket Console / Bot):** Procedural rounded-bevel retro handheld gadget or glossy toy bot with clickable 3D buttons via Raycaster.
- **Capsule 04 (Bioluminescent Flora World):** Procedural glowing mushrooms (`LatheGeometry`) and floating spore particles (`InstancedMesh`) with custom shaders.

## Tech Stack & Antigravity Setup
- **Stack:** Vite + Vanilla JS, Three.js, GSAP, `lil-gui`
- **Agent Skills:** `CloudAI-X/threejs-skills` (`threejs-fundamentals`, `threejs-materials`, `threejs-shaders`, `threejs-interaction`)
