const { memoryDb } = require('../config/db');
const { calculateCartTotals } = require('../utils/ecoEngine');

/**
 * POST /api/orders
 * Body: { customerName, customerPhone, customerAddress, customerCity, customerPin, paymentMethod, items }
 */
function createOrder(req, res) {
  try {
    const {
      customerName,
      customerPhone,
      customerAddress,
      customerCity,
      customerPin,
      paymentMethod = 'UPI',
      items = []
    } = req.body;

    if (!customerName || !customerPhone || !customerAddress || !customerCity || !customerPin) {
      return res.status(400).json({
        success: false,
        message: 'All customer and delivery details are required'
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot place an order with an empty cart'
      });
    }

    // Dynamic cart recalculation
    const cartTotals = calculateCartTotals(items);

    const orderId = 'ECO-' + Math.floor(10000 + Math.random() * 90000);

    const newOrder = {
      orderId,
      customerName,
      customerPhone,
      customerAddress,
      customerCity,
      customerPin,
      paymentMethod,
      createdAt: new Date().toISOString(),
      items: cartTotals.items,
      itemCount: cartTotals.itemCount,
      subtotal: cartTotals.subtotal,
      ecoTax: cartTotals.ecoTax,
      carbonFootprint: cartTotals.carbonFootprint,
      finalTotal: cartTotals.finalTotal
    };

    memoryDb.createOrder(newOrder);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order: newOrder
    });
  } catch (err) {
    console.error('Error creating order:', err);
    res.status(500).json({
      success: false,
      message: err.message || 'Failed to place order'
    });
  }
}

/**
 * GET /api/orders/:id
 */
function getOrderById(req, res) {
  try {
    const { id } = req.params;
    const order = memoryDb.getOrderById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Order #${id} not found`
      });
    }

    res.json({
      success: true,
      order
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve order'
    });
  }
}

/**
 * GET /api/orders
 * Aggregates user purchases into Eco Dashboard impact metrics
 */
function getUserEcoStats(req, res) {
  try {
    const orders = memoryDb.getAllOrders();

    let totalProductsPurchased = 0;
    let totalCarbonFootprint = 0;
    let totalEcoTax = 0;
    let totalScoreSum = 0;
    let totalItemsWithScore = 0;

    const carbonByMaterial = {
      PET: 0,
      HDPE: 0,
      PVC: 0,
      LDPE: 0,
      PP: 0,
      PS: 0
    };

    const ecoTaxByMaterial = {
      PET: 0,
      HDPE: 0,
      PVC: 0,
      LDPE: 0,
      PP: 0,
      PS: 0
    };

    const carbonByCategory = {};

    orders.forEach(order => {
      totalCarbonFootprint += order.carbonFootprint || 0;
      totalEcoTax += order.ecoTax || 0;

      order.items.forEach(item => {
        const qty = item.quantity || 1;
        totalProductsPurchased += qty;

        const mat = (item.material || 'OTHER').toUpperCase();
        if (carbonByMaterial[mat] !== undefined) {
          carbonByMaterial[mat] += (item.lineCarbonTotal || item.unitCarbonFootprint * qty || 0);
          ecoTaxByMaterial[mat] += (item.lineEcoTaxTotal || item.unitEcoTax * qty || 0);
        }

        const cat = item.category || 'General';
        carbonByCategory[cat] = (carbonByCategory[cat] || 0) + (item.lineCarbonTotal || item.unitCarbonFootprint * qty || 0);

        if (item.ecoScore && item.ecoScore.score) {
          totalScoreSum += item.ecoScore.score * qty;
          totalItemsWithScore += qty;
        }
      });
    });

    const averageEcoScore = totalItemsWithScore > 0
      ? Math.round(totalScoreSum / totalItemsWithScore)
      : 78;

    // Format numbers
    Object.keys(carbonByMaterial).forEach(k => {
      carbonByMaterial[k] = Number(carbonByMaterial[k].toFixed(2));
      ecoTaxByMaterial[k] = Number(ecoTaxByMaterial[k].toFixed(2));
    });
    Object.keys(carbonByCategory).forEach(k => {
      carbonByCategory[k] = Number(carbonByCategory[k].toFixed(2));
    });

    res.json({
      success: true,
      stats: {
        totalOrders: orders.length,
        totalProductsPurchased,
        totalCarbonFootprint: Number(totalCarbonFootprint.toFixed(2)),
        totalEcoTax: Number(totalEcoTax.toFixed(2)),
        averageEcoScore,
        carbonByMaterial,
        ecoTaxByMaterial,
        carbonByCategory,
        recentOrders: orders.slice(0, 5)
      }
    });
  } catch (err) {
    console.error('Error computing user eco stats:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve eco dashboard stats'
    });
  }
}

module.exports = {
  createOrder,
  getOrderById,
  getUserEcoStats
};
