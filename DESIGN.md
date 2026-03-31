# Monolith Noir Design System

### 1. Overview & Creative North Star
**Creative North Star: The Brutalist Gallery**
Monolith Noir is a high-contrast, monochromatic design system that treats the interface as a physical gallery space. It rejects the "app-like" fluidity of modern mobile OS standards in favor of architectural rigidity, intentional asymmetry, and extreme typographic hierarchy. By utilizing a "Void-and-Form" philosophy, it creates impact through heavy black masses (`primary`) set against airy, expansive whites (`surface`).

The system breaks traditional grids through "Bento-style" layouts where density is used as a decorative element. It is designed for curators, executives, and minimalists who value precision over playfulness.

### 2. Colors
The palette is strictly monochromatic, relying on the interplay between deep blacks and subtle grey-scale steps.

*   **The "No-Line" Rule:** Visual sectioning is achieved through the transition of surface tones (e.g., from `#f9f9f9` to `#eeeeee`) or extreme high-contrast blocks. 1px solid borders are forbidden for layout separation; use them only as "hairline" accents for specific interactive components at low opacity (5-10%).
*   **Surface Hierarchy:**
    *   `surface`: The gallery floor (Base background).
    *   `surface_container_low`: Used for secondary information blocks.
    *   `surface_container_lowest`: Pure white, used for high-focus content areas (graphs, active forms).
*   **Signature Textures:** Floating headers must utilize an 80% opacity backdrop-blur (`#f9f9f9/80`) to provide a "frosted glass" depth that keeps the content below visible but secondary.

### 3. Typography
The system uses **Inter** across all levels, but differentiates roles through extreme weight shifts and letter-spacing (tracking).

*   **Display / Large Headline (2.25rem / 36px):** Bold, tight tracking (-2%). Used for primary greetings and narrative impact.
*   **Metric / Title (1.5rem - 1.875rem):** Bold, primary black. For critical data points.
*   **Editorial Label (10px):** Bold, uppercase, wide tracking (5%). Used for section identifiers and secondary metadata.
*   **Body (14px / 0.875rem):** Regular weight for descriptive text.
*   **Micro (8px):** Used exclusively for graph axes and tertiary timestamps.

The typographic rhythm is "Staccato"—alternating between very large, bold headlines and tiny, wide-tracked labels to create a sophisticated, magazine-like feel.

### 4. Elevation & Depth
Depth is created through **Tonal Layering** and **Atmospheric Shadows**.

*   **The Layering Principle:** Instead of shadows, stack darker containers (e.g., `primary` blocks) onto lighter surfaces.
*   **Ambient Shadows:** For elevated elements like the Top Bar, use an ultra-diffused shadow: `0 20px 40px rgba(27, 27, 27, 0.04)`. It should feel like a soft glow rather than a hard lift.
*   **Glassmorphism:** Navigation and headers use `backdrop-blur-xl` with high transparency to maintain the "brutalist" volume while feeling modern and lightweight.

### 5. Components
*   **Buttons:** Action buttons are either solid `primary` (black) with `on_primary` (white) text, or text-only with a subtle underline. No rounded corners (radius: 0 or 2px).
*   **Bento Metrics:** Square or double-width blocks. High-priority metrics use black backgrounds; standard metrics use `surface_container_low`.
*   **Progress Indicators / Graphs:** Use high-contrast bars. Avoid gradients within data; use solid blocks of `primary` vs `surface_container_highest`.
*   **Activity Items:** Use a 48px square icon container with a hairline border (`primary/5%`) that fills with black on hover/active state.

### 6. Do's and Don'ts
**Do:**
*   Use uppercase labels with extra tracking for all category headers.
*   Allow for generous whitespace (spacing level 3).
*   Use asymmetric grid spans (1-column vs 2-column) to create visual interest.
*   Stick to sharp 90-degree corners for a professional, architectural aesthetic.

**Don't:**
*   Use vibrant colors for status (e.g., use numeric percentages instead of "Green" for growth).
*   Use drop shadows on standard cards; reserve them only for floating navigation.
*   Add decorative rounded corners beyond 4px.
*   Use standard Material Design icons at thin weights; use **Bold/Filled** icons only.