# EcoStore — Smart Environmental Impact Quick-Commerce

> **Brand:** *EcoStore*  
> **Tagline:** *Shop Smart. Know Your Impact.*

EcoStore is a modern, full-stack, quick-commerce web application inspired by applications like **Zepto, Blinkit, and Instamart**, integrated with a deterministic **Environmental Intelligence & Dynamic Eco-Tax Billing Engine**.

---

## 🌟 Key Features

1. **Modern Quick-Commerce Experience:**
   - 10-Minute Green Express delivery interface
   - Product catalog across 9+ categories (Beverages, Snacks, Grocery, Household, Cleaning, Personal Care, Electronics, Hardware, Sustainable Products)
   - Multi-parameter dynamic filtering by category, material, environmental impact, and price
   - Live interactive search by product name, brand, category, and polymer material

2. **Deterministic Mathematical Calculation Engine:**
   - **Dynamic Eco-Tax** calculated based on resin toxicity, packaging mass, and PCR discounts.
   - **Carbon Footprint** calculated dynamically using exact material emission factors.
   - **Zero 50% Thresholds:** No arbitrary 50% environmental impact condition anywhere in code, formulas, or UI.
   - **EcoScan Score:** Dynamic A/B/C/D/E sustainability grade and visual gauge.

3. **Smart Scanners:**
   - **Barcode Scanner:** Optical webcam viewfinder with live bounding laser, manual barcode lookup fallback, and clickable sample barcodes.
   - **AI Packaging Scanner:** MobileNetV3 deep learning polymer classification interface with resin code detection, confidence meters, and interactive weight/PCR parameter tuning.

4. **Transparent Billing & Eco Receipts:**
   - Slide-over real-time Cart Drawer with instantaneous line-item and summary recalculations.
   - Complete Checkout with delivery address, green delivery slots, and mock payment methods (UPI, Cards, COD).
   - Digital **Eco Receipt** with itemized packaging emission tally, Eco-Tax breakdown, and printable invoice.

5. **Eco Dashboard:**
   - Personal sustainability ledger tracking total products purchased, lifetime carbon footprint, and Eco-Tax contributions.
   - Interactive SVG charts showing carbon and tax breakdowns by packaging material.
   - Sustainability milestone badges.

---

## 📐 Mathematical Calculation Engine

### Material Parameter Registry

| Resin ID | Material Code | Material Name | Base Rate | Toxicity Factor | Max Recyclability Discount | Emission Factor |
|:---:|:---:|:---|:---:|:---:|:---:|:---:|
| **#1** | **PET** | Polyethylene Terephthalate | ₹15.00 / kg | 0.05 | ₹5.00 / kg | 2.15 g CO₂e/g |
| **#2** | **HDPE** | High-Density Polyethylene | ₹18.00 / kg | 0.10 | ₹6.00 / kg | 1.90 g CO₂e/g |
| **#3** | **PVC** | Polyvinyl Chloride | ₹45.00 / kg | 0.50 | ₹2.00 / kg | 3.10 g CO₂e/g |
| **#4** | **LDPE** | Low-Density Polyethylene | ₹20.00 / kg | 0.15 | ₹5.00 / kg | 2.08 g CO₂e/g |
| **#5** | **PP** | Polypropylene | ₹22.00 / kg | 0.12 | ₹6.00 / kg | 1.95 g CO₂e/g |
| **#6** | **PS** | Polystyrene / Styrofoam | ₹50.00 / kg | 0.30 | ₹0.00 / kg | 3.45 g CO₂e/g |

---

### Exact Formulas

$$\text{WeightKg} = \frac{\text{WeightGrams}}{1000}$$

$$\text{BaseTax} = \text{WeightKg} \times \text{BaseRate}$$

$$\text{TaxWithToxicity} = \text{BaseTax} \times (1 + \text{ToxicityFactor})$$

$$\text{PCRDiscount} = \text{WeightKg} \times \text{MaxRecyclabilityDiscount} \times \text{clamp}(\text{PCRRatio}, 0, 1)$$

$$\text{FinalEcoTax} = \max(0, \text{TaxWithToxicity} - \text{PCRDiscount}) \quad \text{(Rounded to 2 decimals)}$$

$$\text{CarbonFootprint} = \text{WeightGrams} \times \text{EmissionFactor} \quad \text{(Rounded to 2 decimals)}$$

---

## 🧪 Specification Verification Test

