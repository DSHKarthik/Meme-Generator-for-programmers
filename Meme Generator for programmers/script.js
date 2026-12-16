/**
 * HACK_A_MEME - Interactive Hackathon Meme Studio
 * Core Canvas Engine, Drag-and-Drop Text System, and Export Pipeline
 */

// ==========================================
// 1. STATE & CONFIGURATION
// ==========================================
const state = {
  activeTemplateId: 'debugging',
  isCustomImage: false,
  imageObj: null,
  isUpperCase: true,
  fontSize: 48,
  textColor: '#ffffff',
  strokeColor: '#000000',
  strokeWidth: 5,
  fontFamily: 'Impact',
  
  // Text Objects with normalized relative or absolute canvas positions
  texts: {
    top: {
      id: 'top',
      name: 'Top Text',
      text: 'WHEN YOU FIX A BUG AT 3 AM',
      x: 400,
      y: 90,
      isCustomPos: false,
      bounds: { x: 0, y: 0, width: 0, height: 0 }
    },
    botto
    m: {
      id: 'bottom',
      name: 'Bottom Text',
      text: 'AND 10 NEW BUGS SPAWN',
      x: 400,
      y: 720,
      isCustomPos: false,
      bounds: { x: 0, y: 0, width: 0, height: 0 }
    }
  },

  // Dragging State
  draggingTextId: null,
  dragOffset: { x: 0, y: 0 },
  hoveredTextId: null,
  isExporting: false // prevents rendering bounding boxes during download
};

