import re

svg_content = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 700" width="100%" height="100%">
  <defs>
    <!-- Gold Gradient for inner bevel shadow -->
    <linearGradient id="goldBevel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E5A920" />
      <stop offset="50%" stop-color="#D4971A" />
      <stop offset="100%" stop-color="#B87F10" />
    </linearGradient>

    <!-- Drop Shadow for crisp depth -->
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1B2B4D" flood-opacity="0.08" />
    </filter>

    <!-- Curved Text Paths -->
    <!-- Top Banner Path -->
    <path id="topRibbonPath" d="M 185,190 C 210,105 390,105 415,190" fill="none" />
    <!-- Bottom Banner Path -->
    <path id="bottomRibbonPath" d="M 200,535 C 260,605 380,605 440,535" fill="none" />
  </defs>

  <style>
    .navy-stroke { stroke: #1B2B4D; stroke-width: 8; stroke-linecap: round; stroke-linejoin: round; fill: none; }
    .navy-fill { fill: #1B2B4D; }
    .gold-stroke { stroke: url(#goldBevel); stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; fill: none; }
    .gold-fill { fill: #D4971A; }
    .serif-text { font-family: 'Georgia', 'Times New Roman', serif; font-weight: 700; fill: #1B2B4D; }
    .sans-text { font-family: 'Montserrat', 'Arial', sans-serif; font-weight: 800; fill: #1B2B4D; }
  </style>

  <!-- Background Card -->
  <rect width="700" height="700" fill="#FFFFFF" rx="24" />

  <g filter="url(#softGlow)" transform="translate(10, 10)">

    <!-- ==================== GOLD INNER HIGHLIGHT / BEVEL ==================== -->
    <!-- Inner Gold Outline parallel to the main Om '3' body -->
    <path d="M 205,195 
             C 225,125 375,125 395,195 
             C 410,245 370,295 345,315 
             C 385,335 445,385 425,485 
             C 405,585 245,605 185,525
             C 125,445 85,335 155,295" 
          fill="none" stroke="url(#goldBevel)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity="0.9" />

    <!-- ==================== MAIN NAVY OUTLINE (OM SYMBOL '3') ==================== -->
    
    <!-- TOP RIBBON BANNER OUTLINE -->
    <path d="M 175,200 C 205,100 395,100 425,200 L 415,220 C 390,130 210,130 185,220 Z" 
          fill="#FFFFFF" stroke="#1B2B4D" stroke-width="7" stroke-linejoin="round" />

    <!-- BOTTOM RIBBON BANNER OUTLINE -->
    <path d="M 185,520 C 250,620 390,620 455,520 L 440,500 C 380,590 260,590 200,500 Z" 
          fill="#FFFFFF" stroke="#1B2B4D" stroke-width="7" stroke-linejoin="round" />

    <!-- MAIN OM '3' OUTER BODY STROKES -->
    <path d="M 175,200 
             C 205,85 395,85 425,200 
             C 445,265 395,320 355,340 
             C 410,365 475,420 455,540 
             C 430,645 235,655 165,550
             C 95,445 55,325 145,280" 
          fill="none" stroke="#1B2B4D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" />

    <!-- RIGHT CRESCENT & DOT OF OM -->
    <!-- Crescent (U-Curve) -->
    <path d="M 435,245 C 475,225 525,265 575,225 C 555,295 485,305 435,245 Z" 
          fill="#FFFFFF" stroke="#1B2B4D" stroke-width="7" stroke-linejoin="round" />
    <path d="M 450,250 C 485,235 520,265 560,235 C 540,285 480,295 450,250" 
          fill="none" stroke="#1B2B4D" stroke-width="7" stroke-linecap="round" />

    <!-- Dot above Crescent (Oval) -->
    <ellipse cx="510" cy="180" rx="18" ry="26" fill="#FFFFFF" stroke="#1B2B4D" stroke-width="7" />

    <!-- Right Lower Tail Loop -->
    <path d="M 435,340 C 495,300 595,380 535,480 C 495,540 445,460 485,420" 
          fill="none" stroke="#1B2B4D" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />


    <!-- ==================== BANNER TEXTS ==================== -->
    
    <!-- Top Text: PlaceMate -->
    <text font-size="34" class="serif-text" letter-spacing="1">
      <textPath href="#topRibbonPath" startOffset="50%" text-anchor="middle">PlaceMate</textPath>
    </text>

    <!-- Bottom Text: PlaceMate -->
    <text font-size="34" class="serif-text" letter-spacing="1">
      <textPath href="#bottomRibbonPath" startOffset="50%" text-anchor="middle">PlaceMate</textPath>
    </text>

    <!-- Subtitle Text: JSSATEB -->
    <text x="315" y="628" font-size="20" class="sans-text" letter-spacing="4" text-anchor="middle">
      JSSATEB
    </text>


    <!-- ==================== CENTER STACKED ICONS ==================== -->

    <!-- 1. TOP ICON: HANDSHAKE -->
    <g transform="translate(305, 225) scale(1.1)">
      <!-- Left Cuff -->
      <path d="M -45,-12 L -30,-15 L -30,10 L -45,7 Z" fill="#FFFFFF" stroke="#1B2B4D" stroke-width="3.5" />
      <!-- Left Sleeve Button -->
      <circle cx="-38" cy="-2" r="2" fill="#D4971A" />
      
      <!-- Right Cuff -->
      <path d="M 45,-12 L 30,-15 L 30,10 L 45,7 Z" fill="#FFFFFF" stroke="#1B2B4D" stroke-width="3.5" />
      <!-- Right Sleeve Button -->
      <circle cx="38" cy="-2" r="2" fill="#D4971A" />

      <!-- Left Hand -->
      <path d="M -30,-15 L -12,-22 L 2,-12 L 18,-20 L 30,-15 L 24,-5 L 12,5 L -2,5 L -16,-2 L -30,-5 Z" 
            fill="#FFFFFF" stroke="#1B2B4D" stroke-width="3.5" stroke-linejoin="round" />

      <!-- Clasped Fingers & Knuckles -->
      <path d="M -12,-2 L -4,8 M -4,-2 L 4,8 M 4,-2 L 12,7 M 12,-2 L 18,5" 
            fill="none" stroke="#1B2B4D" stroke-width="3" stroke-linecap="round" />
    </g>


    <!-- 2. MIDDLE ICON: NETWORK GRAPH -->
    <g transform="translate(305, 335) scale(1.15)">
      <!-- Connector Lines -->
      <line x1="0" y1="0" x2="-24" y2="-18" stroke="#1B2B4D" stroke-width="3.5" />
      <line x1="0" y1="0" x2="24" y2="-18" stroke="#1B2B4D" stroke-width="3.5" />
      <line x1="0" y1="0" x2="-30" y2="12" stroke="#1B2B4D" stroke-width="3.5" />
      <line x1="0" y1="0" x2="30" y2="12" stroke="#1B2B4D" stroke-width="3.5" />
      <line x1="0" y1="0" x2="0" y2="28" stroke="#1B2B4D" stroke-width="3.5" />

      <!-- Central Node -->
      <circle cx="0" cy="0" r="9" fill="url(#goldBevel)" stroke="#1B2B4D" stroke-width="3.5" />

      <!-- Outer Nodes -->
      <circle cx="-24" cy="-18" r="7" fill="url(#goldBevel)" stroke="#1B2B4D" stroke-width="3" />
      <circle cx="24" cy="-18" r="7" fill="url(#goldBevel)" stroke="#1B2B4D" stroke-width="3" />
      <circle cx="-30" cy="12" r="7" fill="url(#goldBevel)" stroke="#1B2B4D" stroke-width="3" />
      <circle cx="30" cy="12" r="7" fill="url(#goldBevel)" stroke="#1B2B4D" stroke-width="3" />
      <circle cx="0" cy="28" r="7" fill="url(#goldBevel)" stroke="#1B2B4D" stroke-width="3" />
    </g>


    <!-- 3. BOTTOM ICON: BRIEFCASE WITH LOCK -->
    <g transform="translate(305, 450) scale(1.15)">
      <!-- Briefcase Main Box -->
      <rect x="-32" y="-15" width="64" height="42" rx="6" fill="#FFFFFF" stroke="#1B2B4D" stroke-width="4" />

      <!-- Top Handle -->
      <path d="M -14,-15 L -14,-22 C -14,-26 14,-26 14,-22 L 14,-15" fill="none" stroke="#1B2B4D" stroke-width="3.5" stroke-linecap="round" />

      <!-- Vertical Straps -->
      <line x1="-18" y1="-15" x2="-18" y2="27" stroke="#1B2B4D" stroke-width="2.5" />
      <line x1="18" y1="-15" x2="18" y2="27" stroke="#1B2B4D" stroke-width="2.5" />

      <!-- Center Gold Padlock -->
      <!-- Shackle -->
      <path d="M -5,0 L -5,-5 C -5,-9 5,-9 5,-5 L 5,0" fill="none" stroke="#1B2B4D" stroke-width="2.5" />
      <!-- Body -->
      <rect x="-8" y="0" width="16" height="14" rx="2.5" fill="url(#goldBevel)" stroke="#1B2B4D" stroke-width="2.5" />
      <!-- Keyhole -->
      <circle cx="0" cy="5" r="1.5" fill="#1B2B4D" />
      <line x1="0" y1="5" x2="0" y2="9" stroke="#1B2B4D" stroke-width="1.5" />
    </g>

  </g>
</svg>
"""

with open('public/placemate_logo.svg', 'w') as f:
    f.write(svg_content)

print("SVG created successfully")
