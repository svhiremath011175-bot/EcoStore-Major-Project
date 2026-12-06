const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '../../frontend/images/products');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function createProductSvg({
  id,
  title,
  brand,
  category,
  resinId,
  material,
  weight,
  pcr,
  bgGradStart,
  bgGradEnd,
  accentColor,
  iconSvg
}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${bgGradStart}"/>
      <stop offset="100%" stop-color="${bgGradEnd}"/>
    </linearGradient>
    <linearGradient id="shineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.6"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="labelGrad_${id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${accentColor}"/>
      <stop offset="100%" stop-color="#064e3b"/>
    </linearGradient>
    <filter id="dropShadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#0f172a" flood-opacity="0.16"/>
    </filter>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="10" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <!-- Studio Background -->
  <rect width="600" height="600" fill="url(#bgGrad_${id})"/>
  
  <!-- Subtle Grid Accent -->
  <circle cx="300" cy="300" r="240" fill="none" stroke="#ffffff" stroke-width="2" stroke-opacity="0.15" stroke-dasharray="8 8"/>
  <circle cx="300" cy="300" r="180" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.2"/>
  
  <!-- Studio Pedestal Floor Shadow -->
  <ellipse cx="300" cy="490" rx="170" ry="24" fill="#0f172a" fill-opacity="0.18" filter="url(#dropShadow)"/>

  <!-- Main Product Graphic Illustration -->
  <g filter="url(#dropShadow)">
    ${iconSvg}
  </g>

  <!-- Top Badges Bar -->
  <g transform="translate(30, 36)">
    <!-- Brand Pill -->
    <rect width="130" height="34" rx="17" fill="#ffffff" fill-opacity="0.92" filter="url(#dropShadow)"/>
    <text x="65" y="22" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle">
      ${brand}
    </text>

    <!-- Resin Material Pill -->
    <g transform="translate(410, 0)">
      <rect width="130" height="34" rx="17" fill="${accentColor}" filter="url(#dropShadow)"/>
      <text x="65" y="22" font-family="'JetBrains Mono', monospace" font-size="13" font-weight="800" fill="#ffffff" text-anchor="middle">
        ${material} ${resinId}
      </text>
    </g>
  </g>

  <!-- Bottom Details Glass Overlay -->
  <g transform="translate(30, 505)">
    <rect width="540" height="65" rx="18" fill="#ffffff" fill-opacity="0.94" stroke="#e2e8f0" stroke-width="1.5" filter="url(#dropShadow)"/>
    
    <text x="24" y="30" font-family="'Plus Jakarta Sans', system-ui, sans-serif" font-size="16" font-weight="800" fill="#0f172a">
      ${title.length > 34 ? title.substring(0, 32) + '...' : title}
    </text>
    
    <text x="24" y="49" font-family="'Inter', system-ui, sans-serif" font-size="12" font-weight="600" fill="#64748b">
      Category: <tspan fill="#0f172a" font-weight="700">${category}</tspan> • Packaging: <tspan fill="#059669" font-weight="700">${weight}g (${pcr}% PCR)</tspan>
    </text>

    <!-- Eco Grade Indicator -->
    <g transform="translate(460, 14)">
      <rect width="60" height="36" rx="10" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
      <text x="30" y="23" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="800" fill="#065f46" text-anchor="middle">
        ${pcr >= 50 ? '🌱 A' : resinId === '#3' || resinId === '#6' ? '⚠️ D' : '✓ B'}
      </text>
    </g>
  </g>
</svg>`;
}

// 21 Tailored Product Illustrations
const productsData = [
  {
    id: "p001_soda_bottle",
    title: "2L Soda Beverage Bottle",
    brand: "FizzUp",
    category: "Beverages",
    resinId: "#1",
    material: "PET",
    weight: 50,
    pcr: 0,
    bgGradStart: "#dcfce7",
    bgGradEnd: "#bbf7d0",
    accentColor: "#15803d",
    iconSvg: `
      <!-- 2L Soda Bottle -->
      <g transform="translate(210, 100)">
        <!-- Cap -->
        <rect x="75" y="10" width="30" height="24" rx="4" fill="#dc2626"/>
        <rect x="73" y="28" width="34" height="6" rx="2" fill="#b91c1c"/>
        
        <!-- Neck -->
        <path d="M 78 34 L 78 70 L 40 130 L 40 340 A 20 20 0 0 0 60 360 L 120 360 A 20 20 0 0 0 140 340 L 140 130 L 102 34 Z" fill="#22c55e" fill-opacity="0.85" stroke="#15803d" stroke-width="3"/>
        
        <!-- Bottle Shine -->
        <path d="M 48 140 L 48 330 A 10 10 0 0 0 58 340 L 62 340 L 62 135 Z" fill="#ffffff" fill-opacity="0.4"/>
        
        <!-- Bubbles -->
        <circle cx="70" cy="280" r="5" fill="#ffffff" fill-opacity="0.6"/>
        <circle cx="110" cy="300" r="7" fill="#ffffff" fill-opacity="0.6"/>
        <circle cx="85" cy="220" r="4" fill="#ffffff" fill-opacity="0.5"/>
        <circle cx="95" cy="170" r="6" fill="#ffffff" fill-opacity="0.5"/>
        
        <!-- Label -->
        <rect x="39" y="190" width="102" height="90" fill="#ef4444" rx="6" stroke="#b91c1c" stroke-width="1.5"/>
        <text x="90" y="235" font-family="'Plus Jakarta Sans', sans-serif" font-size="20" font-weight="900" fill="#ffffff" text-anchor="middle">FizzUp</text>
        <text x="90" y="255" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="700" fill="#fef08a" text-anchor="middle">SPARKLING SODA • 2L</text>
        
        <!-- PET Symbol on Label -->
        <circle cx="90" cy="270" r="8" fill="#ffffff"/>
        <text x="90" y="274" font-family="monospace" font-size="9" font-weight="900" fill="#ef4444" text-anchor="middle">♳ 1</text>
      </g>
    `
  },
  {
    id: "p002_detergent_jug",
    title: "Eco Liquid Detergent Container",
    brand: "GreenClean",
    category: "Cleaning",
    resinId: "#2",
    material: "HDPE",
    weight: 120,
    pcr: 100,
    bgGradStart: "#e0f2fe",
    bgGradEnd: "#bae6fd",
    accentColor: "#0284c7",
    iconSvg: `
      <!-- Heavy Laundry Detergent Jug -->
      <g transform="translate(190, 110)">
        <!-- Measuring Cap with measurement lines -->
        <rect x="140" y="10" width="46" height="34" rx="6" fill="#0284c7"/>
        <line x1="145" y1="20" x2="165" y2="20" stroke="#ffffff" stroke-width="2"/>
        <line x1="145" y1="27" x2="175" y2="27" stroke="#ffffff" stroke-width="2"/>
        <rect x="135" y="40" width="56" height="8" rx="2" fill="#0369a1"/>

        <!-- Main Jug Body with Handle Hole -->
        <path d="M 135 48 L 70 90 A 30 30 0 0 0 40 120 L 40 330 A 25 25 0 0 0 65 355 L 175 355 A 25 25 0 0 0 200 330 L 200 90 L 160 48 Z" fill="#f0fdf4" stroke="#059669" stroke-width="4"/>
        
        <!-- Handle Hole Cutout -->
        <path d="M 68 135 L 95 135 A 15 15 0 0 1 110 150 L 110 240 A 15 15 0 0 1 95 255 L 68 255 A 15 15 0 0 1 53 240 L 53 150 A 15 15 0 0 1 68 135 Z" fill="#bae6fd" stroke="#059669" stroke-width="3"/>

        <!-- Front Label -->
        <rect x="110" y="140" width="80" height="150" rx="8" fill="#10b981"/>
        <text x="150" y="175" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">GreenClean</text>
        <text x="150" y="195" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="700" fill="#dcfce7" text-anchor="middle">ECO LIQUID</text>
        <circle cx="150" cy="235" r="22" fill="#ffffff" fill-opacity="0.9"/>
        <text x="150" y="232" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="900" fill="#047857" text-anchor="middle">100%</text>
        <text x="150" y="244" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="800" fill="#047857" text-anchor="middle">PCR HDPE</text>
      </g>
    `
  },
  {
    id: "p003_tools_blister",
    title: "Hardware Tools Packaging",
    brand: "ToughCraft",
    category: "Hardware",
    resinId: "#3",
    material: "PVC",
    weight: 40,
    pcr: 0,
    bgGradStart: "#f1f5f9",
    bgGradEnd: "#cbd5e1",
    accentColor: "#e11d48",
    iconSvg: `
      <!-- PVC Tool Clamshell Blister Pack -->
      <g transform="translate(180, 110)">
        <!-- Backing Card (Yellow/Black) -->
        <rect x="20" y="20" width="200" height="320" rx="14" fill="#fbbf24" stroke="#d97706" stroke-width="3"/>
        
        <!-- Hang Hole -->
        <ellipse cx="120" cy="42" rx="14" ry="7" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>
        
        <text x="120" y="70" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="900" fill="#1e293b" text-anchor="middle">TOUGHCRAFT PRO</text>
        <text x="120" y="85" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#78350f" text-anchor="middle">PRECISION SCREWDRIVER SET</text>
        
        <!-- Transparent Rigid PVC Blister Dome -->
        <rect x="35" y="100" width="170" height="220" rx="12" fill="#ffffff" fill-opacity="0.45" stroke="#38bdf8" stroke-width="3"/>
        
        <!-- Screwdriver Handle inside -->
        <rect x="105" y="120" width="30" height="95" rx="6" fill="#ef4444"/>
        <rect x="110" y="125" width="20" height="85" rx="4" fill="#18181b"/>
        <!-- Metal Shaft -->
        <rect x="117" y="215" width="6" height="50" fill="#94a3b8"/>
        <!-- Bits Array in Tray -->
        <g transform="translate(50, 275)">
          <rect x="0" y="0" width="16" height="30" rx="2" fill="#64748b"/>
          <rect x="26" y="0" width="16" height="30" rx="2" fill="#64748b"/>
          <rect x="52" y="0" width="16" height="30" rx="2" fill="#64748b"/>
          <rect x="78" y="0" width="16" height="30" rx="2" fill="#64748b"/>
          <rect x="104" y="0" width="16" height="30" rx="2" fill="#64748b"/>
          <rect x="128" y="0" width="16" height="30" rx="2" fill="#64748b"/>
        </g>
        
        <!-- PVC Rigid Seal Outline -->
        <rect x="30" y="95" width="180" height="230" rx="14" fill="none" stroke="#e11d48" stroke-width="2" stroke-dasharray="6 4"/>
      </g>
    `
  },
  {
    id: "p004_styrofoam_box",
    title: "Styrofoam Takeout Container",
    brand: "QuickDine",
    category: "Snacks",
    resinId: "#6",
    material: "PS",
    weight: 25,
    pcr: 0,
    bgGradStart: "#ffedd5",
    bgGradEnd: "#fed7aa",
    accentColor: "#ea580c",
    iconSvg: `
      <!-- Expanded Polystyrene Foam Meal Box -->
      <g transform="translate(160, 140)">
        <!-- Open Box Bottom Base -->
        <path d="M 30 180 L 250 180 L 220 280 A 15 15 0 0 1 205 290 L 75 290 A 15 15 0 0 1 60 280 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
        
        <!-- Top Hinged Clamshell Lid -->
        <path d="M 20 180 L 260 180 L 240 85 A 15 15 0 0 0 225 75 L 55 75 A 15 15 0 0 0 40 85 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
        
        <!-- Foam Texture Ridges -->
        <line x1="70" y1="100" x2="210" y2="100" stroke="#e2e8f0" stroke-width="3"/>
        <line x1="80" y1="125" x2="200" y2="125" stroke="#e2e8f0" stroke-width="3"/>
        <line x1="90" y1="150" x2="190" y2="150" stroke="#e2e8f0" stroke-width="3"/>

        <!-- Steam Hot Vapor Lines -->
        <path d="M 90 60 Q 80 40 90 20" fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
        <path d="M 140 60 Q 150 40 140 20" fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
        <path d="M 190 60 Q 180 40 190 20" fill="none" stroke="#f97316" stroke-width="3" stroke-linecap="round"/>
        
        <!-- PS #6 Caution Pill -->
        <rect x="75" y="215" width="130" height="40" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
        <text x="140" y="235" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="900" fill="#dc2626" text-anchor="middle">♸ PS #6 FOAM</text>
        <text x="140" y="248" font-family="'Inter', sans-serif" font-size="9" font-weight="600" fill="#991b1b" text-anchor="middle">High Carbon Impact</text>
      </g>
    `
  },
  {
    id: "p005_water_bottle",
    title: "Pure Mountain Spring Water 1L",
    brand: "PureSpring Eco",
    category: "Beverages",
    resinId: "#1",
    material: "PET",
    weight: 24,
    pcr: 80,
    bgGradStart: "#eff6ff",
    bgGradEnd: "#dbeafe",
    accentColor: "#2563eb",
    iconSvg: `
      <!-- Pure Mountain Water Bottle -->
      <g transform="translate(225, 100)">
        <!-- Blue Cap -->
        <rect x="60" y="10" width="30" height="24" rx="4" fill="#1d4ed8"/>
        <!-- Slender Bottle -->
        <path d="M 64 34 L 64 65 L 35 120 L 35 340 A 15 15 0 0 0 50 355 L 100 355 A 15 15 0 0 0 115 340 L 115 120 L 86 34 Z" fill="#93c5fd" fill-opacity="0.45" stroke="#3b82f6" stroke-width="3"/>
        
        <!-- Ribbed Grips -->
        <line x1="38" y1="150" x2="112" y2="150" stroke="#bfdbfe" stroke-width="2"/>
        <line x1="38" y1="165" x2="112" y2="165" stroke="#bfdbfe" stroke-width="2"/>
        <line x1="38" y1="300" x2="112" y2="300" stroke="#bfdbfe" stroke-width="2"/>
        
        <!-- Mountain Label -->
        <rect x="34" y="190" width="82" height="90" fill="#ffffff" rx="6" stroke="#60a5fa" stroke-width="1.5"/>
        <polygon points="50,230 75,200 95,230" fill="#3b82f6"/>
        <polygon points="70,230 85,210 102,230" fill="#1d4ed8"/>
        <text x="75" y="250" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="900" fill="#1e3a8a" text-anchor="middle">PureSpring</text>
        <text x="75" y="265" font-family="'Inter', sans-serif" font-size="8" font-weight="700" fill="#059669" text-anchor="middle">80% rPET 1L</text>
      </g>
    `
  },
  {
    id: "p006_mango_juice",
    title: "Alphonso Mango Juice 500ml",
    brand: "NatureFresh",
    category: "Beverages",
    resinId: "#1",
    material: "PET",
    weight: 28,
    pcr: 50,
    bgGradStart: "#fef3c7",
    bgGradEnd: "#fde68a",
    accentColor: "#d97706",
    iconSvg: `
      <!-- Mango Juice Bottle -->
      <g transform="translate(220, 110)">
        <!-- Green Cap -->
        <rect x="65" y="10" width="30" height="24" rx="4" fill="#15803d"/>
        <!-- Bottle filled with rich orange pulp -->
        <path d="M 68 34 L 68 65 L 40 110 L 40 330 A 16 16 0 0 0 56 346 L 104 346 A 16 16 0 0 0 120 330 L 120 110 L 92 34 Z" fill="#f59e0b" stroke="#d97706" stroke-width="3"/>
        
        <!-- Mango Icon on Label -->
        <rect x="39" y="170" width="82" height="100" fill="#ffffff" rx="6" stroke="#f59e0b" stroke-width="2"/>
        <ellipse cx="80" cy="215" rx="20" ry="24" fill="#ea580c"/>
        <path d="M 80 191 Q 95 180 100 195 Z" fill="#16a34a"/>
        <text x="80" y="250" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" fill="#78350f" text-anchor="middle">NatureFresh</text>
        <text x="80" y="262" font-family="'Inter', sans-serif" font-size="8" font-weight="700" fill="#d97706" text-anchor="middle">ALPHONSO 500ml</text>
      </g>
    `
  },
  {
    id: "p007_tortilla_chips",
    title: "Baked Multigrain Tortilla Chips",
    brand: "CrunchyEco",
    category: "Snacks",
    resinId: "#5",
    material: "PP",
    weight: 14,
    pcr: 30,
    bgGradStart: "#fff7ed",
    bgGradEnd: "#ffedd5",
    accentColor: "#c2410c",
    iconSvg: `
      <!-- Tortilla Chips Snack Bag -->
      <g transform="translate(190, 110)">
        <!-- Bag Body with Crimped Top/Bottom -->
        <path d="M 30 30 L 190 30 L 210 320 L 10 320 Z" fill="#fb923c" stroke="#ea580c" stroke-width="3"/>
        <!-- Crimps -->
        <line x1="25" y1="38" x2="195" y2="38" stroke="#c2410c" stroke-width="4" stroke-dasharray="4 2"/>
        <line x1="10" y1="312" x2="210" y2="312" stroke="#c2410c" stroke-width="4" stroke-dasharray="4 2"/>
        
        <!-- Triangle Tortilla Chip Graphic -->
        <polygon points="110,140 60,220 160,220" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
        <circle cx="100" cy="180" r="2" fill="#78350f"/>
        <circle cx="120" cy="190" r="2" fill="#78350f"/>
        <circle cx="85" cy="205" r="2" fill="#78350f"/>
        
        <text x="110" y="90" font-family="'Plus Jakarta Sans', sans-serif" font-size="18" font-weight="900" fill="#ffffff" text-anchor="middle">CrunchyEco</text>
        <text x="110" y="115" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="800" fill="#fef08a" text-anchor="middle">TORTILLA CHIPS</text>
        
        <rect x="45" y="245" width="130" height="30" rx="6" fill="#ffffff" fill-opacity="0.9"/>
        <text x="110" y="265" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="800" fill="#9a3412" text-anchor="middle">HIMALAYAN SALT</text>
      </g>
    `
  },
  {
    id: "p008_almonds_berries",
    title: "Roasted Almonds & Berries 200g",
    brand: "NutriBites",
    category: "Snacks",
    resinId: "#4",
    material: "LDPE",
    weight: 16,
    pcr: 40,
    bgGradStart: "#fdf2f8",
    bgGradEnd: "#fce7f3",
    accentColor: "#be185d",
    iconSvg: `
      <!-- Pouch with Clear Window for Almonds and Berries -->
      <g transform="translate(195, 110)">
        <path d="M 35 30 L 175 30 L 195 330 A 15 15 0 0 1 180 345 L 30 345 A 15 15 0 0 1 15 330 Z" fill="#831843" stroke="#500724" stroke-width="3"/>
        
        <!-- Zip Seal Bar -->
        <rect x="25" y="55" width="160" height="8" rx="2" fill="#f472b6"/>
        
        <text x="105" y="100" font-family="'Plus Jakarta Sans', sans-serif" font-size="17" font-weight="900" fill="#ffffff" text-anchor="middle">NutriBites</text>
        <text x="105" y="120" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="700" fill="#fbcfe8" text-anchor="middle">ROASTED ALMONDS & BERRIES</text>

        <!-- Oval Transparent Window Showing Nuts & Cranberries -->
        <ellipse cx="105" cy="210" rx="55" ry="50" fill="#ffffff" fill-opacity="0.85" stroke="#db2777" stroke-width="2"/>
        <!-- Almonds -->
        <ellipse cx="85" cy="200" rx="14" ry="8" fill="#d97706" transform="rotate(30 85 200)"/>
        <ellipse cx="125" cy="215" rx="14" ry="8" fill="#d97706" transform="rotate(-20 125 215)"/>
        <ellipse cx="95" cy="235" rx="14" ry="8" fill="#d97706" transform="rotate(45 95 235)"/>
        <!-- Cranberries -->
        <circle cx="105" cy="185" r="9" fill="#dc2626"/>
        <circle cx="125" cy="180" r="8" fill="#991b1b"/>
        <circle cx="75" cy="225" r="9" fill="#dc2626"/>
      </g>
    `
  },
  {
    id: "p009_wheat_atta",
    title: "Organic Whole Wheat Atta 5kg",
    brand: "EarthHarvest",
    category: "Grocery",
    resinId: "#4",
    material: "LDPE",
    weight: 36,
    pcr: 50,
    bgGradStart: "#fefce8",
    bgGradEnd: "#fef08a",
    accentColor: "#854d0e",
    iconSvg: `
      <!-- Heavy Atta Sack -->
      <g transform="translate(180, 110)">
        <!-- Sack Body with Stitched Top -->
        <path d="M 40 40 L 200 40 L 220 330 A 20 20 0 0 1 200 350 L 40 350 A 20 20 0 0 1 20 330 Z" fill="#ca8a04" stroke="#854d0e" stroke-width="4"/>
        
        <!-- White Top Stitching -->
        <line x1="30" y1="50" x2="210" y2="50" stroke="#ffffff" stroke-width="4" stroke-dasharray="6 4"/>

        <!-- Center Emblem -->
        <circle cx="120" cy="180" r="60" fill="#fef08a" stroke="#854d0e" stroke-width="2"/>
        
        <!-- Wheat Ear Stalks -->
        <path d="M 120 140 Q 110 160 120 220" stroke="#a16207" stroke-width="4" fill="none"/>
        <ellipse cx="112" cy="155" rx="6" ry="10" fill="#eab308" transform="rotate(-30 112 155)"/>
        <ellipse cx="128" cy="155" rx="6" ry="10" fill="#eab308" transform="rotate(30 128 155)"/>
        <ellipse cx="112" cy="180" rx="6" ry="10" fill="#eab308" transform="rotate(-30 112 180)"/>
        <ellipse cx="128" cy="180" rx="6" ry="10" fill="#eab308" transform="rotate(30 128 180)"/>

        <text x="120" y="275" font-family="'Plus Jakarta Sans', sans-serif" font-size="16" font-weight="900" fill="#451a03" text-anchor="middle">EarthHarvest</text>
        <text x="120" y="295" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="800" fill="#78350f" text-anchor="middle">100% WHOLE WHEAT ATTA</text>
        <text x="120" y="320" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="900" fill="#ffffff" text-anchor="middle">5 KG NET</text>
      </g>
    `
  },
  {
    id: "p010_olive_oil",
    title: "Cold-Pressed Extra Virgin Olive Oil",
    brand: "VerdeBio",
    category: "Grocery",
    resinId: "#2",
    material: "HDPE",
    weight: 45,
    pcr: 60,
    bgGradStart: "#f0fdf4",
    bgGradEnd: "#dcfce7",
    accentColor: "#166534",
    iconSvg: `
      <!-- Olive Oil Bottle -->
      <g transform="translate(225, 100)">
        <rect x="60" y="10" width="30" height="24" rx="4" fill="#eab308"/>
        <!-- Dark Green Protective Bottle -->
        <path d="M 64 34 L 64 65 L 35 110 L 35 340 A 15 15 0 0 0 50 355 L 100 355 A 15 15 0 0 0 115 340 L 115 110 L 86 34 Z" fill="#14532d" stroke="#052e16" stroke-width="3"/>
        
        <!-- Gold Label with Olives -->
        <rect x="34" y="160" width="82" height="130" fill="#fef08a" rx="6" stroke="#ca8a04" stroke-width="2"/>
        <ellipse cx="65" cy="205" rx="10" ry="14" fill="#3f6212"/>
        <ellipse cx="85" cy="210" rx="10" ry="14" fill="#3f6212"/>
        <path d="M 75 190 Q 75 175 90 175" stroke="#15803d" stroke-width="3" fill="none"/>
        
        <text x="75" y="245" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" fill="#14532d" text-anchor="middle">VerdeBio</text>
        <text x="75" y="260" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="800" fill="#713f12" text-anchor="middle">EXTRA VIRGIN</text>
        <text x="75" y="274" font-family="'Inter', sans-serif" font-size="7" font-weight="700" fill="#15803d" text-anchor="middle">COLD PRESSED</text>
      </g>
    `
  },
  {
    id: "p011_trash_bags",
    title: "70% PCR Heavy Duty Trash Bags (30s)",
    brand: "EcoHome",
    category: "Household",
    resinId: "#4",
    material: "LDPE",
    weight: 22,
    pcr: 70,
    bgGradStart: "#f1f5f9",
    bgGradEnd: "#e2e8f0",
    accentColor: "#334155",
    iconSvg: `
      <!-- Trash Bags Roll -->
      <g transform="translate(170, 150)">
        <!-- Cylindrical Roll Body -->
        <path d="M 60 40 L 200 40 A 30 70 0 0 1 200 180 L 60 180 A 30 70 0 0 1 60 40 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
        <ellipse cx="60" cy="110" rx="30" ry="70" fill="#334155" stroke="#0f172a" stroke-width="3"/>
        <ellipse cx="60" cy="110" rx="10" ry="25" fill="#0f172a"/>

        <!-- Green Tie Strip Sleeve Label -->
        <rect x="110" y="40" width="65" height="140" fill="#10b981" rx="4"/>
        <text x="142" y="90" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">EcoHome</text>
        <text x="142" y="110" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="800" fill="#d1fae5" text-anchor="middle">70% PCR</text>
        <text x="142" y="130" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="700" fill="#ffffff" text-anchor="middle">30 BAGS</text>
      </g>
    `
  },
  {
    id: "p012_bamboo_towels",
    title: "Reusable Bamboo Fiber Kitchen Towels",
    brand: "GreenLiving",
    category: "Household",
    resinId: "#5",
    material: "PP",
    weight: 12,
    pcr: 60,
    bgGradStart: "#ecfdf5",
    bgGradEnd: "#d1fae5",
    accentColor: "#059669",
    iconSvg: `
      <!-- Bamboo Kitchen Towels Roll -->
      <g transform="translate(200, 110)">
        <!-- Roll -->
        <rect x="40" y="40" width="120" height="280" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
        <ellipse cx="100" cy="40" rx="60" ry="20" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <ellipse cx="100" cy="40" rx="20" ry="8" fill="#64748b"/>
        
        <!-- Paper Texture Stripes -->
        <line x1="42" y1="100" x2="158" y2="100" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="8 4"/>
        <line x1="42" y1="160" x2="158" y2="160" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="8 4"/>
        <line x1="42" y1="220" x2="158" y2="220" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="8 4"/>
        
        <!-- Band Label -->
        <rect x="38" y="130" width="124" height="85" fill="#059669" rx="4"/>
        <text x="100" y="160" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="900" fill="#ffffff" text-anchor="middle">GreenLiving</text>
        <text x="100" y="178" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="700" fill="#d1fae5" text-anchor="middle">BAMBOO TOWELS</text>
        <text x="100" y="195" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="700" fill="#ffffff" text-anchor="middle">WASHABLE & REUSABLE</text>
      </g>
    `
  },
  {
    id: "p013_dishwash_gel",
    title: "Organic Dishwash Gel Lemon & Mint",
    brand: "BioShine",
    category: "Cleaning",
    resinId: "#1",
    material: "PET",
    weight: 38,
    pcr: 90,
    bgGradStart: "#fef9c3",
    bgGradEnd: "#fef08a",
    accentColor: "#ca8a04",
    iconSvg: `
      <!-- Dishwash Gel Pump Bottle -->
      <g transform="translate(210, 100)">
        <!-- Pump Head -->
        <path d="M 65 20 L 115 10 L 115 25 L 85 28 L 85 45 L 70 45 Z" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
        <rect x="68" y="45" width="24" height="20" rx="2" fill="#059669"/>
        
        <!-- Lime Green Translucent Bottle -->
        <path d="M 50 65 L 110 65 L 125 330 A 20 20 0 0 1 105 350 L 55 350 A 20 20 0 0 1 35 330 Z" fill="#84cc16" stroke="#4d7c0f" stroke-width="3"/>
        
        <!-- Lemon Slice Label -->
        <rect x="42" y="160" width="76" height="110" fill="#ffffff" rx="8" stroke="#a3e635" stroke-width="2"/>
        <circle cx="80" cy="200" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        <path d="M 80 200 L 95 190 M 80 200 L 95 210 M 80 200 L 80 218 M 80 200 L 65 210 M 80 200 L 65 190" stroke="#ffffff" stroke-width="2"/>

        <text x="80" y="240" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" fill="#3f6212" text-anchor="middle">BioShine</text>
        <text x="80" y="255" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="700" fill="#65a30d" text-anchor="middle">DISHWASH GEL</text>
      </g>
    `
  },
  {
    id: "p014_floor_cleaner",
    title: "Eucalyptus Floor Cleaning Fluid 1L",
    brand: "SparkleSafe",
    category: "Cleaning",
    resinId: "#2",
    material: "HDPE",
    weight: 65,
    pcr: 50,
    bgGradStart: "#ccfbf1",
    bgGradEnd: "#99f6e4",
    accentColor: "#0f766e",
    iconSvg: `
      <!-- Floor Cleaner Jug with Grip Handle -->
      <g transform="translate(190, 110)">
        <rect x="130" y="10" width="40" height="30" rx="4" fill="#0f766e"/>
        <path d="M 125 40 L 70 80 A 30 30 0 0 0 40 110 L 40 330 A 20 20 0 0 0 60 350 L 180 350 A 20 20 0 0 0 200 330 L 200 80 L 155 40 Z" fill="#14b8a6" stroke="#0f766e" stroke-width="4"/>
        
        <!-- Handle Hole -->
        <path d="M 68 120 L 95 120 A 12 12 0 0 1 107 132 L 107 220 A 12 12 0 0 1 95 232 L 68 232 A 12 12 0 0 1 56 220 L 56 132 A 12 12 0 0 1 68 120 Z" fill="#99f6e4" stroke="#0f766e" stroke-width="2"/>
        
        <!-- Sparkle Label -->
        <rect x="110" y="130" width="80" height="140" rx="8" fill="#ffffff"/>
        <text x="150" y="165" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="900" fill="#0f766e" text-anchor="middle">SparkleSafe</text>
        <text x="150" y="185" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="700" fill="#14b8a6" text-anchor="middle">EUCALYPTUS</text>
        <text x="150" y="200" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="700" fill="#0f766e" text-anchor="middle">FLOOR CLEANER</text>
        <text x="150" y="240" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="900" fill="#0f766e" text-anchor="middle">✨ 1L</text>
      </g>
    `
  },
  {
    id: "p015_botanical_shampoo",
    title: "Sulfate-Free Botanical Shampoo 350ml",
    brand: "PureBotanics",
    category: "Personal Care",
    resinId: "#2",
    material: "HDPE",
    weight: 42,
    pcr: 80,
    bgGradStart: "#f5f5f4",
    bgGradEnd: "#e7e5e4",
    accentColor: "#44403c",
    iconSvg: `
      <!-- Minimalist Shampoo Cosmetic Bottle -->
      <g transform="translate(220, 100)">
        <!-- Black Pump -->
        <path d="M 60 20 L 105 10 L 105 25 L 80 28 L 80 45 L 70 45 Z" fill="#1c1917"/>
        <rect x="68" y="45" width="24" height="20" rx="2" fill="#292524"/>
        
        <!-- Matte White/Gold Bottle -->
        <rect x="40" y="65" width="80" height="280" rx="20" fill="#fafaf9" stroke="#d6d3d1" stroke-width="3"/>
        
        <text x="80" y="160" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" font-weight="900" fill="#1c1917" text-anchor="middle">PureBotanics</text>
        <line x1="55" y1="175" x2="105" y2="175" stroke="#ca8a04" stroke-width="2"/>
        <text x="80" y="200" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="700" fill="#78716c" text-anchor="middle">ORGANIC ARGAN</text>
        <text x="80" y="215" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="600" fill="#78716c" text-anchor="middle">SULFATE-FREE</text>
        <text x="80" y="270" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" fill="#15803d" text-anchor="middle">80% PCR HDPE</text>
      </g>
    `
  },
  {
    id: "p016_aloe_facewash",
    title: "Gentle Aloe Vera Foaming Face Wash",
    brand: "GlowNature",
    category: "Personal Care",
    resinId: "#5",
    material: "PP",
    weight: 26,
    pcr: 40,
    bgGradStart: "#ecfdf5",
    bgGradEnd: "#a7f3d0",
    accentColor: "#059669",
    iconSvg: `
      <!-- Aloe Vera Foaming Pump Dispenser -->
      <g transform="translate(220, 100)">
        <path d="M 60 20 L 105 10 L 105 25 L 80 28 L 80 45 L 70 45 Z" fill="#059669"/>
        <rect x="68" y="45" width="24" height="20" rx="2" fill="#047857"/>
        
        <!-- Translucent Green Foam Bottle -->
        <rect x="40" y="65" width="80" height="280" rx="20" fill="#6ee7b7" fill-opacity="0.6" stroke="#059669" stroke-width="3"/>
        
        <!-- Aloe Vera Leaf -->
        <path d="M 80 140 Q 60 180 80 220 Q 95 180 80 140 Z" fill="#059669"/>
        
        <text x="80" y="250" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" fill="#064e3b" text-anchor="middle">GlowNature</text>
        <text x="80" y="268" font-family="'Plus Jakarta Sans', sans-serif" font-size="8" font-weight="700" fill="#047857" text-anchor="middle">ALOE FOAM 150ml</text>
      </g>
    `
  },
  {
    id: "p017_usbc_cable",
    title: "Braided USB-C 65W Fast Cable",
    brand: "VoltSync",
    category: "Electronics",
    resinId: "#3",
    material: "PVC",
    weight: 30,
    pcr: 0,
    bgGradStart: "#f8fafc",
    bgGradEnd: "#e2e8f0",
    accentColor: "#0284c7",
    iconSvg: `
      <!-- Braided USB-C Cable in Clamshell Packaging -->
      <g transform="translate(180, 110)">
        <!-- Backing Card -->
        <rect x="20" y="20" width="200" height="320" rx="14" fill="#0f172a" stroke="#0284c7" stroke-width="3"/>
        
        <text x="120" y="65" font-family="'Plus Jakarta Sans', sans-serif" font-size="16" font-weight="900" fill="#38bdf8" text-anchor="middle">VoltSync</text>
        <text x="120" y="85" font-family="'JetBrains Mono', monospace" font-size="10" font-weight="700" fill="#f97316" text-anchor="middle">65W FAST CHARGE</text>
        
        <!-- Clear PVC Blister Shell -->
        <rect x="35" y="105" width="170" height="210" rx="12" fill="#ffffff" fill-opacity="0.25" stroke="#38bdf8" stroke-width="2"/>
        
        <!-- Coiled Orange & Black Braided Cable -->
        <ellipse cx="120" cy="200" rx="60" ry="50" fill="none" stroke="#f97316" stroke-width="8" stroke-dasharray="4 2"/>
        <ellipse cx="120" cy="200" rx="45" ry="35" fill="none" stroke="#1e293b" stroke-width="8"/>
        
        <!-- Metal Connectors -->
        <rect x="100" y="130" width="40" height="16" rx="3" fill="#94a3b8"/>
        <rect x="112" y="120" width="16" height="10" rx="2" fill="#e2e8f0"/>
      </g>
    `
  },
  {
    id: "p018_wireless_mouse",
    title: "Eco 2.4GHz Wireless Silent Mouse",
    brand: "GreenTech",
    category: "Electronics",
    resinId: "#5",
    material: "PP",
    weight: 22,
    pcr: 60,
    bgGradStart: "#f1f5f9",
    bgGradEnd: "#cbd5e1",
    accentColor: "#059669",
    iconSvg: `
      <!-- Ergonomic Wireless Mouse -->
      <g transform="translate(190, 110)">
        <!-- Mouse Body -->
        <path d="M 50 120 A 60 70 0 0 1 170 120 L 170 240 A 60 60 0 0 1 50 240 Z" fill="#1e293b" stroke="#0f172a" stroke-width="4"/>
        
        <!-- Split Buttons -->
        <line x1="110" y1="52" x2="110" y2="135" stroke="#334155" stroke-width="3"/>
        
        <!-- Green Scroll Wheel -->
        <rect x="103" y="80" width="14" height="30" rx="4" fill="#10b981"/>
        
        <!-- Palm Grip Logo -->
        <circle cx="110" cy="220" r="16" fill="#334155"/>
        <text x="110" y="225" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="900" fill="#10b981" text-anchor="middle">🌱</text>
        
        <text x="110" y="295" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="800" fill="#0f172a" text-anchor="middle">GreenTech SILENT</text>
      </g>
    `
  },
  {
    id: "p019_duct_tape",
    title: "Industrial Waterproof Duct Tape",
    brand: "FixPro",
    category: "Hardware",
    resinId: "#3",
    material: "PVC",
    weight: 28,
    pcr: 0,
    bgGradStart: "#e2e8f0",
    bgGradEnd: "#94a3b8",
    accentColor: "#475569",
    iconSvg: `
      <!-- Duct Tape Roll -->
      <g transform="translate(180, 140)">
        <!-- Outer Metallic Silver Cylinder -->
        <ellipse cx="120" cy="80" rx="90" ry="40" fill="#94a3b8" stroke="#475569" stroke-width="4"/>
        <path d="M 30 80 L 30 180 A 90 40 0 0 0 210 180 L 210 80 Z" fill="#64748b" stroke="#475569" stroke-width="4"/>
        <ellipse cx="120" cy="180" rx="90" ry="40" fill="#94a3b8" stroke="#475569" stroke-width="4"/>
        
        <!-- Inner Cardboard Core -->
        <ellipse cx="120" cy="80" rx="40" ry="18" fill="#ca8a04" stroke="#854d0e" stroke-width="3"/>
        <text x="120" y="85" font-family="'Plus Jakarta Sans', sans-serif" font-size="10" font-weight="900" fill="#ffffff" text-anchor="middle">FixPro</text>
      </g>
    `
  },
  {
    id: "p020_bamboo_cutlery",
    title: "Bamboo Cutlery Travel Kit",
    brand: "ZeroWaste Co",
    category: "Sustainable Products",
    resinId: "#5",
    material: "PP",
    weight: 10,
    pcr: 100,
    bgGradStart: "#fef3c7",
    bgGradEnd: "#dcfce7",
    accentColor: "#15803d",
    iconSvg: `
      <!-- Bamboo Cutlery Travel Kit -->
      <g transform="translate(180, 110)">
        <!-- Travel Case / Pouch -->
        <rect x="25" y="30" width="190" height="310" rx="16" fill="#fef08a" stroke="#ca8a04" stroke-width="3"/>
        
        <!-- Bamboo Fork -->
        <g transform="translate(45, 60)">
          <rect x="15" y="0" width="8" height="230" rx="3" fill="#ca8a04"/>
          <!-- Tines -->
          <rect x="7" y="0" width="24" height="45" rx="3" fill="#ca8a04"/>
          <line x1="13" y1="0" x2="13" y2="30" stroke="#fef08a" stroke-width="3"/>
          <line x1="25" y1="0" x2="25" y2="30" stroke="#fef08a" stroke-width="3"/>
        </g>
        
        <!-- Bamboo Spoon -->
        <g transform="translate(100, 60)">
          <rect x="15" y="0" width="8" height="230" rx="3" fill="#a16207"/>
          <ellipse cx="19" cy="20" rx="18" ry="26" fill="#a16207"/>
          <ellipse cx="19" cy="20" rx="12" ry="18" fill="#ca8a04"/>
        </g>

        <!-- Bamboo Knife -->
        <g transform="translate(155, 60)">
          <rect x="15" y="0" width="8" height="230" rx="3" fill="#ca8a04"/>
          <path d="M 15 0 L 30 10 L 23 70 L 15 70 Z" fill="#ca8a04"/>
        </g>
        
        <text x="120" y="315" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="900" fill="#15803d" text-anchor="middle">🌱 ZeroWaste Co</text>
      </g>
    `
  },
  {
    id: "p021_coffee_cups",
    title: "Compostable Plant-Fiber Coffee Cups (20s)",
    brand: "EarthCup",
    category: "Sustainable Products",
    resinId: "#5",
    material: "PP",
    weight: 18,
    pcr: 90,
    bgGradStart: "#ffedd5",
    bgGradEnd: "#fed7aa",
    accentColor: "#9a3412",
    iconSvg: `
      <!-- Compostable Coffee Cups Stack -->
      <g transform="translate(190, 110)">
        <!-- Cup Stack -->
        <polygon points="45,80 175,80 155,290 65,290" fill="#d97706" stroke="#9a3412" stroke-width="3"/>
        <ellipse cx="110" cy="80" rx="65" ry="18" fill="#fde68a" stroke="#9a3412" stroke-width="2"/>
        
        <!-- White Eco Lid -->
        <path d="M 35 75 L 185 75 A 15 15 0 0 0 170 50 L 50 50 A 15 15 0 0 0 35 75 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="100" y="44" width="20" height="8" rx="2" fill="#10b981"/>

        <!-- Leaf Motif -->
        <circle cx="110" cy="180" r="30" fill="#ffffff" stroke="#10b981" stroke-width="2"/>
        <path d="M 110 160 Q 95 180 110 200 Q 125 180 110 160 Z" fill="#10b981"/>

        <text x="110" y="240" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="900" fill="#ffffff" text-anchor="middle">EarthCup</text>
        <text x="110" y="258" font-family="'Plus Jakarta Sans', sans-serif" font-size="9" font-weight="700" fill="#fef3c7" text-anchor="middle">COMPOSTABLE (20s)</text>
      </g>
    `
  }
];

let generated = 0;
for (const p of productsData) {
  const svgContent = createProductSvg(p);
  const filePath = path.join(targetDir, `${p.id}.svg`);
  fs.writeFileSync(filePath, svgContent, 'utf-8');
  generated++;
}

console.log(`✅ Successfully generated ${generated} custom vector product graphics in frontend/images/products/`);
