const { materialsData, calculateEcoImpact, calculateCartTotals } = require('../utils/ecoEngine');

/**
 * GET /api/materials
 */
function getMaterials(req, res) {
  try {
    res.json({
      success: true,
      materials: materialsData
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to retrieve materials' });
  }
}

/**
 * POST /api/calculate/eco-impact
 * Body: { material: "PET", weightGrams: 50, pcrRatio: 0 }
 */
function calculateImpactEndpoint(req, res) {
  try {
    const { material, weightGrams, pcrRatio = 0 } = req.body;

    if (!material) {
      return res.status(400).json({ success: false, message: 'Material is required' });
    }

    if (weightGrams === undefined || isNaN(Number(weightGrams)) || Number(weightGrams) < 0) {
      return res.status(400).json({ success: false, message: 'Valid positive weight in grams is required' });
    }

    const impact = calculateEcoImpact(material, Number(weightGrams), Number(pcrRatio));

    res.json({
      success: true,
      ...impact
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message || 'Calculation error'
    });
  }
}

/**
 * POST /api/cart/calculate
 * Body: { items: [{ product, quantity }] }
 */
function calculateCartEndpoint(req, res) {
  try {
    const { items = [] } = req.body;

    if (!Array.isArray(items)) {
      return res.status(400).json({ success: false, message: 'Items must be an array' });
    }

    const cartTotals = calculateCartTotals(items);

    res.json({
      success: true,
      ...cartTotals
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: err.message || 'Error calculating cart totals'
    });
  }
}

module.exports = {
  getMaterials,
  calculateImpactEndpoint,
  calculateCartEndpoint
};
