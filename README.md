# ❖ Silvynth — Developer & Systems Engineering Portfolio

> Minimalist developer portfolio for systems engineering, DevOps infrastructure, and software architecture.
> Built on a strict **zero-box editorial paradigm** (anti-card grid), typography tension, and a **tri-perspective lens engine** (Technical, Recruiter, Business).

---

## 💡 Architectural Philosophy: "Zero-Box & Tri-Perspective Resonance"

Most developer portfolios suffer from two opposite extremes:
1. **Generic Card Overload:** A crowded grid of rounded rectangular cards (`rounded-2xl border bg-card p-6`) drowning in badge pills and generic frameworks.
2. **Impractical Mysticism:** Experimental 3D worlds or cryptic interfaces where recruiters cannot find the candidate's actual stack, availability, or contact within the critical first 10 seconds.

This architecture solves both:
1. **Haute Horlogerie & Editorial Typography (Zero Boxes):** Information hierarchy is sculpted through optical scale, tabular alignment, negative space, and disciplined hairline dividers—completely avoiding clumsy border boxes.
2. **Tri-Perspective Switcher (`[ TÉCNICO // RECLUTADOR // NEGOCIO ]`):**
   - **Técnico (Emerald `#10b981` / `#047857`):** Focuses on low-level Linux internals, `/proc` direct telemetry, Rust concurrency, memory predictability, and zero GC.
   - **Reclutador (Celeste `#38bdf8` / `#0284c7`):** Focuses on competencies, software development lifecycle, Docker containers, CI/CD pipelines, production readiness, and documentation.
   - **Negocio (Naranja `#f97316` / `#c2410c`):** Focuses on operational ROI, reducing cloud compute bills, eliminating service downtime, and data integrity.
3. **Double Saturation for Dark & Light Modes:**
   - *Obsidian Void Mode:* Luminous photons against deep charcoal black.
   - *High-Contrast Paper Mode:* Deep ink saturation engineered to meet WCAG AAA contrast ratios without washing out.
4. **Instant PDF CV Access (Zero Lag):** No embedded heavy iframes or backdrop blur stalls; opens directly in a clean browser tab at native 120/165 FPS.
5. **Real-time Santiago Telemetry Clock:** Displays Santiago de Chile time (`UTC-3`) with interactive 12h/24h toggle on click.
6. **Ergonomic Keyboard Navigation:**
   - `[1] - [5]`: Expands and centers the corresponding project directly.
   - `[P]`: Cycles through the reading lenses (Técnico → Reclutador → Negocio).
   - `[T]`: Toggles Obsidian Void / Paper mode.
   - `[ESC]`: Collapses all open drawers.
   - Clic on email, GPG fingerprint, or clone command: Instant clipboard copy with visual toast confirmation.

---

## 📂 Core Projects

1. **`01 ABRAXAS` [Orquestador & Telemetría // proc]**: Linux workstation management and telemetry cockpit. Prototyped in Python 3.12 with Qt6/PySide6 (29.355 LOC across 67 modules), direct `/proc` inspection, and atomic Btrfs sub-2s rollbacks.
2. **`02 ARTANIS` [Sistemas & Grafo 2D/3D]**: Diagnostic platform with interactive PTY terminal emulation, 60 FPS affine matrix graph visualization, and PostgreSQL schema inspection.
3. **`03 KUROSTRIS` [Investigación & Arquitectura Rust]**: File tree management and research project designed to preload arbitrary file paths in giant corporate repositories without I/O lag. Built in Rust 1.99 with Slint UI, OpenGL ES for Wayland, C99 NVML GPU telemetry, and <25 MB RAM consumption without garbage collection.
4. **`04 COSMOSHUD` [Gráficos 3D en C99 & Matemáticas]**: Experimental native 3D visualizer for Obsidian knowledge graphs built with pure C99, OpenGL, and Xlib. Employs 3D baricentric mathematics, orbital trajectories, and reactive Linux kernel `inotify` integration at 60 FPS with 0% idle CPU.
5. **`05 LICARAYEN CONNECT` [Enterprise SaaS // PostgreSQL RLS]**: Institutional school management and ERP platform with Flutter Web, PostgreSQL Row Level Security (RLS), and serverless Edge Functions in Deno/TypeScript.

---

## 🚀 Local Preview

```bash
# Direct opening in browser:
xdg-open index.html

# Or via lightweight local server:
python3 -m http.server 8080
```

---

## 📂 File Architecture

- [`index.html`](file:///home/silvynth/Development/portfolio/index.html): Semantic HTML5 structure, tri-perspective switcher, live clock, and kinetic catalog.
- [`style.css`](file:///home/silvynth/Development/portfolio/style.css): Haute Horlogerie typography system, CSS custom property palettes, and responsive layouts.
- [`main.js`](file:///home/silvynth/Development/portfolio/main.js): Tri-perspective engine, Santiago clock, GPU-accelerated cursor follower, and keyboard shortcuts.
- [`cv.pdf`](file:///home/silvynth/Development/portfolio/cv.pdf): Curriculum Vitae in PDF format.
- `assets/`: Directory reserved for project screenshots and technical media.