// ==========================================
// 2. CURATED DEV & HACKATHON SVG TEMPLATES
// ==========================================
// Using self-contained SVG Data URIs ensures 100% offline support and 0% CORS issues on export!
const TEMPLATES = {
  debugging: {
    id: 'debugging',
    title: 'Debugging at 3 AM',
    getSvg: () => `
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0a0e17"/>
            <stop offset="100%" stop-color="#141e33"/>
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        <!-- Background -->
        <rect width="800" height="800" fill="url(#bgGrad)"/>
        
        <!-- Monitor Frame -->
        <rect x="70" y="100" width="660" height="520" rx="16" fill="#060911" stroke="#1f2d4a" stroke-width="4"/>
        <rect x="90" y="120" width="620" height="480" rx="8" fill="#030712"/>
        
        <!-- CRT Scanline Grid -->
        <line x1="90" y1="160" x2="710" y2="160" stroke="#1e293b" stroke-width="1"/>
        <line x1="90" y1="200" x2="710" y2="200" stroke="#1e293b" stroke-width="1"/>
        <line x1="90" y1="240" x2="710" y2="240" stroke="#1e293b" stroke-width="1"/>

        <!-- Terminal Header -->
        <circle cx="115" cy="140" r="6" fill="#ef4444"/>
        <circle cx="135" cy="140" r="6" fill="#f59e0b"/>
        <circle cx="155" cy="140" r="6" fill="#10b981"/>
        <text x="180" y="145" fill="#64748b" font-family="monospace" font-size="14">bash - terminal - 3:42 AM</text>
        
        <!-- Terminal Code with Errors -->
        <text x="120" y="190" fill="#38bdf8" font-family="monospace" font-size="16">$ npm run build</text>
        <text x="120" y="225" fill="#94a3b8" font-family="monospace" font-size="15">> compiling production bundle...</text>
        <text x="120" y="260" fill="#ef4444" font-family="monospace" font-size="16" font-weight="bold">FATAL ERROR: Ineffective mark-compacts near heap limit</text>
        <text x="120" y="295" fill="#ef4444" font-family="monospace" font-size="15">Allocation failed - JavaScript heap out of memory</text>
        <text x="120" y="335" fill="#eab308" font-family="monospace" font-size="15">    at Module._compile (internal/modules/cjs/loader.js:895:18)</text>
        <text x="120" y="370" fill="#eab308" font-family="monospace" font-size="15">    at Object.Module._extensions..js (line 404:21)</text>
        
        <!-- Glowing Red Panic Bug -->
        <g transform="translate(480, 290)">
          <circle cx="90" cy="120" r="70" fill="#ef4444" opacity="0.15" filter="url(#glow)"/>
          <path d="M 60 90 Q 90 60 120 90 Q 140 130 90 150 Q 40 130 60 90" fill="#ef4444"/>
          <!-- Bug Eyes -->
          <circle cx="75" cy="95" r="9" fill="#ffffff"/>
          <circle cx="75" cy="95" r="4" fill="#000000"/>
          <circle cx="105" cy="95" r="9" fill="#ffffff"/>
          <circle cx="105" cy="95" r="4" fill="#000000"/>
          <!-- Bug Antennae -->
          <path d="M 70 80 Q 55 50 40 55" stroke="#ef4444" stroke-width="4" fill="none"/>
          <path d="M 110 80 Q 125 50 140 55" stroke="#ef4444" stroke-width="4" fill="none"/>
          <!-- Bug Legs -->
          <path d="M 50 100 L 25 95 M 50 120 L 20 125 M 50 140 L 25 150" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
          <path d="M 130 100 L 155 95 M 130 120 L 160 125 M 130 140 L 155 150" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
        </g>

        <!-- Steaming Coffee Cup -->
        <g transform="translate(130, 420)">
          <!-- Steam -->
          <path d="M 30 10 Q 35 0 30 -10 Q 25 -20 30 -30" stroke="#94a3b8" stroke-width="2.5" fill="none" opacity="0.6"/>
          <path d="M 45 15 Q 50 5 45 -5 Q 40 -15 45 -25" stroke="#94a3b8" stroke-width="2.5" fill="none" opacity="0.6"/>
          <!-- Cup Body -->
          <path d="M 15 20 L 60 20 L 55 65 Q 53 75 37 75 Q 22 75 20 65 Z" fill="#0284c7"/>
          <path d="M 60 30 Q 75 30 75 45 Q 75 60 56 60" stroke="#0284c7" stroke-width="4" fill="none"/>
          <text x="24" y="52" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold">#DEV</text>
        </g>

        <!-- Digital Clock Glowing 03:42 AM -->
        <rect x="520" y="510" width="160" height="50" rx="8" fill="#090d16" stroke="#22c55e" stroke-width="1.5"/>
        <text x="600" y="542" fill="#22c55e" font-family="monospace" font-size="22" font-weight="bold" text-anchor="middle" filter="url(#glow)">03:42 AM</text>
      </svg>
    `
  },

  works_on_machine: {
    id: 'works_on_machine',
    title: 'It Works On My Machine',
    getSvg: () => `
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <linearGradient id="serverFire" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#b91c1c"/>
            <stop offset="50%" stop-color="#f97316"/>
            <stop offset="100%" stop-color="#fde047"/>
          </linearGradient>
          <linearGradient id="cloudGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e1b4b"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="800" height="800" fill="url(#cloudGrad)"/>
        
        <!-- Production Server Rack (On Fire!) -->
        <rect x="420" y="160" width="280" height="460" rx="8" fill="#1e293b" stroke="#334155" stroke-width="4"/>
        <text x="560" y="195" fill="#f87171" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">PROD_CLUSTER [US-EAST-1]</text>
        
        <!-- Server slots -->
        <g stroke="#0f172a" stroke-width="2">
          <rect x="440" y="210" width="240" height="50" rx="4" fill="#0f172a"/>
          <circle cx="460" cy="235" r="5" fill="#ef4444"/>
          <circle cx="480" cy="235" r="5" fill="#ef4444"/>
          
          <rect x="440" y="270" width="240" height="50" rx="4" fill="#0f172a"/>
          <circle cx="460" cy="295" r="5" fill="#ef4444"/>
          <circle cx="480" cy="295" r="5" fill="#eab308"/>

          <rect x="440" y="330" width="240" height="50" rx="4" fill="#0f172a"/>
          <circle cx="460" cy="355" r="5" fill="#ef4444"/>
          
          <rect x="440" y="390" width="240" height="50" rx="4" fill="#0f172a"/>
          <rect x="440" y="450" width="240" height="50" rx="4" fill="#0f172a"/>
        </g>

        <!-- Big Cartoon Flames Over Server -->
        <path d="M 450 480 Q 420 320 480 340 Q 460 220 540 280 Q 560 160 630 250 Q 700 200 680 380 Q 730 420 700 500 Z" fill="url(#serverFire)" opacity="0.88"/>
        <path d="M 480 470 Q 460 360 510 370 Q 520 280 570 330 Q 620 270 640 370 Q 670 430 650 490 Z" fill="#fde047" opacity="0.9"/>
        <text x="560" y="410" fill="#7f1d1d" font-family="Impact" font-size="28" text-anchor="middle">HTTP 500 CRASH</text>

        <!-- Peaceful Developer Laptop on Desk -->
        <rect x="80" y="520" width="300" height="20" rx="6" fill="#475569"/>
        <!-- Laptop screen -->
        <rect x="110" y="310" width="240" height="170" rx="10" fill="#090d16" stroke="#94a3b8" stroke-width="4"/>
        <rect x="125" y="325" width="210" height="140" fill="#022c22"/>
        <!-- Terminal inside happy laptop -->
        <text x="140" y="355" fill="#34d399" font-family="monospace" font-size="12" font-weight="bold">LOCAL ENVIRONMENT</text>
        <text x="140" y="380" fill="#10b981" font-family="monospace" font-size="12">✔ 892 tests passed</text>
        <text x="140" y="405" fill="#10b981" font-family="monospace" font-size="12">✔ 0 vulnerabilities</text>
        <text x="140" y="435" fill="#38bdf8" font-family="monospace" font-size="14" font-weight="bold">Status: PERFECT! :)</text>
        
        <!-- Laptop base -->
        <polygon points="90,490 370,490 350,510 110,510" fill="#cbd5e1"/>
        <rect x="200" y="495" width="60" height="6" rx="3" fill="#64748b"/>
        
        <!-- Speech Bubble from Laptop -->
        <path d="M 230 290 Q 250 250 210 240 L 320 240 Q 340 240 340 260 L 340 280 Q 340 300 300 300 Z" fill="#ffffff"/>
        <text x="270" y="270" fill="#0f172a" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">"Works fine here!"</text>
      </svg>
    `
  },

  hod_review: {
    id: 'hod_review',
    title: 'When HoD Asks For Project Updates',
    getSvg: () => `
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <linearGradient id="bgHOD" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="100%" stop-color="#1e1b4b"/>
          </linearGradient>
        </defs>
        <rect width="800" height="800" fill="url(#bgHOD)"/>
        
        <!-- Project Presentation Projector Screen -->
        <rect x="120" y="90" width="560" height="380" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="6"/>
        <rect x="120" y="90" width="560" height="50" fill="#1e293b"/>
        <text x="400" y="125" fill="#f8fafc" font-family="'Space Grotesk', sans-serif" font-size="20" font-weight="bold" text-anchor="middle">FINAL CAPSTONE PROJECT DEMO</text>
        
        <!-- Donut / Pie Chart on screen -->
        <!-- Slice 1: Figma & PPT (75%) -->
        <path d="M 280 280 L 280 180 A 100 100 0 1 1 200 330 Z" fill="#ec4899"/>
        <!-- Slice 2: Thinking of project name (20%) -->
        <path d="M 280 280 L 200 330 A 100 100 0 0 1 240 185 Z" fill="#8b5cf6"/>
        <!-- Slice 3: Actual Working Backend Code (5%) -->
        <path d="M 280 280 L 240 185 A 100 100 0 0 1 280 180 Z" fill="#22c55e"/>

        <!-- Legend -->
        <g font-family="monospace" font-size="14" font-weight="bold">
          <rect x="420" y="210" width="20" height="20" rx="4" fill="#ec4899"/>
          <text x="450" y="226" fill="#1e293b">75% Figma &amp; Slides</text>

          <rect x="420" y="260" width="20" height="20" rx="4" fill="#8b5cf6"/>
          <text x="450" y="276" fill="#1e293b">20% Debating Name</text>

          <rect x="420" y="310" width="20" height="20" rx="4" fill="#22c55e"/>
          <text x="450" y="326" fill="#1e293b">5% Actual Code</text>

          <rect x="420" y="360" width="20" height="20" rx="4" fill="#ef4444"/>
          <text x="450" y="376" fill="#ef4444">0% Deployed Backend</text>
        </g>

        <!-- Anxious Student with Sweating drops -->
        <g transform="translate(180, 500)">
          <!-- Body -->
          <rect x="0" y="100" width="120" height="180" rx="20" fill="#3b82f6"/>
          <!-- Head -->
          <circle cx="60" cy="50" r="50" fill="#fed7aa"/>
          <!-- Panicked Eyes -->
          <circle cx="45" cy="45" r="12" fill="#ffffff" stroke="#000" stroke-width="2"/>
          <circle cx="45" cy="45" r="4" fill="#000000"/>
          <circle cx="75" cy="45" r="12" fill="#ffffff" stroke="#000" stroke-width="2"/>
          <circle cx="75" cy="45" r="4" fill="#000000"/>
          <!-- Anxious squiggly mouth -->
          <path d="M 40 75 Q 50 65 60 75 Q 70 85 80 75" stroke="#000" stroke-width="3" fill="none"/>
          <!-- Giant Sweat Drop -->
          <path d="M 110 30 Q 125 45 110 60 Q 95 45 110 30 Z" fill="#38bdf8"/>
        </g>

        <!-- Strict Professor / HoD Silhouette with Glasses -->
        <g transform="translate(520, 480)">
          <!-- Suit -->
          <polygon points="50,110 170,110 180,260 40,260" fill="#0f172a"/>
          <!-- Tie -->
          <polygon points="105,110 115,110 120,200 110,220 100,200" fill="#dc2626"/>
          <!-- Head -->
          <circle cx="110" cy="50" r="46" fill="#fcd34d"/>
          <!-- Stern Glasses -->
          <rect x="80" y="35" width="24" height="16" rx="2" fill="none" stroke="#0f172a" stroke-width="4"/>
          <rect x="116" y="35" width="24" height="16" rx="2" fill="none" stroke="#0f172a" stroke-width="4"/>
          <line x1="104" y1="43" x2="116" y2="43" stroke="#0f172a" stroke-width="4"/>
          <!-- Stern mouth -->
          <line x1="90" y1="75" x2="130" y2="75" stroke="#0f172a" stroke-width="4"/>
          <text x="110" y="-10" fill="#fcd34d" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">"Now run the database..."</text>
        </g>
      </svg>
    `
  },

  force_push: {
    id: 'force_push',
    title: 'Git Push --Force',
    getSvg: () => `
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <linearGradient id="nukeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#18181b"/>
            <stop offset="100%" stop-color="#27272a"/>
          </linearGradient>
          <radialGradient id="btnGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="70%" stop-color="#991b1b"/>
            <stop offset="100%" stop-color="#450a0a"/>
          </radialGradient>
        </defs>
        <rect width="800" height="800" fill="url(#nukeGrad)"/>
        
        <!-- Hazard Stripes Border -->
        <g fill="#eab308">
          <polygon points="40,40 80,40 40,80"/>
          <polygon points="120,40 160,40 40,160 40,120"/>
          <polygon points="200,40 240,40 40,240 40,200"/>
          <polygon points="760,40 760,80 720,40"/>
          <polygon points="760,120 760,160 640,40 680,40"/>
        </g>

        <!-- Command Prompt Dialog Box -->
        <rect x="100" y="110" width="600" height="150" rx="10" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
        <text x="130" y="160" fill="#a1a1aa" font-family="monospace" font-size="18">$ git checkout main</text>
        <text x="130" y="195" fill="#f43f5e" font-family="monospace" font-size="20" font-weight="bold">$ git push origin main --force</text>
        <text x="130" y="235" fill="#eab308" font-family="monospace" font-size="14">WARNING: Overwriting 142 remote commits by 6 teammates...</text>

        <!-- Giant Red Emergency Button Pedestal -->
        <ellipse cx="400" cy="510" rx="200" ry="90" fill="#18181b" stroke="#ef4444" stroke-width="6"/>
        <ellipse cx="400" cy="495" rx="170" ry="75" fill="#27272a"/>
        
        <!-- The Giant Glowing Red Button -->
        <ellipse cx="400" cy="470" rx="140" ry="60" fill="url(#btnGlow)"/>
        <ellipse cx="400" cy="455" rx="130" ry="50" fill="#f87171"/>
        <text x="400" y="465" fill="#ffffff" font-family="Impact" font-size="32" font-weight="bold" text-anchor="middle" letter-spacing="2">FORCE PUSH</text>

        <!-- Warning Icons -->
        <polygon points="400,290 350,370 450,370" fill="#eab308" stroke="#ca8a04" stroke-width="3"/>
        <text x="400" y="355" fill="#000" font-family="sans-serif" font-size="32" font-weight="bold" text-anchor="middle">!</text>

        <!-- Exploding Branch Graphics -->
        <g stroke="#ef4444" stroke-width="4" stroke-linecap="round">
          <line x1="200" y1="620" x2="270" y2="670"/>
          <line x1="600" y1="620" x2="530" y2="670"/>
        </g>
        <text x="400" y="650" fill="#fca5a5" font-family="monospace" font-size="16" text-anchor="middle">"What could possibly go wrong?"</text>
      </svg>
    `
  },

  coffee_pipeline: {
    id: 'coffee_pipeline',
    title: 'Coffee to Code Pipeline',
    getSvg: () => `
      <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <defs>
          <linearGradient id="bgLab" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#090d16"/>
            <stop offset="100%" stop-color="#111827"/>
          </linearGradient>
          <linearGradient id="espressoGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#78350f"/>
            <stop offset="100%" stop-color="#451a03"/>
          </linearGradient>
        </defs>
        <rect width="800" height="800" fill="url(#bgLab)"/>
        
        <!-- Binary Rain Background -->
        <g fill="#10b981" opacity="0.18" font-family="monospace" font-size="12">
          <text x="80" y="100">01000011 01001111 01000110</text>
          <text x="80" y="140">01000110 01000101 01000101</text>
          <text x="500" y="100">01000011 01001111 01000100</text>
          <text x="500" y="140">01000101 00100001 00100001</text>
        </g>

        <!-- Huge Neon Chemistry Flask of Espresso -->
        <path d="M 230 180 L 290 180 L 290 280 L 390 470 Q 400 490 380 510 L 140 510 Q 120 490 130 470 L 230 280 Z" fill="#1f293b" stroke="#38bdf8" stroke-width="6"/>
        <!-- Liquid in Flask -->
        <path d="M 152 490 L 368 490 L 310 380 L 210 380 Z" fill="url(#espressoGrad)"/>
        <!-- Coffee bubble sparkles -->
        <circle cx="250" cy="450" r="10" fill="#fbbf24" opacity="0.7"/>
        <circle cx="280" cy="420" r="6" fill="#fbbf24" opacity="0.8"/>
        <circle cx="220" cy="440" r="8" fill="#fbbf24" opacity="0.6"/>

        <text x="260" y="470" fill="#fef3c7" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">CAFFEINE (99.8%)</text>

        <!-- Neon Tube Cable Transferring Coffee to CPU -->
        <path d="M 380 500 C 460 500, 420 330, 520 330" fill="none" stroke="#22c55e" stroke-width="8" stroke-linecap="round"/>
        
        <!-- Giant Microprocessor (The Student's Brain) -->
        <rect x="520" y="270" width="180" height="180" rx="16" fill="#030712" stroke="#22c55e" stroke-width="5"/>
        <rect x="550" y="300" width="120" height="120" rx="8" fill="#064e3b"/>
        
        <!-- CPU Pins -->
        <g stroke="#eab308" stroke-width="4">
          <line x1="500" y1="310" x2="520" y2="310"/>
          <line x1="500" y1="360" x2="520" y2="360"/>
          <line x1="500" y1="410" x2="520" y2="410"/>
          <line x1="700" y1="310" x2="720" y2="310"/>
          <line x1="700" y1="360" x2="720" y2="360"/>
          <line x1="700" y1="410" x2="720" y2="410"/>
        </g>

        <!-- Text on CPU -->
        <text x="610" y="350" fill="#34d399" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">HACKER_CPU</text>
        <text x="610" y="380" fill="#ffffff" font-family="monospace" font-size="20" font-weight="bold" text-anchor="middle">100% UTIL</text>

        <!-- Syntax Stream Output -->
        <g font-family="monospace" font-size="15" font-weight="bold" fill="#38bdf8">
          <text x="240" y="590">> while (hackathon.inProgress()) {</text>
          <text x="280" y="620">coffee.drink();</text>
          <text x="280" y="650">bugs.multiply();</text>
          <text x="240" y="680">}</text>
        </g>
      </svg>
    `
  }
};

