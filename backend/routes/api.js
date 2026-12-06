const express = require('express');
const router = express.Router();

const { getProducts, getProductById } = require('../controllers/productController');
const { getMaterials, calculateImpactEndpoint, calculateCartEndpoint } = require('../controllers/ecoController');
const { createOrder, getOrderById, getUserEcoStats } = require('../controllers/orderController');
const { scanBarcode, scanPackaging } = require('../controllers/scanController');

// Product Routes
router.get('/products', getProducts);
router.get('/products/:id', getProductById);

// Environmental Calculation & Registry Routes
router.get('/materials', getMaterials);
router.post('/calculate/eco-impact', calculateImpactEndpoint);
router.post('/cart/calculate', calculateCartEndpoint);

// Order & Receipt Routes
router.post('/orders', createOrder);
router.get('/orders/stats', getUserEcoStats);
router.get('/orders/:id', getOrderById);

// Scanner Routes
router.post('/scan/barcode', scanBarcode);
router.post('/scan/packaging', scanPackaging);

module.exports = router;
