const { calculateEcoImpact, calculateCartTotals } = require('../utils/ecoEngine');
const products = require('../data/products.json');

function runTests() {
  console.log('================================================================');
  console.log(' 🌱 EcoScan AI - 13 Product Verification & Calculation Engine 🌱');
  console.log('================================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(` ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(` ❌ FAIL: ${message}`);
      failed++;
    }
  }

  const expectedTable = [
    { id: 'P001', name: 'Bisleri 1L', mat: 'PET', wt: 25, pcr: 0, expTax: 0.39, expCo2: 53.75 },
    { id: 'P002', name: 'Coca-Cola 500ml', mat: 'PET', wt: 30, pcr: 0, expTax: 0.47, expCo2: 64.50 },
    { id: 'P003', name: 'Pepsi 2L', mat: 'PET', wt: 50, pcr: 0, expTax: 0.79, expCo2: 107.50 },
    { id: 'P004', name: 'Amul Milk 1L', mat: 'LDPE', wt: 8, pcr: 0, expTax: 0.18, expCo2: 16.64 },
    { id: 'P005', name: 'Lakmé Sunscreen', mat: 'HDPE', wt: 15, pcr: 0, expTax: 0.30, expCo2: 28.50 },
    { id: 'P006', name: 'Head & Shoulders', mat: 'HDPE', wt: 25, pcr: 0.30, expTax: 0.45, expCo2: 47.50 },
    { id: 'P007', name: 'Fortune Oil 1L', mat: 'PET', wt: 35, pcr: 0, expTax: 0.55, expCo2: 75.25 },
    { id: 'P008', name: 'Surf Excel 1L', mat: 'HDPE', wt: 120, pcr: 1.0, expTax: 1.66, expCo2: 228.00 },
    { id: 'P009', name: 'Parle-G 120g', mat: 'PP', wt: 10, pcr: 0, expTax: 0.25, expCo2: 19.50 },
    { id: 'P010', name: 'Foam Container', mat: 'PS', wt: 25, pcr: 0, expTax: 1.63, expCo2: 86.25 },
    { id: 'P011', name: 'Carry Bag', mat: 'LDPE', wt: 5, pcr: 0, expTax: 0.11, expCo2: 10.40 },
    { id: 'P012', name: 'Colin 500ml', mat: 'HDPE', wt: 40, pcr: 0.50, expTax: 0.67, expCo2: 76.00 },
    { id: 'P013', name: 'Berry Punnet', mat: 'PET', wt: 15, pcr: 0, expTax: 0.24, expCo2: 32.25 }
  ];

  expectedTable.forEach((item, idx) => {
    const res = calculateEcoImpact(item.mat, item.wt, item.pcr);
    console.log(`[Product ${idx + 1}] ${item.name} (${item.mat}, ${item.wt}g, ${Math.round(item.pcr * 100)}% PCR)`);
    assert(res.ecoTax === item.expTax, `Eco-Tax matches: ₹${res.ecoTax} (Expected: ₹${item.expTax})`);
    assert(res.carbonFootprint === item.expCo2, `Carbon matches: ${res.carbonFootprint} g CO2e (Expected: ${item.expCo2} g CO2e)`);
  });

  // Test Combined Cart Aggregation
  console.log('\n[Cart Test] Multi-Item Aggregation Verification');
  const cartItems = [
    { product: products.find(p => p.id === 'P003'), quantity: 1 }, // Pepsi 2L (₹90, tax 0.79, co2 107.50)
    { product: products.find(p => p.id === 'P008'), quantity: 1 }, // Surf Excel (₹350, tax 1.66, co2 228.00)
    { product: products.find(p => p.id === 'P007'), quantity: 1 }, // Fortune Oil (₹145, tax 0.55, co2 75.25)
    { product: products.find(p => p.id === 'P010'), quantity: 1 }  // Foam Container (₹25, tax 1.63, co2 86.25)
  ];

  const cartTotals = calculateCartTotals(cartItems);
  assert(cartTotals.subtotal === 610.00, `Expected Subtotal ₹610.00, got ₹${cartTotals.subtotal}`);
  assert(cartTotals.ecoTax === 4.63, `Expected Total Eco-Tax ₹4.63, got ₹${cartTotals.ecoTax}`);
  assert(cartTotals.carbonFootprint === 497.00, `Expected Total Carbon 497.00 g CO2e, got ${cartTotals.carbonFootprint} g CO2e`);
  assert(cartTotals.finalTotal === 614.63, `Expected Final Total ₹614.63, got ₹${cartTotals.finalTotal}`);

  console.log('\n================================================================');
  console.log(` Summary: ${passed} Passed, ${failed} Failed`);
  console.log('================================================================\n');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