// ==========================================
// 3. JOKE GENERATOR (PRESET PAIRS)
// ==========================================
const DEV_MEME_JOKES = [
  { top: "WHEN YOU FIX A BUG AT 3 AM", bottom: "AND 10 NEW BUGS SPAWN" },
  { top: "IT WORKED ON MY MACHINE", bottom: "SO WE'RE SHIPPING MY LAPTOP" },
  { top: "WHEN THE HOD SAYS", bottom: "'NOW DEMO THE DATABASE LIVE'" },
  { top: "PUSHING TO MAIN BRANCH", bottom: "5 MINUTES BEFORE JUDGING" },
  { top: "HACKATHON IDEA: FULL STACK AGI", bottom: "FINAL SUBMISSION: STATIC HTML FORM" },
  { top: "99 LITTLE BUGS IN THE CODE", bottom: "FIX ONE DOWN, 127 BUGS IN THE CODE" },
  { top: "CSS IS AWESOME", bottom: "UNTIL YOU TRY TO CENTER A DIV" },
  { top: "WHEN STACK OVERFLOW GOES DOWN", bottom: "GUESS I AM NOT A DEVELOPER ANYMORE" }
];

// ==========================================
// 4. DOM ELEMENTS
// ==========================================
const canvas = document.getElementById('memeCanvas');
const ctx = canvas.getContext('2d');
const topTextInput = document.getElementById('topTextInput');
const bottomTextInput = document.getElementById('bottomTextInput');
const clearTopBtn = document.getElementById('clearTopTextBtn');
const clearBottomBtn = document.getElementById('clearBottomTextBtn');
const fontSizeSlider = document.getElementById('fontSizeSlider');
const fontSizeBadge = document.getElementById('fontSizeBadge');
const textColorPicker = document.getElementById('textColorPicker');
const textColorHex = document.getElementById('textColorHex');
const strokeColorPicker = document.getElementById('strokeColorPicker');
const strokeColorHex = document.getElementById('strokeColorHex');
const fontFamilySelect = document.getElementById('fontFamilySelect');
const uppercaseToggleBtn = document.getElementById('uppercaseToggleBtn');
const casingLabel = document.getElementById('casingLabel');
const casingStatusDot = document.getElementById('casingStatusDot');
const downloadBtn = document.getElementById('downloadBtn');
const copyClipboardBtn = document.getElementById('copyClipboardBtn');
const randomMemeBtn = document.getElementById('randomMemeBtn');
const resetPositionBtn = document.getElementById('resetPositionBtn');
const imageUpload = document.getElementById('imageUpload');
const templateGrid = document.getElementById('templateGrid');
const currentSourceLabel = document.getElementById('currentSourceLabel');
const canvasDimLabel = document.getElementById('canvasDimLabel');
const dragStatus = document.getElementById('dragStatus');
const activeSelectionInfo = document.getElementById('activeSelectionInfo');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');

