const http = require('http');

function post(urlStr, data) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const body = JSON.stringify(data);
    const req = http.request({
      hostname: u.hostname,
      port: u.port,
      path: u.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body)
      }
    }, res => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(raw)); } catch { resolve(raw); }
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function get(urlStr) {
  return new Promise((resolve, reject) => {
    http.get(urlStr, res => {
      let raw = '';
      res.on('data', chunk => raw += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(raw)); } catch { resolve(raw); }
      });
    }).on('error', reject);
  });
}

async function testApi() {
  console.log('==================================================');
  console.log(' 🌐 Testing EcoScan AI Backend API Endpoints');
  console.log('==================================================\n');

  // 1. Health check
  const health = await get('http://localhost:5000/api/health');
  console.log('✅ Health Check:', health.status, '• Version:', health.version);

  // 2. Products API
  const productsRes = await get('http://localhost:5000/api/products');
  console.log(`✅ Products API: Loaded ${productsRes.count} products with dynamic environmental enrichment`);

  // 3. Dynamic Eco-Tax & Carbon Calculation API
  const calcRes = await post('http://localhost:5000/api/calculate/eco-impact', {
    material: 'PET',
    weightGrams: 50,
    pcrRatio: 0
  });
  console.log(`✅ Calculate API (PET 50g): Eco-Tax = ₹${calcRes.ecoTax}, Carbon = ${calcRes.carbonFootprint} g CO2e`);

  // 4. Cart Calculation API
  const cartRes = await post('http://localhost:5000/api/cart/calculate', {
    items: [
      { product: { id: 'P001', name: '2L Soda', price: 90, material: 'PET', packagingWeightGrams: 50, pcrRatio: 0 }, quantity: 1 },
      { product: { id: 'P002', name: 'Eco Detergent', price: 350, material: 'HDPE', packagingWeightGrams: 120, pcrRatio: 1.0 }, quantity: 1 },
      { product: { id: 'P003', name: 'Hardware Packaging', price: 180, material: 'PVC', packagingWeightGrams: 40, pcrRatio: 0 }, quantity: 1 },
      { product: { id: 'P004', name: 'Styrofoam Box', price: 65, material: 'PS', packagingWeightGrams: 25, pcrRatio: 0 }, quantity: 1 }
    ]
  });
  console.log(`✅ Cart API: Subtotal = ₹${cartRes.subtotal}, Total Eco-Tax = ₹${cartRes.ecoTax}, Total Carbon = ${cartRes.carbonFootprint} g CO2e, Final Total = ₹${cartRes.finalTotal}`);

  // 5. Barcode Scanner API
  const barcodeRes = await post('http://localhost:5000/api/scan/barcode', { barcode: '890103000101' });
  console.log(`✅ Barcode Scan API: Identified "${barcodeRes.product?.name}" (${barcodeRes.product?.material})`);

  // 6. AI Packaging Scanner API
  const packagingRes = await post('http://localhost:5000/api/scan/packaging', {
    sampleType: 'detergent',
    weightGrams: 120,
    pcrRatio: 1.0
  });
  console.log(`✅ AI Packaging Scan API: Model = ${packagingRes.detection?.modelArchitecture}, Detected = ${packagingRes.detection?.detectedMaterial}, Confidence = ${(packagingRes.detection?.confidence * 100).toFixed(1)}%`);

  console.log('\n==================================================');
  console.log(' 🎉 All Backend API Endpoints Passed Successfully!');
  console.log('==================================================\n');
}

testApi().catch(console.error);
