/**
 * Generate Realistic Product Packshots for EcoScan AI (13 Products)
 * Professional e-commerce style: White background, centered front-facing packaging silhouette, soft shadow, accurate branding.
 */

const fs = require('fs');
const path = require('path');

const targetDirs = [
  path.join(__dirname, '../../frontend/images/products'),
  path.join(__dirname, '../../public/images/products')
];

targetDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const products = [
  {
    filename: 'bisleri-1l',
    title: 'Bisleri 1L Mineral Water',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.12"/></filter>
          <linearGradient id="petClear" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.85"/>
            <stop offset="35%" stop-color="#f0f9ff" stop-opacity="0.95"/>
            <stop offset="70%" stop-color="#e0f2fe" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.85"/>
          </linearGradient>
          <linearGradient id="bisleriGreen" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#00966b"/>
            <stop offset="100%" stop-color="#00684a"/>
          </linearGradient>
          <linearGradient id="waterCap" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#00805a"/>
            <stop offset="50%" stop-color="#00b37e"/>
            <stop offset="100%" stop-color="#00684a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <!-- Soft Ground Reflection / Shadow -->
        <ellipse cx="200" cy="365" rx="55" ry="12" fill="#94a3b8" opacity="0.25"/>
        
        <!-- Bottle Body Group -->
        <g filter="url(#shadow)">
          <!-- Cap -->
          <rect x="186" y="55" width="28" height="22" rx="3" fill="url(#waterCap)"/>
          <line x1="186" y1="62" x2="214" y2="62" stroke="#ffffff" stroke-width="1.5" opacity="0.6"/>
          <line x1="186" y1="69" x2="214" y2="69" stroke="#ffffff" stroke-width="1.5" opacity="0.6"/>

          <!-- Neck -->
          <path d="M 188 77 L 188 95 L 165 145 L 165 345 Q 165 355 175 355 L 225 355 Q 235 355 235 345 L 235 145 L 212 95 L 212 77 Z" fill="url(#petClear)" stroke="#7dd3fc" stroke-width="1.5"/>

          <!-- Ridges -->
          <path d="M 166 180 Q 200 186 234 180" stroke="#38bdf8" stroke-width="2" fill="none" opacity="0.6"/>
          <path d="M 166 198 Q 200 204 234 198" stroke="#38bdf8" stroke-width="2" fill="none" opacity="0.6"/>
          <path d="M 166 295 Q 200 301 234 295" stroke="#38bdf8" stroke-width="2" fill="none" opacity="0.6"/>
          <path d="M 166 312 Q 200 318 234 312" stroke="#38bdf8" stroke-width="2" fill="none" opacity="0.6"/>

          <!-- Bisleri Label -->
          <rect x="165" y="210" width="70" height="75" fill="url(#bisleriGreen)"/>
          <rect x="165" y="210" width="70" height="4" fill="#ffffff" opacity="0.9"/>
          <rect x="165" y="281" width="70" height="4" fill="#ffffff" opacity="0.9"/>

          <!-- Bisleri Text -->
          <text x="200" y="242" font-family="'Inter', sans-serif" font-size="14" font-weight="900" font-style="italic" fill="#ffffff" text-anchor="middle" letter-spacing="0.5">Bisleri</text>
          <text x="200" y="255" font-family="'Inter', sans-serif" font-size="6.5" font-weight="700" fill="#a7f3d0" text-anchor="middle" letter-spacing="0.8">with minerals</text>
          <text x="200" y="270" font-family="'Inter', sans-serif" font-size="7.5" font-weight="800" fill="#ffffff" text-anchor="middle">1 LITRE</text>

          <!-- Highlights -->
          <path d="M 172 150 L 172 340" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
          <path d="M 177 155 L 177 335" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
        </g>
        
        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#00966b" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#00966b" text-anchor="middle">1</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#00966b" text-anchor="middle">PET</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'coca-cola-500ml',
    title: 'Coca-Cola 500ml Bottle',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.15"/></filter>
          <linearGradient id="cokeLiquid" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#1c0707"/>
            <stop offset="35%" stop-color="#3b0f0f"/>
            <stop offset="70%" stop-color="#2a0808"/>
            <stop offset="100%" stop-color="#140404"/>
          </linearGradient>
          <linearGradient id="cokeRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f40009"/>
            <stop offset="100%" stop-color="#ba0006"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="365" rx="50" ry="12" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Red Cap -->
          <rect x="187" y="60" width="26" height="20" rx="3" fill="url(#cokeRed)"/>

          <!-- Contoured Contour Bottle -->
          <path d="M 189 80 L 189 105 Q 165 140 162 185 Q 159 230 172 260 Q 164 300 168 345 Q 168 355 178 355 L 222 355 Q 232 355 232 345 Q 236 300 228 260 Q 241 230 238 185 Q 235 140 211 105 L 211 80 Z" fill="url(#cokeLiquid)" stroke="#991b1b" stroke-width="1.5"/>

          <!-- Red Label Wrap -->
          <path d="M 163 195 Q 200 200 237 195 L 234 250 Q 200 256 166 250 Z" fill="url(#cokeRed)"/>

          <!-- Dynamic Ribbon & Brand Script -->
          <path d="M 170 238 Q 200 215 230 235" stroke="#ffffff" stroke-width="2.5" fill="none"/>
          <text x="200" y="222" font-family="'Inter', sans-serif" font-size="14" font-weight="900" font-style="italic" fill="#ffffff" text-anchor="middle" letter-spacing="-0.5">Coca-Cola</text>
          <text x="200" y="247" font-family="'Inter', sans-serif" font-size="6" font-weight="800" fill="#ffffff" text-anchor="middle" letter-spacing="0.5">ORIGINAL TASTE • 500ml</text>

          <!-- Bottle Gloss -->
          <path d="M 170 115 Q 166 170 170 200" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
          <path d="M 172 270 L 174 340" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#f40009" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#f40009" text-anchor="middle">1</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#f40009" text-anchor="middle">PET</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'pepsi-2l',
    title: 'Pepsi 2L Bottle',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="15" flood-color="#0f172a" flood-opacity="0.16"/></filter>
          <linearGradient id="pepsiLiquid" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="35%" stop-color="#1e293b"/>
            <stop offset="70%" stop-color="#182234"/>
            <stop offset="100%" stop-color="#0b1120"/>
          </linearGradient>
          <linearGradient id="pepsiBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#005ea6"/>
            <stop offset="100%" stop-color="#003366"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="368" rx="60" ry="14" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Blue Cap -->
          <rect x="185" y="48" width="30" height="24" rx="3" fill="url(#pepsiBlue)"/>

          <!-- 2L Sturdy Family Bottle -->
          <path d="M 187 72 L 187 95 L 155 140 L 155 345 Q 155 358 168 358 L 232 358 Q 245 358 245 345 L 245 140 L 213 95 L 213 72 Z" fill="url(#pepsiLiquid)" stroke="#1e3a8a" stroke-width="2"/>

          <!-- 2L Bottle Petaloid Base Indents -->
          <path d="M 160 348 Q 200 354 240 348" stroke="#3b82f6" stroke-width="2" fill="none" opacity="0.4"/>

          <!-- Pepsi Blue Label -->
          <rect x="155" y="170" width="90" height="100" fill="url(#pepsiBlue)"/>

          <!-- Pepsi Globe Logo (Red / White / Blue) -->
          <g transform="translate(200, 205)">
            <circle cx="0" cy="0" r="18" fill="#ffffff"/>
            <path d="M -18 0 A 18 18 0 0 1 18 0 Q 0 8 -18 0 Z" fill="#e11d48"/>
            <path d="M -18 0 A 18 18 0 0 0 18 0 Q 0 -8 -18 0 Z" fill="#0284c7"/>
            <path d="M -18 0 Q 0 8 18 0 Q 0 -6 -18 0 Z" fill="#ffffff"/>
          </g>

          <text x="200" y="242" font-family="'Inter', sans-serif" font-size="16" font-weight="900" font-style="italic" fill="#ffffff" text-anchor="middle" letter-spacing="1">PEPSI</text>
          <text x="200" y="258" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#93c5fd" text-anchor="middle">2 LITRES</text>

          <!-- Spec Tag Pill -->
          <rect x="170" y="300" width="60" height="18" rx="9" fill="#1e3a8a" opacity="0.8"/>
          <text x="200" y="312" font-family="'Inter', sans-serif" font-size="7.5" font-weight="700" fill="#ffffff" text-anchor="middle">50g PET #1</text>

          <!-- Gloss -->
          <path d="M 162 145 L 162 340" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#005ea6" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#005ea6" text-anchor="middle">1</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#005ea6" text-anchor="middle">PET</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'amul-milk-1l',
    title: 'Amul Taaza Toned Milk 1L Pouch',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.12"/></filter>
          <linearGradient id="pouchBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
          <linearGradient id="filmShine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#e2e8f0" stop-opacity="0.7"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="355" rx="75" ry="14" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Pillow Milk Pouch Shape -->
          <path d="M 130 90 Q 200 80 270 90 Q 285 220 270 340 Q 200 350 130 340 Q 115 220 130 90 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>

          <!-- Blue Header Banner -->
          <path d="M 130 90 Q 200 80 270 90 L 270 170 Q 200 185 130 170 Z" fill="url(#pouchBlue)"/>

          <!-- Amul Red Script -->
          <text x="200" y="130" font-family="'Inter', sans-serif" font-size="24" font-weight="900" font-style="italic" fill="#dc2626" text-anchor="middle" stroke="#ffffff" stroke-width="1.5">Amul</text>
          <text x="200" y="152" font-family="'Inter', sans-serif" font-size="14" font-weight="800" fill="#ffffff" text-anchor="middle">TAAZA</text>
          <text x="200" y="165" font-family="'Inter', sans-serif" font-size="8" font-weight="700" fill="#bae6fd" text-anchor="middle">HOMOGENISED TONED MILK</text>

          <!-- Drop Graphic -->
          <circle cx="200" cy="225" r="22" fill="#eff6ff" stroke="#38bdf8" stroke-width="2"/>
          <text x="200" y="232" font-family="'Inter', sans-serif" font-size="18" text-anchor="middle">🥛</text>

          <text x="200" y="275" font-family="'Inter', sans-serif" font-size="13" font-weight="900" fill="#0369a1" text-anchor="middle">1 LITRE</text>
          <text x="200" y="292" font-family="'Inter', sans-serif" font-size="8.5" font-weight="700" fill="#64748b" text-anchor="middle">Pasteurised Toned Milk • Min 3.0% Fat</text>

          <!-- Sealed Seam lines -->
          <line x1="130" y1="92" x2="270" y2="92" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3,2"/>
          <line x1="130" y1="338" x2="270" y2="338" stroke="#94a3b8" stroke-width="3" stroke-dasharray="3,2"/>

          <!-- Pouch Film Sheen -->
          <path d="M 145 110 Q 155 220 145 320" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#0284c7" text-anchor="middle">4</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">LDPE</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'lakme-sunscreen-50g',
    title: 'Lakmé Sun Expert Sunscreen 50g',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.14"/></filter>
          <linearGradient id="sunYellow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fbbf24"/>
            <stop offset="50%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="360" rx="45" ry="10" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Top Flat Seal -->
          <rect x="155" y="65" width="90" height="8" rx="2" fill="#d97706" stroke="#b45309" stroke-width="1"/>

          <!-- Squeeze Tube Body -->
          <path d="M 155 73 L 165 295 L 235 295 L 245 73 Z" fill="url(#sunYellow)" stroke="#b45309" stroke-width="1.5"/>

          <!-- White Flip Cap at bottom -->
          <path d="M 165 295 L 168 345 Q 200 352 232 345 L 235 295 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <line x1="168" y1="315" x2="232" y2="315" stroke="#e2e8f0" stroke-width="2"/>

          <!-- Tube Brand Content -->
          <text x="200" y="125" font-family="'Inter', sans-serif" font-size="17" font-weight="900" fill="#000000" text-anchor="middle" letter-spacing="2">LAKMÉ</text>
          <text x="200" y="145" font-family="'Inter', sans-serif" font-size="11" font-weight="800" fill="#ffffff" text-anchor="middle">SUN EXPERT</text>

          <!-- SPF 50 Badge -->
          <rect x="175" y="165" width="50" height="28" rx="6" fill="#dc2626"/>
          <text x="200" y="180" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#ffffff" text-anchor="middle">SPF 50</text>
          <text x="200" y="190" font-family="'Inter', sans-serif" font-size="6" font-weight="800" fill="#fef08a" text-anchor="middle">PA+++ ULTRA MATTE</text>

          <text x="200" y="225" font-family="'Inter', sans-serif" font-size="8" font-weight="700" fill="#ffffff" text-anchor="middle">BLOCKS UP TO 97% UVB</text>
          <text x="200" y="270" font-family="'Inter', sans-serif" font-size="10" font-weight="800" fill="#000000" text-anchor="middle">NET WT. 50g</text>

          <!-- Sheen -->
          <path d="M 166 85 L 175 285" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#d97706" text-anchor="middle">2</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#d97706" text-anchor="middle">HDPE</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'head-shoulders-180ml',
    title: 'Head & Shoulders Shampoo 180ml',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.14"/></filter>
          <linearGradient id="hsBlue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#005bbb"/>
            <stop offset="100%" stop-color="#003366"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="365" rx="50" ry="12" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Asymmetric Cap -->
          <path d="M 175 62 L 225 55 L 225 78 L 175 78 Z" fill="url(#hsBlue)"/>

          <!-- Characteristic H&S S-Curve Bottle Silhouette -->
          <path d="M 175 78 Q 155 110 155 180 Q 155 260 162 345 Q 162 355 175 355 L 225 355 Q 238 355 238 345 Q 245 260 240 180 Q 235 110 225 78 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>

          <!-- Top Blue Swirl -->
          <path d="M 156 120 Q 200 80 240 130 L 238 180 Q 195 140 155 180 Z" fill="url(#hsBlue)"/>

          <text x="198" y="145" font-family="'Inter', sans-serif" font-size="10" font-weight="900" font-style="italic" fill="#ffffff" text-anchor="middle">head &amp; shoulders</text>
          <text x="198" y="160" font-family="'Inter', sans-serif" font-size="6.5" font-weight="700" fill="#93c5fd" text-anchor="middle">ANTI-DANDRUFF SHAMPOO</text>

          <!-- Variant Banner -->
          <rect x="168" y="215" width="64" height="22" rx="4" fill="#0284c7"/>
          <text x="200" y="229" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#ffffff" text-anchor="middle">COOL MENTHOL</text>

          <!-- 30% PCR Badge -->
          <rect x="170" y="260" width="60" height="18" rx="9" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
          <text x="200" y="272" font-family="'Inter', sans-serif" font-size="7.5" font-weight="800" fill="#065f46" text-anchor="middle">🌱 30% PCR</text>

          <text x="200" y="325" font-family="'Inter', sans-serif" font-size="10" font-weight="800" fill="#0f172a" text-anchor="middle">180 ml</text>

          <!-- Gloss -->
          <path d="M 164 190 L 168 335" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#005bbb" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#005bbb" text-anchor="middle">2</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#005bbb" text-anchor="middle">HDPE</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'fortune-oil-1l',
    title: 'Fortune Sunlite Sunflower Oil 1L',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.14"/></filter>
          <linearGradient id="oilGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#eab308"/>
          </linearGradient>
          <linearGradient id="fortuneRed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#dc2626"/>
            <stop offset="100%" stop-color="#991b1b"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="365" rx="55" ry="12" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Yellow Cap -->
          <rect x="187" y="52" width="26" height="22" rx="3" fill="#eab308" stroke="#ca8a04" stroke-width="1.5"/>

          <!-- PET Oil Bottle with Ergonomic Waist -->
          <path d="M 189 74 L 189 95 L 160 135 L 160 345 Q 160 355 172 355 L 228 355 Q 240 355 240 345 L 240 135 L 211 95 L 211 74 Z" fill="url(#oilGold)" stroke="#ca8a04" stroke-width="1.5"/>

          <!-- Fortune Red Banner -->
          <rect x="160" y="180" width="80" height="85" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
          <path d="M 160 180 L 240 180 L 240 215 L 160 215 Z" fill="url(#fortuneRed)"/>

          <text x="200" y="202" font-family="'Inter', sans-serif" font-size="14" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="1">fortune</text>
          <text x="200" y="211" font-family="'Inter', sans-serif" font-size="6" font-weight="700" fill="#fef08a" text-anchor="middle">SUNLITE</text>

          <!-- Sunflower Icon -->
          <text x="200" y="235" font-family="'Inter', sans-serif" font-size="14" text-anchor="middle">🌻</text>
          <text x="200" y="250" font-family="'Inter', sans-serif" font-size="7.5" font-weight="800" fill="#166534" text-anchor="middle">Refined Sunflower Oil</text>
          <text x="200" y="260" font-family="'Inter', sans-serif" font-size="8" font-weight="900" fill="#dc2626" text-anchor="middle">1 LITRE</text>

          <!-- Highlights -->
          <path d="M 167 140 L 167 340" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#eab308" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#eab308" text-anchor="middle">1</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#eab308" text-anchor="middle">PET</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'surf-excel-1l',
    title: 'Surf Excel Matic Liquid Detergent 1L',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="15" flood-color="#0f172a" flood-opacity="0.16"/></filter>
          <linearGradient id="surfGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="50%" stop-color="#0369a1"/>
            <stop offset="100%" stop-color="#1e3a8a"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="368" rx="65" ry="14" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Measuring Cap on Left -->
          <path d="M 160 52 L 188 52 L 188 78 L 160 78 Z" fill="#ec4899" stroke="#db2777" stroke-width="1.5"/>

          <!-- Heavy Detergent Jug with Handle -->
          <path d="M 160 78 L 160 110 Q 140 140 140 180 L 140 340 Q 140 355 155 355 L 245 355 Q 260 355 260 340 L 260 180 Q 260 110 200 90 L 188 78 Z" fill="url(#surfGrad)" stroke="#0369a1" stroke-width="2"/>

          <!-- Handle Hole -->
          <path d="M 215 130 Q 235 140 235 210 Q 235 240 215 245 Q 225 210 225 150 Z" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>

          <!-- Front Label -->
          <rect x="148" y="180" width="75" height="95" rx="8" fill="#ffffff"/>
          <text x="185" y="205" font-family="'Inter', sans-serif" font-size="13" font-weight="900" font-style="italic" fill="#e11d48" text-anchor="middle">Surf excel</text>
          <text x="185" y="218" font-family="'Inter', sans-serif" font-size="8.5" font-weight="800" fill="#0284c7" text-anchor="middle">MATIC LIQUID</text>
          <text x="185" y="230" font-family="'Inter', sans-serif" font-size="6.5" font-weight="700" fill="#64748b" text-anchor="middle">Top Load • 1 Litre</text>

          <!-- 100% PCR Recycled Badge -->
          <rect x="153" y="242" width="65" height="24" rx="6" fill="#10b981"/>
          <text x="185" y="254" font-family="'Inter', sans-serif" font-size="7.5" font-weight="900" fill="#ffffff" text-anchor="middle">100% PCR</text>
          <text x="185" y="262" font-family="'Inter', sans-serif" font-size="6" font-weight="700" fill="#ecfdf5" text-anchor="middle">RECYCLED HDPE</text>

          <!-- Gloss -->
          <path d="M 148 135 L 148 335" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" opacity="0.4"/>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#10b981" text-anchor="middle">2</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#10b981" text-anchor="middle">HDPE</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'parle-g-120g',
    title: 'Parle-G Biscuits 120g',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.14"/></filter>
          <linearGradient id="parleYellow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#fde047"/>
            <stop offset="100%" stop-color="#eab308"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="310" rx="90" ry="16" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Biscuit Pack Brick -->
          <rect x="110" y="150" width="180" height="135" rx="8" fill="url(#parleYellow)" stroke="#ca8a04" stroke-width="2"/>

          <!-- Red Parle Stripe -->
          <rect x="110" y="165" width="180" height="36" fill="#dc2626"/>
          <text x="200" y="190" font-family="'Inter', sans-serif" font-size="22" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="1">Parle-G</text>

          <!-- Girl Silhouette Frame & Subtitle -->
          <circle cx="150" cy="242" r="24" fill="#ffffff" stroke="#ca8a04" stroke-width="1.5"/>
          <text x="150" y="249" font-family="'Inter', sans-serif" font-size="20" text-anchor="middle">👧</text>

          <text x="225" y="235" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#854d0e">ORIGINAL GLUCOSE</text>
          <text x="225" y="250" font-family="'Inter', sans-serif" font-size="9" font-weight="700" fill="#a16207">BISCUITS</text>
          <text x="225" y="268" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#dc2626">NET WT. 120g</text>

          <!-- Wrapper Fin Crimp Seals -->
          <line x1="112" y1="150" x2="112" y2="285" stroke="#ca8a04" stroke-width="3" stroke-dasharray="4,2"/>
          <line x1="288" y1="150" x2="288" y2="285" stroke="#ca8a04" stroke-width="3" stroke-dasharray="4,2"/>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#eab308" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#eab308" text-anchor="middle">5</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#eab308" text-anchor="middle">PP</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'foam-container',
    title: 'Foam Takeout Container',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.14"/></filter>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="335" rx="95" ry="18" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Styrofoam Clamshell Container -->
          <path d="M 110 170 L 290 170 L 270 300 Q 200 320 130 300 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <!-- Lid -->
          <path d="M 100 170 L 120 120 Q 200 110 280 120 L 300 170 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
          <!-- Lock Tab -->
          <rect x="185" y="165" width="30" height="14" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>

          <!-- Foam Texture & Vent Holes -->
          <circle cx="160" cy="140" r="3" fill="#cbd5e1"/>
          <circle cx="240" cy="140" r="3" fill="#cbd5e1"/>

          <!-- Embossed PS #6 Logo -->
          <text x="200" y="240" font-family="'Inter', sans-serif" font-size="12" font-weight="800" fill="#94a3b8" text-anchor="middle">EXPANDED POLYSTYRENE</text>
          <text x="200" y="258" font-family="'Inter', sans-serif" font-size="10" font-weight="900" fill="#ef4444" text-anchor="middle">PS #6 • 25g (High Impact)</text>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#ef4444" text-anchor="middle">6</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#ef4444" text-anchor="middle">PS</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'carry-bag',
    title: 'D-Mart LDPE Carry Bag',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#0f172a" flood-opacity="0.12"/></filter>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="355" rx="75" ry="14" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Poly Carry Bag Outline -->
          <path d="M 130 110 L 160 110 L 160 160 Q 200 170 240 160 L 240 110 L 270 110 L 285 330 Q 200 350 115 330 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>

          <!-- Green Eco Print -->
          <circle cx="200" cy="225" r="30" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
          <text x="200" y="232" font-family="'Inter', sans-serif" font-size="22" text-anchor="middle">🛍️</text>

          <text x="200" y="275" font-family="'Inter', sans-serif" font-size="12" font-weight="900" fill="#047857" text-anchor="middle">REUSABLE CARRY BAG</text>
          <text x="200" y="292" font-family="'Inter', sans-serif" font-size="8" font-weight="700" fill="#64748b" text-anchor="middle">LDPE #4 • 5g Packaging Film</text>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#0284c7" text-anchor="middle">4</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">LDPE</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'colin-500ml',
    title: 'Colin Glass Cleaner 500ml',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.14"/></filter>
          <linearGradient id="colinBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="50%" stop-color="#0284c7"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="365" rx="55" ry="12" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Spray Trigger Head on Top -->
          <path d="M 175 70 L 235 60 L 245 85 L 215 95 L 185 95 Z" fill="#2563eb"/>
          <path d="M 165 75 L 175 70 L 175 88 L 160 88 Z" fill="#ef4444"/> <!-- Red Nozzle -->
          <path d="M 185 95 Q 175 120 180 140" stroke="#2563eb" stroke-width="4" fill="none"/> <!-- Trigger lever -->

          <!-- Bottle Neck & Body -->
          <path d="M 185 95 L 215 95 L 225 150 L 235 345 Q 235 355 220 355 L 180 355 Q 165 355 165 345 L 175 150 Z" fill="url(#colinBlue)" stroke="#0284c7" stroke-width="1.5"/>

          <!-- Front Colin Label -->
          <rect x="170" y="195" width="60" height="75" rx="6" fill="#ffffff"/>
          <text x="200" y="222" font-family="'Inter', sans-serif" font-size="15" font-weight="900" fill="#2563eb" text-anchor="middle" letter-spacing="0.5">Colin</text>
          <text x="200" y="235" font-family="'Inter', sans-serif" font-size="6.5" font-weight="800" fill="#dc2626" text-anchor="middle">GLASS CLEANER</text>
          <text x="200" y="246" font-family="'Inter', sans-serif" font-size="6" font-weight="700" fill="#16a34a" text-anchor="middle">🌱 50% PCR HDPE</text>
          <text x="200" y="258" font-family="'Inter', sans-serif" font-size="7" font-weight="800" fill="#0f172a" text-anchor="middle">500 ml</text>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#2563eb" text-anchor="middle">2</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#2563eb" text-anchor="middle">HDPE</text>
        </g>
      </svg>
    `
  },
  {
    filename: 'berry-punnet',
    title: 'Berry Plastic Punnet 250g',
    render: () => `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f8fafc"/></linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#0f172a" flood-opacity="0.12"/></filter>
          <linearGradient id="petPunnet" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f0f9ff" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#bae6fd" stop-opacity="0.8"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg)"/>
        <ellipse cx="200" cy="335" rx="85" ry="16" fill="#94a3b8" opacity="0.25"/>

        <g filter="url(#shadow)">
          <!-- Clear Clamshell Basket -->
          <path d="M 120 180 L 280 180 L 260 300 Q 200 315 140 300 Z" fill="url(#petPunnet)" stroke="#38bdf8" stroke-width="2"/>
          <path d="M 115 180 L 130 145 Q 200 135 270 145 L 285 180 Z" fill="url(#petPunnet)" stroke="#38bdf8" stroke-width="2"/>

          <!-- Fresh Red Strawberries inside -->
          <text x="165" y="235" font-family="'Inter', sans-serif" font-size="28" text-anchor="middle">🍓</text>
          <text x="200" y="230" font-family="'Inter', sans-serif" font-size="28" text-anchor="middle">🍓</text>
          <text x="235" y="235" font-family="'Inter', sans-serif" font-size="28" text-anchor="middle">🍓</text>
          <text x="180" y="265" font-family="'Inter', sans-serif" font-size="28" text-anchor="middle">🍓</text>
          <text x="220" y="265" font-family="'Inter', sans-serif" font-size="28" text-anchor="middle">🍓</text>

          <!-- Label -->
          <rect x="160" y="270" width="80" height="18" rx="4" fill="#047857"/>
          <text x="200" y="282" font-family="'Inter', sans-serif" font-size="8" font-weight="900" fill="#ffffff" text-anchor="middle">FRESH BERRIES • 250g</text>
        </g>

        <!-- Resin Badge -->
        <g transform="translate(315, 30)">
          <polygon points="15,0 30,26 0,26" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="15" y="21" font-family="'Inter', sans-serif" font-size="11" font-weight="900" fill="#0284c7" text-anchor="middle">1</text>
          <text x="15" y="38" font-family="'Inter', sans-serif" font-size="9" font-weight="800" fill="#0284c7" text-anchor="middle">PET</text>
        </g>
      </svg>
    `
  }
];

let generatedCount = 0;

targetDirs.forEach(dir => {
  products.forEach(p => {
    const svgCode = p.render().trim();
    // Save as .svg
    fs.writeFileSync(path.join(dir, `${p.filename}.svg`), svgCode, 'utf8');
    // Save as .png (SVG data wrapped or readable image vector)
    fs.writeFileSync(path.join(dir, `${p.filename}.png`), svgCode, 'utf8');
    generatedCount++;
  });
});

console.log(`✅ Generated ${products.length} realistic product packshots (${generatedCount} files saved across directories).`);