// ==========================================
// 5. INITIALIZATION
// ==========================================
function init() {
  loadTemplate('debugging');
  setupEventListeners();
  updateUIFromState();
}

/**
 * Loads an SVG template into state.imageObj
 */
function loadTemplate(templateId) {
  const template = TEMPLATES[templateId];
  if (!template) return;

  state.activeTemplateId = templateId;
  state.isCustomImage = false;
  currentSourceLabel.textContent = `Template: ${template.title}`;

  // Update template grid UI active styling
  document.querySelectorAll('.template-btn').forEach(btn => {
    if (btn.dataset.templateId === templateId) {
      btn.classList.add('border-cyber-green', 'shadow-[0_0_12px_rgba(0,255,136,0.4)]');
      btn.classList.remove('border-cyber-border');
    } else {
      btn.classList.remove('border-cyber-green', 'shadow-[0_0_12px_rgba(0,255,136,0.4)]');
      btn.classList.add('border-cyber-border');
    }
  });

  const svgXml = template.getSvg();
  const blob = new Blob([svgXml], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const img = new Image();
  img.onload = () => {
    state.imageObj = img;
    canvas.width = 800;
    canvas.height = 800;
    canvasDimLabel.textContent = `${canvas.width} × ${canvas.height}`;
    
    // Position texts appropriately if not manually repositioned
    if (!state.texts.top.isCustomPos) {
      state.texts.top.x = canvas.width / 2;
      state.texts.top.y = 80;
    }
    if (!state.texts.bottom.isCustomPos) {
      state.texts.bottom.x = canvas.width / 2;
      state.texts.bottom.y = canvas.height - 60;
    }
    
    renderCanvas();
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

/**
 * Handle custom file uploads (PNG, JPG, WEBP)
 */
function handleCustomImageUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      state.isCustomImage = true;
      state.imageObj = img;
      state.activeTemplateId = null;
      currentSourceLabel.textContent = `Custom: ${file.name}`;

      // Deselect all template buttons
      document.querySelectorAll('.template-btn').forEach(btn => {
        btn.classList.remove('border-cyber-green', 'shadow-[0_0_12px_rgba(0,255,136,0.4)]');
        btn.classList.add('border-cyber-border');
      });

      // Maintain high quality while keeping max bounds reasonable (max 1000px)
      const maxDim = 900;
      let targetW = img.width;
      let targetH = img.height;

      if (targetW > maxDim || targetH > maxDim) {
        if (targetW > targetH) {
          targetH = Math.round((targetH / targetW) * maxDim);
          targetW = maxDim;
        } else {
          targetW = Math.round((targetW / targetH) * maxDim);
          targetH = maxDim;
        }
      }

      canvas.width = Math.max(targetW, 400);
      canvas.height = Math.max(targetH, 400);
      canvasDimLabel.textContent = `${canvas.width} × ${canvas.height}`;

      // Adapt text coordinates
      if (!state.texts.top.isCustomPos) {
        state.texts.top.x = canvas.width / 2;
        state.texts.top.y = Math.round(canvas.height * 0.12);
      }
      if (!state.texts.bottom.isCustomPos) {
        state.texts.bottom.x = canvas.width / 2;
        state.texts.bottom.y = Math.round(canvas.height * 0.90);
      }

      renderCanvas();
      showToast(`Image loaded: ${file.name}`);
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

// ==========================================
// 6. CANVAS RENDERING ENGINE
// ==========================================
/**
 * Wraps text into multiple lines if it exceeds maxWidth
 */
function getWrappedLines(text, maxWidth, fontString) {
  ctx.save();
  ctx.font = fontString;
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    const metrics = ctx.measureText(testLine);
    
    if (metrics.width > maxWidth && currentLine !== '') {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }
  ctx.restore();
  return lines;
}

/**
 * Main Render Pipeline
 */
function renderCanvas() {
  if (!ctx) return;

  // 1. Clear background
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 2. Draw Background Image
  if (state.imageObj) {
    ctx.drawImage(state.imageObj, 0, 0, canvas.width, canvas.height);
  } else {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  // 3. Render Meme Texts
  renderMemeText('top');
  renderMemeText('bottom');

  // 4. Render Active Hover/Drag Bounding Box (Only during preview, never during export!)
  if (!state.isExporting) {
    const activeId = state.draggingTextId || state.hoveredTextId;
    if (activeId && state.texts[activeId].text.trim() !== '') {
      drawTextSelectionBox(state.texts[activeId]);
    }
  }
}

/**
 * Renders a specific text element with multi-line wrap, stroke, and fill
 */
function renderMemeText(textKey) {
  const item = state.texts[textKey];
  let rawText = item.text || '';
  if (state.isUpperCase) {
    rawText = rawText.toUpperCase();
  }

  if (!rawText.trim()) {
    item.bounds = { x: item.x, y: item.y, width: 0, height: 0 };
    return;
  }

  const fontSize = state.fontSize;
  const fontFamily = state.fontFamily;
  const fontString = `bold ${fontSize}px ${fontFamily}`;
  const lineHeight = fontSize * 1.15;
  const maxWidth = canvas.width * 0.90;

  const lines = getWrappedLines(rawText, maxWidth, fontString);
  if (lines.length === 0) return;

  ctx.save();
  ctx.font = fontString;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = Math.max(3, state.strokeWidth);
  ctx.strokeStyle = state.strokeColor;
  ctx.fillStyle = state.textColor;
  ctx.lineJoin = 'miter';
  ctx.miterLimit = 2;

  // Compute text block dimensions for hit-testing bounds
  let maxLineWidth = 0;
  lines.forEach(line => {
    const w = ctx.measureText(line).width;
    if (w > maxLineWidth) maxLineWidth = w;
  });

  const totalHeight = lines.length * lineHeight;
  const startY = item.y - ((lines.length - 1) * lineHeight) / 2;

  // Draw Stroke and Fill for each line
  lines.forEach((line, index) => {
    const lineY = startY + index * lineHeight;
    // Outline first for crisp legibility
    ctx.strokeText(line, item.x, lineY);
    // Fill text on top
    ctx.fillText(line, item.x, lineY);
  });

  ctx.restore();

  // Save bounding box for hit-testing
  const padding = 12;
  item.bounds = {
    x: item.x - maxLineWidth / 2 - padding,
    y: startY - lineHeight / 2 - padding,
    width: maxLineWidth + padding * 2,
    height: totalHeight + padding * 2
  };
}

/**
 * Draws a cyberpunk dashed bounding box around the active text
 */
function drawTextSelectionBox(item) {
  if (!item.bounds || item.bounds.width === 0) return;

  ctx.save();
  ctx.strokeStyle = '#00ff88';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 6]);
  ctx.strokeRect(item.bounds.x, item.bounds.y, item.bounds.width, item.bounds.height);

  // Four corner cyber handles
  ctx.fillStyle = '#00e5ff';
  const handleSize = 6;
  ctx.fillRect(item.bounds.x - handleSize/2, item.bounds.y - handleSize/2, handleSize, handleSize);
  ctx.fillRect(item.bounds.x + item.bounds.width - handleSize/2, item.bounds.y - handleSize/2, handleSize, handleSize);
  ctx.fillRect(item.bounds.x - handleSize/2, item.bounds.y + item.bounds.height - handleSize/2, handleSize, handleSize);
  ctx.fillRect(item.bounds.x + item.bounds.width - handleSize/2, item.bounds.y + item.bounds.height - handleSize/2, handleSize, handleSize);

  ctx.restore();
}

// ==========================================
// 7. DRAG-AND-DROP & HIT TESTING SYSTEM
// ==========================================
/**
 * Translates client mouse/touch coordinates to internal Canvas coordinates
 */
function getCanvasCoords(event) {
  const rect = canvas.getBoundingClientRect();
  const clientX = event.touches ? event.touches[0].clientX : event.clientX;
  const clientY = event.touches ? event.touches[0].clientY : event.clientY;

  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;

  return {
    x: (clientX - rect.left) * scaleX,
    y: (clientY - rect.top) * scaleY
  };
}

/**
 * Checks if a point (x, y) is inside a text bounding box
 */
function isPointInBounds(x, y, bounds) {
  if (!bounds || bounds.width === 0) return false;
  return (
    x >= bounds.x &&
    x <= bounds.x + bounds.width &&
    y >= bounds.y &&
    y <= bounds.y + bounds.height
  );
}

/**
 * Finds which text item is hit at coordinates (x, y)
 */
function getHitTextId(coords) {
  // Check bottom first (often on top in z-order), then top
  if (isPointInBounds(coords.x, coords.y, state.texts.bottom.bounds)) {
    return 'bottom';
  }
  if (isPointInBounds(coords.x, coords.y, state.texts.top.bounds)) {
    return 'top';
  }
  return null;
}

function handleDragStart(e) {
  const coords = getCanvasCoords(e);
  const hitId = getHitTextId(coords);

  if (hitId) {
    if (e.type === 'touchstart') e.preventDefault(); // prevent unwanted scrolling on touch
    state.draggingTextId = hitId;
    state.hoveredTextId = hitId;
    state.texts[hitId].isCustomPos = true;

    state.dragOffset = {
      x: coords.x - state.texts[hitId].x,
      y: coords.y - state.texts[hitId].y
    };

    canvas.style.cursor = 'grabbing';
    dragStatus.textContent = `DRAGGING: ${state.texts[hitId].name.toUpperCase()}`;
    dragStatus.classList.add('text-cyber-green');
    activeSelectionInfo.textContent = `Moving: ${state.texts[hitId].name} (${Math.round(state.texts[hitId].x)}, ${Math.round(state.texts[hitId].y)})`;

    renderCanvas();
  }
}

function handleDragMove(e) {
  const coords = getCanvasCoords(e);

  if (state.draggingTextId) {
    if (e.type === 'touchmove') e.preventDefault();
    const item = state.texts[state.draggingTextId];

    // Constrain position within canvas boundaries
    const newX = coords.x - state.dragOffset.x;
    const newY = coords.y - state.dragOffset.y;
    item.x = Math.max(30, Math.min(canvas.width - 30, newX));
    item.y = Math.max(30, Math.min(canvas.height - 30, newY));

    activeSelectionInfo.textContent = `Moving: ${item.name} (${Math.round(item.x)}, ${Math.round(item.y)})`;
    renderCanvas();
  } else {
    // Hover feedback
    const hitId = getHitTextId(coords);
    if (hitId !== state.hoveredTextId) {
      state.hoveredTextId = hitId;
      canvas.style.cursor = hitId ? 'grab' : 'default';
      dragStatus.textContent = hitId ? `HOVER: ${state.texts[hitId].name.toUpperCase()}` : 'DRAG_HANDLE: IDLE';
      activeSelectionInfo.textContent = hitId ? `Click & Drag ${state.texts[hitId].name}` : 'Select text to reposition';
      renderCanvas();
    }
  }
}

function handleDragEnd() {
  if (state.draggingTextId) {
    const item = state.texts[state.draggingTextId];
    activeSelectionInfo.textContent = `${item.name} set at (${Math.round(item.x)}, ${Math.round(item.y)})`;
    state.draggingTextId = null;
    canvas.style.cursor = state.hoveredTextId ? 'grab' : 'default';
    dragStatus.textContent = 'DRAG_HANDLE: IDLE';
    dragStatus.classList.remove('text-cyber-green');
    renderCanvas();
  }
}

// ==========================================
// 8. EXPORT & DOWNLOAD
// ==========================================
function downloadMeme() {
  // 1. Temporarily disable bounding boxes
  state.isExporting = true;
  renderCanvas();

  // 2. Generate clean PNG
  try {
    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    link.download = `hackathon-meme-${timestamp}.png`;
    link.href = dataURL;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('🚀 Meme exported successfully as PNG!');
  } catch (err) {
    console.error('Export error:', err);
    showToast('⚠️ Export failed: Canvas may be tainted by external images.');
  } finally {
    state.isExporting = false;
    renderCanvas();
  }
}

async function copyToClipboard() {
  state.isExporting = true;
  renderCanvas();

  try {
    if (canvas.toBlob && navigator.clipboard && window.ClipboardItem) {
      canvas.toBlob(async (blob) => {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob })
          ]);
          showToast('📋 Meme copied to clipboard!');
        } catch (clipErr) {
          console.warn('Clipboard write error:', clipErr);
          fallbackCopyToast();
        }
      }, 'image/png');
    } else {
      fallbackCopyToast();
    }
  } catch (err) {
    console.error('Clipboard copy failed:', err);
    fallbackCopyToast();
  } finally {
    state.isExporting = false;
    renderCanvas();
  }
}

