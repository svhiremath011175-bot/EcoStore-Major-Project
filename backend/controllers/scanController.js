const { memoryDb } = require('../config/db');
const { calculateEcoImpact } = require('../utils/ecoEngine');
const { enrichProduct } = require('./productController');

/**
 * POST /api/scan/barcode
 * Body: { barcode: "890103000101" }
 */
function scanBarcode(req, res) {
  try {
    const { barcode } = req.body;

    if (!barcode || String(barcode).trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Barcode string is required'
      });
    }

    const cleanBarcode = String(barcode).trim();
    const product = memoryDb.getProductById(cleanBarcode);

    if (!product) {
      // Find similar or suggest demo barcodes
      const demoBarcodes = memoryDb.getProducts().slice(0, 4).map(p => ({
        name: p.name,
        barcode: p.barcode,
        material: p.material
      }));

      return res.status(404).json({
        success: false,
        message: `No product found matching barcode: ${cleanBarcode}`,
        demoBarcodes
      });
    }

    const enriched = enrichProduct(product);

    res.json({
      success: true,
      message: 'Product identified successfully via Barcode Scanner',
      product: enriched
    });
  } catch (err) {
    console.error('Barcode scan error:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to process barcode scan'
    });
  }
}

/**
 * POST /api/scan/packaging
 * AI Packaging Scanner (MobileNetV3 Polymer Detection Interface)
 * Body: { imageBase64, materialOverride, weightGrams, pcrRatio }
 */
function scanPackaging(req, res) {
  try {
    const { materialOverride, weightGrams = 45, pcrRatio = 0.5, sampleType } = req.body;

    // Polymer classification simulation based on MobileNetV3 deep learning pipeline
    const samplePresets = {
      bottle: { material: 'PET', resinId: '#1', weight: 50, pcr: 0.2, confidence: 0.984, label: 'Clear Beverage Container (Polyethylene Terephthalate)' },
      detergent: { material: 'HDPE', resinId: '#2', weight: 110, pcr: 0.8, confidence: 0.967, label: 'Opaque Detergent Jug (High-Density Polyethylene)' },
      blister: { material: 'PVC', resinId: '#3', weight: 35, pcr: 0.0, confidence: 0.942, label: 'Rigid Blister Card Packaging (Polyvinyl Chloride)' },
      pouch: { material: 'LDPE', resinId: '#4', weight: 20, pcr: 0.4, confidence: 0.958, label: 'Flexible Squeeze Film Pouch (Low-Density Polyethylene)' },
      tub: { material: 'PP', resinId: '#5', weight: 22, pcr: 0.5, confidence: 0.971, label: 'Rigid Snap-Lid Tub (Polypropylene)' },
      takeout: { material: 'PS', resinId: '#6', weight: 25, pcr: 0.0, confidence: 0.989, label: 'Expanded Foam Container (Polystyrene / Styrofoam)' }
    };

    let selectedPreset = samplePresets[sampleType] || samplePresets.bottle;

    const detectedMaterial = materialOverride || selectedPreset.material;
    const finalWeight = Number(weightGrams) || selectedPreset.weight;
    const finalPcrRatio = pcrRatio !== undefined ? Number(pcrRatio) : selectedPreset.pcr;

    const impact = calculateEcoImpact(detectedMaterial, finalWeight, finalPcrRatio);

    res.json({
      success: true,
      detection: {
        modelArchitecture: 'MobileNetV3-Polymer-Classification-v2.1',
        isSimulationService: true,
        notice: 'Real-time MobileNetV3 AI detection interface (Ready for custom PyTorch/TF model inference weight integration)',
        detectedMaterial: impact.material,
        resinId: impact.resinId,
        materialName: impact.materialName,
        confidence: selectedPreset.confidence || 0.965,
        packagingDescription: selectedPreset.label,
        estimatedWeightGrams: finalWeight,
        detectedPcrPercentage: Math.round(finalPcrRatio * 100)
      },
      impact: {
        ecoTax: impact.ecoTax,
        carbonFootprint: impact.carbonFootprint,
        ecoScore: impact.ecoScore,
        breakdown: impact.breakdown
      }
    });
  } catch (err) {
    console.error('Packaging scan error:', err);
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to process packaging scan'
    });
  }
}

module.exports = {
  scanBarcode,
  scanPackaging
};