The application has been verified against the test benchmark:

| Product | Price | Material | Weight | PCR | Eco-Tax | Carbon Footprint |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| **2L Soda Beverage Bottle** | ₹90.00 | PET (#1) | 50 g | 0% | **₹0.79** | **107.50 g CO₂e** |
| **Eco Liquid Detergent Container** | ₹350.00 | HDPE (#2) | 120 g | 100% | **₹1.66** | **228.00 g CO₂e** |
| **Hardware Tools Packaging** | ₹180.00 | PVC (#3) | 40 g | 0% | **₹2.70** | **124.00 g CO₂e** |
| **Styrofoam Takeout Container** | ₹65.00 | PS (#6) | 25 g | 0% | **₹1.63** | **86.25 g CO₂e** |

### Verified Combined Cart Totals:
- **Subtotal:** ₹685.00
- **Total Eco-Tax:** ₹6.78
- **Total Carbon Footprint:** 545.75 g CO₂e
- **Final Total:** ₹691.78

---

## 🚀 Running the Project in Visual Studio Code

### Prerequisites
- Node.js (v18+ recommended)
- npm

### 1. Run Automated Test Suite
```bash
node backend/tests/calculation.test.js
```

### 2. Start Backend Server
```bash
cd backend
npm install
npm run dev
```
Backend will start on `http://localhost:5000`.

### 3. Start Frontend App
In a second terminal window:
```bash
cd frontend
npm install
npm run dev
```
Frontend will be live at `http://localhost:5173`.

---

## 📁 Project Structure

```text
major project/
├── backend/
│   ├── config/db.js                 # Dual-mode DB (MongoDB + In-Memory Fallback)
│   ├── controllers/
│   │   ├── productController.js      # Products & better eco alternatives
│   │   ├── ecoController.js          # Dynamic calculation endpoints
│   │   ├── orderController.js        # Orders & user dashboard analytics
│   │   └── scanController.js         # Barcode & MobileNetV3 AI detection
│   ├── data/
│   │   ├── materials.json            # Material parameter registry
│   │   └── products.json             # 9+ categories quick commerce catalog
│   ├── routes/api.js                 # API route mapping
│   ├── tests/calculation.test.js     # Exact verification unit tests
│   ├── utils/ecoEngine.js            # Pure mathematical formula engine
│   ├── server.js                     # Express server
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── favicon.svg               # EcoScan AI vector brand icon
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx            # Header with search, location & cart badge
│   │   │   ├── MobileBottomNav.jsx   # Mobile bottom navigation with scan button
│   │   │   ├── HeroSection.jsx       # Quick commerce green hero banner
│   │   │   ├── QuickInfoCards.jsx    # 4 environmental feature cards
│   │   │   ├── CategoryBar.jsx       # Horizontal category selector
│   │   │   ├── ProductCard.jsx       # Product card with dynamic eco tags
│   │   │   ├── ProductGrid.jsx       # Responsive grid & skeleton loaders
│   │   │   ├── ProductDetailsModal.jsx # Step-by-step formula breakdown modal
│   │   │   ├── EcoScoreBadge.jsx     # Visual A/B/C/D/E score badge
│   │   │   ├── CartDrawer.jsx        # Slide-over quick cart
│   │   │   └── Footer.jsx            # Professional footer & registry table
│   │   ├── context/
│   │   │   ├── CartContext.jsx       # Global cart state & test loader
│   │   │   └── ToastContext.jsx      # Animated toast notifications
│   │   ├── pages/
│   │   │   ├── HomePage.jsx          # Home page with test shelf & hero
│   │   │   ├── CatalogPage.jsx       # Filterable & searchable catalog
│   │   │   ├── CartPage.jsx          # Dedicated cart page
│   │   │   ├── CheckoutPage.jsx      # Checkout with mock payments
│   │   │   ├── ReceiptPage.jsx       # Digital printable Eco Receipt
│   │   │   ├── BarcodeScannerPage.jsx# Optical & manual barcode scanner
│   │   │   ├── PackagingScannerPage.jsx # AI polymer scanner interface
│   │   │   └── DashboardPage.jsx     # Sustainability ledger & SVG charts
│   │   ├── services/api.js           # API client with seamless offline fallback
│   │   ├── styles/index.css          # Zepto/Blinkit modern design system
│   │   ├── utils/ecoCalculator.js    # Client-side dynamic calculator
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── package.json                      # Root scripts
└── README.md
```
