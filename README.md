# Meme-Generator-for-programmers

A zero-dependency, browser-based Meme Studio tailored specifically for developers, hackathon participants, and software engineers. Built with vanilla HTML5 Canvas, modern CSS, and JavaScript, it combines a 100,000-caption deterministic developer joke engine, interactive drag-and-drop typography, custom image uploads (up to 4K), 3D depth effects, and instant multi-format exports—all running 100% client-side with zero external network requests.

✨ Key Features

🧠 100,000-Caption Deterministic Dev Joke Engine

Curated Classics + Combinatorial Matrix: Combines 20 hand-crafted developer classics with a deterministic $4 \times 25 \times 25 \times 40$ matrix of lead-ins, developer actions, high-stakes contexts, and catastrophic outcomes to produce 100,000 unique developer captions.

Coprime Stride Shuffling: Uses a modular coprime stride (4999 mod 100,000) so sequential browsing continuously surfaces varied topics without repetition or memory bloat.

Instant Search & Category Filtering: Filter captions in real time by keyword (e.g., git, 3 am, css, prod) or category pills (All, Bugs, Deploy, Git, Demo, AI, CSS) with paginated browsing.

🎨 Interactive HTML5 Canvas Studio

Multi-Layer Captions: Supports independent Top, Middle, and Bottom caption layers.

Direct Manipulation: Click and drag any text layer or badge directly on the canvas (supports both mouse and touch screens).

Precision Keyboard Nudging: Select any text or badge layer on the canvas and use Arrow keys (2px step) or Shift + Arrow keys (10px step) for pixel-accurate alignment.

25-Step Undo History (Ctrl+Z): Tracks text edits, color updates, layout toggles, and drag movements so you can safely revert mistakes.

🖼️ Flexible Image & Layout System

Multiple Import Methods: Upload PNG, JPG, or WEBP files (up to 4096×4096 / 50 MB), drag-and-drop directly onto the preview zone, or paste images straight from your clipboard (Ctrl+V).

Canvas Aspect Ratios: Switch seamlessly between 1:1 Square (800×800), 16:9 Slide (960×540), 4:5 Social (800×1000), 4K UHD (3840×2160), or Original native image dimensions.

Top Bar Mode: Toggle a classic white header bar above the image for modern social-media meme formatting.

Custom Solid Backgrounds: Generate text-only memes using any custom hex background color when no image is loaded.

✒️ Typography, Color & Visual FX

Per-Caption Color Tray: Assign distinct colors to Top, Middle, and Bottom captions independently using smooth animated color transitions, preset terminal swatches, or native color pickers—or apply a single fill color globally.

Font & Stroke Controls: Customize font family (Impact, Monospace, Arial Black, Comic Sans), font size (20px–84px), stroke width (0px–12px), stroke color, alignment (L / C / R), and ALL CAPS casing.

Depth Effects & Interactive 3D Tilt: Enhance text legibility and visual pop with Soft Shadow, 3D Extrude (multi-layered offset extrusion), or Focus Blur, paired with adjustable intensity (0%–100%), subtle radial vignetting, and an interactive mouse-driven 3D perspective tilt preview.

Image Filters: Apply real-time canvas filters including Deep-Fried, Grayscale, and High Contrast.

Draggable Developer Stamp Badges: Stamp pre-styled terminal badges ([LGTM], [HTTP 500], [SHIP IT], [TODO: FIX], [WORKS LOCALLY]) anywhere on your meme.

📤 Clean Export Pipeline

Multi-Format Download: Export clean, high-resolution images as PNG, JPG, or WEBP (selection bounding boxes and hover guides are automatically stripped before rendering the export).

One-Click Clipboard Copy: Copy the rendered PNG directly to your system clipboard for instant pasting into Slack, Discord, or GitHub PRs.

🎮 Controls & Shortcuts

Action

Control / Shortcut

Upload Image

Click the upload area, drag & drop onto canvas, or press Ctrl+V / Cmd+V

Move Text / Badge

Click & drag directly on the canvas (Mouse or Touch)

Nudge Selected Layer

Arrow Keys (2px) or Shift + Arrow Keys (10px) while canvas is focused

Undo Last Change

Click Undo or press Ctrl+Z / Cmd+Z

Navigate Control Tabs

Click Create / Captions / Style & FX or use Left / Right / Home / End keys on tabs

Randomize Joke

Click Shuffle in the Create tab

Export Meme

Choose PNG / JPG / WEBP and click Download, or click Copy for clipboard

📁 Project Structure

meme-generator-for-programmers/
├── index.html   # Complete self-contained application (UI, terminal dark theme CSS, 100k caption engine, and Canvas studio)
├── script.js    # Legacy/standalone Canvas engine & offline SVG template generator module
├── style.css    # Standalone cyberpunk theme stylesheet for legacy layout
└── README.md    # Project documentation

Note on Architecture: index.html is a fully self-contained single-file web application with embedded styles and scripts, requiring no build step, bundler, or backend server. script.js and style.css contain an earlier modular iteration featuring built-in inline SVG developer templates (Debugging at 3 AM, It Works On My Machine, When HoD Asks For Project Updates, Git Push --Force, and Coffee to Code Pipeline).

🚀 Getting Started

Because the app runs entirely in the browser with zero external dependencies, you can launch it in seconds:

Option 1: Open Directly

Simply double-click index.html or open it in any modern web browser (Chrome, Firefox, Edge, Safari).

Option 2: Run via Local Development Server

If you want to serve it over localhost (recommended for testing clipboard API permissions):

# Using Python 3
python -m http.server 8000

# Or using Node.js (npx)
npx serve .

Then navigate to http://localhost:8000 in your browser.

♿ Accessibility & Performance

Keyboard Accessible: Full ARIA roles (tablist, tab, tabpanel, status) with roving tabindex navigation and keyboard canvas nudging.

Reduced Motion Support: Respects the OS prefers-reduced-motion media query by disabling swatch pop animations, color transitions, and 3D hover tilt effects.

Zero Tainted-Canvas Issues: All image loading uses local ObjectURL blobs with automatic cleanup (URL.revokeObjectURL), guaranteeing reliable PNG/JPG/WEBP exports without CORS restrictions.
