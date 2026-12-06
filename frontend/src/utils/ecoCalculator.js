// Material Parameter Registry - Exact values from specification
export const MATERIALS = {
  PET: {
    material: 'PET',
    name: 'Polyethylene Terephthalate',
    resinId: '#1',
    baseRate: 15.00,
    toxicityFactor: 0.05,
    maxRecyclabilityDiscount: 5.00,
    emissionFactor: 2.15,
    description: 'Commonly used in soda and water bottles, food jars.',
    recyclability: 'High',
    typicalUses: 'Beverage bottles, cosmetic containers, trays'
  },
  HDPE: {
    material: 'HDPE',
    name: 'High-Density Polyethylene',
    resinId: '#2',
    baseRate: 18.00,
    toxicityFactor: 0.10,
    maxRecyclabilityDiscount: 6.00,
    emissionFactor: 1.90,
    description: 'Used for milk jugs, detergent bottles, and shampoo containers.',
    recyclability: 'High',
    typicalUses: 'Detergents, shampoo jugs, milk containers'
  },
  PVC: {
    material: 'PVC',
    name: 'Polyvinyl Chloride',
    resinId: '#3',
    baseRate: 45.00,
    toxicityFactor: 0.50,
    maxRecyclabilityDiscount: 2.00,
    emissionFactor: 3.10,
    description: 'Used in blister packs, hardware packaging, and pipes.',
    recyclability: 'Low',
    typicalUses: 'Blister packs, construction, hardware wraps'
  },
  LDPE: {
    material: 'LDPE',
    name: 'Low-Density Polyethylene',
    resinId: '#4',
    baseRate: 20.00,
    toxicityFactor: 0.15,
    maxRecyclabilityDiscount: 5.00,
    emissionFactor: 2.08,
    description: 'Used for grocery bags, squeezable bottles, and bread wraps.',
    recyclability: 'Moderate',
    typicalUses: 'Bags, food wraps, squeeze bottles'
  },
  PP: {
    material: 'PP',
    name: 'Polypropylene',
    resinId: '#5',
    baseRate: 22.00,
    toxicityFactor: 0.12,
    maxRecyclabilityDiscount: 6.00,
    emissionFactor: 1.95,
    description: 'Used for yogurt tubs, bottle caps, medicine bottles, and snack packaging.',
    recyclability: 'Moderate',
    typicalUses: 'Snack bags, yogurt tubs, meal prep boxes'
  },
  PS: {
    material: 'PS',
    name: 'Polystyrene / Styrofoam',
    resinId: '#6',
    baseRate: 50.00,
    toxicityFactor: 0.30,
    maxRecyclabilityDiscount: 0.00,
    emissionFactor: 3.45,
    description: 'Used for disposable foam cups, takeout food trays, and packing peanuts.',
    recyclability: 'Very Low',
    typicalUses: 'Takeout clamshells, foam cups, protective inserts'
  }
};

/**
 * Dynamic Environmental Impact & Eco-Tax Calculator
 * Strictly follows exact mathematical formulas with zero hardcoding and zero 50% conditions.
 */
export function calculateEcoImpact(materialKey, weightGrams, pcrRatio = 0) {
  const key = (materialKey || 'PET').toUpperCase().trim();
  const spec = MATERIALS[key] || MATERIALS.PET;
  const numWeight = Math.max(0, Number(weightGrams) || 0);
  const validPcr = Math.max(0, Math.min(1, Number(pcrRatio) || 0));

  // Step 1 - Convert weight to kg
  const weightKg = numWeight / 1000;

  // Step 2 - Base Eco-Tax
  const baseTax = weightKg * spec.baseRate;

  // Step 3 - Apply Toxicity Factor
  const taxWithToxicity = baseTax * (1 + spec.toxicityFactor);

  // Step 4 - Calculate PCR / Recyclability Discount
  const pcrDiscount = weightKg * spec.maxRecyclabilityDiscount * validPcr;

  // Step 5 - Final Eco-Tax (rounded to 2 decimal places)
  const finalEcoTax = Math.max(0, taxWithToxicity - pcrDiscount);

  // Carbon Footprint = Weight (grams) × Emission Factor (g CO2e/g)
  const carbonFootprint = numWeight * spec.emissionFactor;

  // Calculate EcoScore
  const ecoScore = calculateEcoScore(spec, validPcr, numWeight, carbonFootprint);

  return {
    material: spec.material,
    resinId: spec.resinId,
    materialName: spec.name,
    weightGrams: numWeight,
    pcrRatio: validPcr,
    pcrPercentage: Math.round(validPcr * 100),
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
      pcrRatio: validPcr,
      pcrDiscount: Number(pcrDiscount.toFixed(4)),
      emissionFactor: spec.emissionFactor
    }
  };
}

/**
 * Calculates a dynamic EcoScan Score
 */
export function calculateEcoScore(spec, pcrRatio, weightGrams, carbonFootprint) {
  const emissionRatio = Math.min(1, spec.emissionFactor / 3.5);
  const toxicityRatio = Math.min(1, spec.toxicityFactor / 0.50);
  const weightRatio = Math.min(1, weightGrams / 200);

  let score = 100 - (emissionRatio * 35 + toxicityRatio * 35 + weightRatio * 10);
  score += pcrRatio * 25;

  const roundedScore = Math.max(10, Math.min(99, Math.round(score)));

  let grade = 'C';
  let label = 'Moderate';
  let color = '#f59e0b';
  let badgeBg = 'rgba(245, 158, 11, 0.15)';
  let borderColor = '#f59e0b';

  if (roundedScore >= 85) {
    grade = 'A';
    label = 'Excellent';
    color = '#10b981';
    badgeBg = 'rgba(16, 185, 129, 0.15)';
    borderColor = '#10b981';
  } else if (roundedScore >= 70) {
    grade = 'B';
    label = 'Good';
    color = '#34d399';
    badgeBg = 'rgba(52, 211, 153, 0.15)';
    borderColor = '#34d399';
  } else if (roundedScore >= 50) {
    grade = 'C';
    label = 'Moderate';
    color = '#f59e0b';
    badgeBg = 'rgba(245, 158, 11, 0.15)';
    borderColor = '#f59e0b';
  } else if (roundedScore >= 30) {
    grade = 'D';
    label = 'High Impact';
    color = '#f97316';
    badgeBg = 'rgba(249, 115, 22, 0.15)';
    borderColor = '#f97316';
  } else {
    grade = 'E';
    label = 'Very High Impact';
    color = '#ef4444';
    badgeBg = 'rgba(239, 68, 68, 0.15)';
    borderColor = '#ef4444';
  }

  return {
    score: roundedScore,
    grade,
    label,
    color,
    badgeBg,
    borderColor
  };
}

/**
 * Calculates cart totals
 */
export function calculateCartTotals(items = []) {
  let subtotal = 0;
  let totalEcoTax = 0;
  let totalCarbonFootprint = 0;
  const processedItems = [];

  for (const item of items) {
    const product = item.product || item;
    const qty = Math.max(1, parseInt(item.quantity || 1, 10));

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
    finalTotal
  };
}
