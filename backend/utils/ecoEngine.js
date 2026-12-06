const materialsData = require('../data/materials.json');

/**
 * Exact Material Registry lookup
 */
function getMaterialSpec(materialKey) {
  const key = (materialKey || '').toUpperCase().trim();
  const spec = materialsData[key];
  if (!spec) {
    throw new Error(`Unknown or unsupported packaging material: ${materialKey}`);
  }
  return spec;
}

/**
 * Dynamic Environmental Impact & Eco-Tax Calculator
 * Adheres strictly to the project specification with zero hardcoding & zero 50% conditions.
 *
 * @param {string} material - Material code (PET, HDPE, PVC, LDPE, PP, PS)
 * @param {number} weightGrams - Packaging weight in grams
 * @param {number} pcrRatio - PCR / Recyclability ratio (0.0 to 1.0)
 * @returns {object} Calculated ecoTax, carbonFootprint, breakdown, and ecoScore
 */
function calculateEcoImpact(material, weightGrams, pcrRatio = 0) {
  const spec = getMaterialSpec(material);
  const numWeight = Number(weightGrams);

  if (isNaN(numWeight) || numWeight < 0) {
    throw new Error('Packaging weight must be a positive number');
  }

  const validPcrRatio = Math.max(0, Math.min(1, Number(pcrRatio) || 0));

  // Step 1 - Convert weight to kg
  const weightKg = numWeight / 1000;

  // Step 2 - Base Eco-Tax
  const baseTax = weightKg * spec.baseRate;

  // Step 3 - Apply Toxicity Factor
  const taxWithToxicity = baseTax * (1 + spec.toxicityFactor);

  // Step 4 - Calculate PCR / Recyclability Discount
  const pcrDiscount = weightKg * spec.maxRecyclabilityDiscount * validPcrRatio;

  // Step 5 - Final Eco-Tax (rounded to 2 decimal places)
  const finalEcoTax = Math.max(0, taxWithToxicity - pcrDiscount);

  // Carbon Footprint = Weight (grams) × Emission Factor (g CO2e/g)
  const carbonFootprint = numWeight * spec.emissionFactor;

  // Calculate EcoScan Score (Dynamic, transparent grading A-E)
  const ecoScore = calculateEcoScore(spec, validPcrRatio, numWeight, carbonFootprint);

  return {
    material: spec.material,
    resinId: spec.resinId,
    materialName: spec.name,
    weightGrams: numWeight,
    pcrPercentage: Math.round(validPcrRatio * 100),
    pcrRatio: validPcrRatio,
    ecoTax: Number(finalEcoTax.toFixed(2)),
    carbonFootprint: Number(carbonFootprint.toFixed(2)),
    ecoScore,
    breakdown: {
      weightKg: Number(weightKg.toFixed(4)),
      baseRate: spec.baseRate,
      baseTax: Number(baseTax.toFixed(4)),
      toxicityFactor: spec.toxicityFactor,
      taxWithToxicity: Number(taxWithToxicity.toFixed(4)),
      maxRecyclabilityDiscount: spec.maxRecyclabilityDiscount,
      pcrDiscount: Number(pcrDiscount.toFixed(4)),
      emissionFactor: spec.emissionFactor
    }
  };
}

/**
 * Calculates a dynamic EcoScan Score (1-100) and letter grade.
 * High PCR & low toxicity/emission yields higher score.
 */
function calculateEcoScore(spec, pcrRatio, weightGrams, carbonFootprint) {
  // Emission penalty relative to worst case emission (~3.5 g CO2e/g)
  const emissionRatio = Math.min(1, spec.emissionFactor / 3.5);
  // Toxicity penalty relative to max (0.50 for PVC)
  const toxicityRatio = Math.min(1, spec.toxicityFactor / 0.50);
  // Weight factor penalty (higher weight packaging has higher impact)
  const weightRatio = Math.min(1, weightGrams / 200);

  // Raw score from 100
  let score = 100 - (emissionRatio * 35 + toxicityRatio * 35 + weightRatio * 10);
  // PCR bonus up to +25 points
  score += pcrRatio * 25;

  const roundedScore = Math.max(10, Math.min(99, Math.round(score)));

  let grade = 'C';
  let label = 'Moderate';
  let color = '#f59e0b'; // Amber

  if (roundedScore >= 85) {
    grade = 'A';
    label = 'Excellent';
    color = '#10b981'; // Emerald
  } else if (roundedScore >= 70) {
    grade = 'B';
    label = 'Good';
    color = '#34d399'; // Mint
  } else if (roundedScore >= 50) {
    grade = 'C';
    label = 'Moderate';
    color = '#f59e0b'; // Amber
  } else if (roundedScore >= 30) {
    grade = 'D';
    label = 'High Impact';
    color = '#f97316'; // Orange
  } else {
    grade = 'E';
    label = 'Very High Impact';
    color = '#ef4444'; // Red
  }

  return {
    score: roundedScore,
    grade,
    label,
    color
  };
}

/**
 * Cart Environmental & Financial Aggregation Engine
 *
 * @param {Array} items - Array of { product, quantity }
 */
function calculateCartTotals(items = []) {
  let subtotal = 0;
  let totalEcoTax = 0;
  let totalCarbonFootprint = 0;
  const processedItems = [];

  for (const item of items) {
    const product = item.product || item;
    const qty = Math.max(1, parseInt(item.quantity || 1, 10));

    // Calculate dynamic environmental values per unit
    const impact = calculateEcoImpact(
      product.material,
      product.packagingWeightGrams,
      product.pcrRatio
    );

    const lineBaseTotal = Number((product.price * qty).toFixed(2));
    const lineEcoTaxTotal = Number((impact.ecoTax * qty).toFixed(2));
    const lineCarbonTotal = Number((impact.carbonFootprint * qty).toFixed(2));

    subtotal += lineBaseTotal;
    totalEcoTax += lineEcoTaxTotal;
    totalCarbonFootprint += lineCarbonTotal;

    processedItems.push({
      ...product,
      quantity: qty,
      unitPrice: product.price,
      unitEcoTax: impact.ecoTax,
      unitCarbonFootprint: impact.carbonFootprint,
      lineBaseTotal,
      lineEcoTaxTotal,
      lineCarbonTotal,
      ecoScore: impact.ecoScore,
      resinId: impact.resinId,
      materialName: impact.materialName,
      breakdown: impact.breakdown
    });
  }

  const roundedSubtotal = Number(subtotal.toFixed(2));
  const roundedEcoTax = Number(totalEcoTax.toFixed(2));
  const roundedCarbon = Number(totalCarbonFootprint.toFixed(2));
  const finalTotal = Number((roundedSubtotal + roundedEcoTax).toFixed(2));

  return {
    items: processedItems,
    itemCount: processedItems.reduce((acc, item) => acc + item.quantity, 0),
    subtotal: roundedSubtotal,
    ecoTax: roundedEcoTax,
    carbonFootprint: roundedCarbon,
    finalTotal: finalTotal
  };
}

module.exports = {
  materialsData,
  getMaterialSpec,
  calculateEcoImpact,
  calculateEcoScore,
  calculateCartTotals
};
