const { memoryDb } = require('../config/db');
const { calculateEcoImpact } = require('../utils/ecoEngine');

/**
 * Enriches product with dynamic environmental calculations
 */
function enrichProduct(product) {
  try {
    const impact = calculateEcoImpact(
      product.material,
      product.packagingWeightGrams,
      product.pcrRatio
    );
    return {
      ...product,
      resinId: impact.resinId,
      materialName: impact.materialName,
      ecoTax: impact.ecoTax,
      carbonFootprint: impact.carbonFootprint,
      ecoScore: impact.ecoScore,
      breakdown: impact.breakdown
    };
  } catch (err) {
    return {
      ...product,
      ecoTax: 0,
      carbonFootprint: 0,
      ecoScore: { score: 50, grade: 'C', label: 'Moderate', color: '#f59e0b' }
    };
  }
}

/**
 * GET /api/products
 * Query Params: search, category, material, minPrice, maxPrice, impact, sort, limit
 */
function getProducts(req, res) {
  try {
    const {
      search,
      category,
      material,
      minPrice,
      maxPrice,
      impact,
      sort,
      featured
    } = req.query;

    let allProducts = memoryDb.getProducts().map(enrichProduct);

    // Search query filter (name, brand, category, material)
    if (search && search.trim() !== '') {
      const q = search.trim().toLowerCase();
      allProducts = allProducts.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (category && category !== 'All' && category !== 'all') {
      const cat = category.toLowerCase();
      allProducts = allProducts.filter(p => p.category.toLowerCase() === cat);
    }

    // Material filter
    if (material && material !== 'All' && material !== 'all') {
      const mat = material.toUpperCase();
      allProducts = allProducts.filter(p => p.material.toUpperCase() === mat);
    }

    // Featured filter
    if (featured === 'true') {
      allProducts = allProducts.filter(p => p.featured);
    }

    // Price range filters
    if (minPrice !== undefined && !isNaN(Number(minPrice))) {
      allProducts = allProducts.filter(p => p.price >= Number(minPrice));
    }
    if (maxPrice !== undefined && !isNaN(Number(maxPrice))) {
      allProducts = allProducts.filter(p => p.price <= Number(maxPrice));
    }

    // Impact level filter (Low: A/B, Medium: C, High: D/E)
    if (impact && impact !== 'All' && impact !== 'all') {
      const imp = impact.toLowerCase();
      if (imp === 'low') {
        allProducts = allProducts.filter(p => p.ecoScore.grade === 'A' || p.ecoScore.grade === 'B');
      } else if (imp === 'medium') {
        allProducts = allProducts.filter(p => p.ecoScore.grade === 'C');
      } else if (imp === 'high') {
        allProducts = allProducts.filter(p => p.ecoScore.grade === 'D' || p.ecoScore.grade === 'E');
      }
    }

    // Sorting
    if (sort) {
      switch (sort) {
        case 'price_asc':
        case 'price-asc':
          allProducts.sort((a, b) => a.price - b.price);
          break;
        case 'price_desc':
        case 'price-desc':
          allProducts.sort((a, b) => b.price - a.price);
          break;
        case 'carbon_asc':
        case 'carbon-asc':
          allProducts.sort((a, b) => a.carbonFootprint - b.carbonFootprint);
          break;
        case 'carbon_desc':
        case 'carbon-desc':
          allProducts.sort((a, b) => b.carbonFootprint - a.carbonFootprint);
          break;
        case 'score_desc':
        case 'score-desc':
        case 'best_score':
          allProducts.sort((a, b) => b.ecoScore.score - a.ecoScore.score);
          break;
        case 'eco_tax_asc':
          allProducts.sort((a, b) => a.ecoTax - b.ecoTax);
          break;
        default:
          break;
      }
    }

    res.json({
      success: true,
      count: allProducts.length,
      products: allProducts
    });
  } catch (err) {
    console.error('Error fetching products:', err);
    res.status(500).json({ success: false, message: 'Failed to retrieve products' });
  }
}

/**
 * GET /api/products/:id
 */
function getProductById(req, res) {
  try {
    const { id } = req.params;
    const rawProduct = memoryDb.getProductById(id);

    if (!rawProduct) {
      return res.status(404).json({ success: false, message: `Product with ID '${id}' not found` });
    }

    const product = enrichProduct(rawProduct);

    // Find "Better Eco Choice" recommendations (lower carbon footprint)
    const allProducts = memoryDb.getProducts().map(enrichProduct);
    const betterChoices = allProducts
      .filter(p => p.id !== product.id && p.carbonFootprint < product.carbonFootprint)
      .sort((a, b) => {
        // Prioritize same category first, then lowest carbon footprint
        const sameCatA = a.category === product.category ? 1 : 0;
        const sameCatB = b.category === product.category ? 1 : 0;
        if (sameCatA !== sameCatB) return sameCatB - sameCatA;
        return a.carbonFootprint - b.carbonFootprint;
      })
      .slice(0, 3);

    res.json({
      success: true,
      product,
      betterChoices
    });
  } catch (err) {
    console.error('Error fetching product details:', err);
    res.status(500).json({ success: false, message: 'Failed to retrieve product details' });
  }
}

module.exports = {
  getProducts,
  getProductById,
  enrichProduct
};