function fallbackCopyToast() {
  showToast('Tip: Use "Download Meme" or right-click to copy image!');
}

function showToast(msg) {
  if (!toast) return;
  toastMessage.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

// ==========================================
// 9. EVENT LISTENERS & UI SYNC
// ==========================================
function setupEventListeners() {
  // Text Inputs
  topTextInput.addEventListener('input', (e) => {
    state.texts.top.text = e.target.value;
    renderCanvas();
  });

  bottomTextInput.addEventListener('input', (e) => {
    state.texts.bottom.text = e.target.value;
    renderCanvas();
  });

  clearTopBtn.addEventListener('click', () => {
    topTextInput.value = '';
    state.texts.top.text = '';
    renderCanvas();
  });

  clearBottomBtn.addEventListener('click', () => {
    bottomTextInput.value = '';
    state.texts.bottom.text = '';
    renderCanvas();
  });

  // Font Size Slider
  fontSizeSlider.addEventListener('input', (e) => {
    state.fontSize = parseInt(e.target.value, 10);
    fontSizeBadge.textContent = `${state.fontSize}px`;
    renderCanvas();
  });

  // Text Fill Color Picker
  textColorPicker.addEventListener('input', (e) => {
    state.textColor = e.target.value;
    textColorHex.textContent = e.target.value.toUpperCase();
    renderCanvas();
  });

  // Stroke Color Picker
  strokeColorPicker.addEventListener('input', (e) => {
    state.strokeColor = e.target.value;
    strokeColorHex.textContent = e.target.value.toUpperCase();
    renderCanvas();
  });

  // Font Family Dropdown
  fontFamilySelect.addEventListener('change', (e) => {
    state.fontFamily = e.target.value;
    renderCanvas();
  });

  // Uppercase Toggle
  uppercaseToggleBtn.addEventListener('click', () => {
    state.isUpperCase = !state.isUpperCase;
    if (state.isUpperCase) {
      casingLabel.textContent = 'ALL CAPS ON';
      casingStatusDot.className = 'w-1.5 h-1.5 rounded-full bg-cyber-green';
      uppercaseToggleBtn.classList.remove('text-slate-400');
      uppercaseToggleBtn.classList.add('text-cyber-green');
    } else {
      casingLabel.textContent = 'ALL CAPS OFF';
      casingStatusDot.className = 'w-1.5 h-1.5 rounded-full bg-slate-500';
      uppercaseToggleBtn.classList.remove('text-cyber-green');
      uppercaseToggleBtn.classList.add('text-slate-400');
    }
    renderCanvas();
  });

  // Reset Positions Button
  resetPositionBtn.addEventListener('click', () => {
    state.texts.top.isCustomPos = false;
    state.texts.bottom.isCustomPos = false;
    state.texts.top.x = canvas.width / 2;
    state.texts.top.y = Math.round(canvas.height * 0.12);
    state.texts.bottom.x = canvas.width / 2;
    state.texts.bottom.y = Math.round(canvas.height * 0.90);
    activeSelectionInfo.textContent = 'Positions reset to top and bottom';
    renderCanvas();
    showToast('Positions reset to default');
  });

  // Random Joke Shuffler
  randomMemeBtn.addEventListener('click', () => {
    const joke = DEV_MEME_JOKES[Math.floor(Math.random() * DEV_MEME_JOKES.length)];
    topTextInput.value = joke.top;
    bottomTextInput.value = joke.bottom;
    state.texts.top.text = joke.top;
    state.texts.bottom.text = joke.bottom;
    renderCanvas();
    showToast('🎲 Joke shuffled!');
  });

  // Custom Image Upload
  imageUpload.addEventListener('change', handleCustomImageUpload);

  // Template Buttons Click
  templateGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.template-btn');
    if (btn && btn.dataset.templateId) {
      loadTemplate(btn.dataset.templateId);
    }
  });

  // Export Buttons
  downloadBtn.addEventListener('click', downloadMeme);
  copyClipboardBtn.addEventListener('click', copyToClipboard);

  // Canvas Mouse Dragging
  canvas.addEventListener('mousedown', handleDragStart);
  window.addEventListener('mousemove', handleDragMove);
  window.addEventListener('mouseup', handleDragEnd);

  // Canvas Touch Dragging (Mobile support)
  canvas.addEventListener('touchstart', handleDragStart, { passive: false });
  window.addEventListener('touchmove', handleDragMove, { passive: false });
  window.addEventListener('touchend', handleDragEnd);
}

function updateUIFromState() {
  fontSizeBadge.textContent = `${state.fontSize}px`;
  fontSizeSlider.value = state.fontSize;
  textColorPicker.value = state.textColor;
  textColorHex.textContent = state.textColor.toUpperCase();
  strokeColorPicker.value = state.strokeColor;
  strokeColorHex.textContent = state.strokeColor.toUpperCase();
}

// Start on DOM ready
document.addEventListener('DOMContentLoaded', init);
