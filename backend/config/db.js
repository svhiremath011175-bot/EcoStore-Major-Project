const initialProducts = require('../data/products.json');
const initialMaterials = require('../data/materials.json');

// In-Memory resilient database store
class MemoryDB {
  constructor() {
    this.products = [...initialProducts];
    this.materials = { ...initialMaterials };
    this.orders = [
      {
        orderId: "ECO-90821",
        customerName: "Eco Shopper",
        customerPhone: "+91 98765 43210",
        customerAddress: "42 Green Grove, Sector 5",
        customerCity: "Bengaluru",
        customerPin: "560001",
        paymentMethod: "UPI (Google Pay)",
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        items: [
          {
            id: "P005",
            name: "Pure Mountain Spring Water 1L",
            brand: "PureSpring Eco",
            category: "Beverages",
            price: 40,
            quantity: 2,
            material: "PET",
            resinId: "#1",
            packagingWeightGrams: 24,
            pcrRatio: 0.8,
            unitPrice: 40,
            unitEcoTax: 0.28,
            unitCarbonFootprint: 51.60,
            lineBaseTotal: 80,
            lineEcoTaxTotal: 0.56,
            lineCarbonTotal: 103.20
          },
          {
            id: "P020",
            name: "Bamboo Cutlery Travel Kit",
            brand: "ZeroWaste Co",
            category: "Sustainable Products",
            price: 249,
            quantity: 1,
            material: "PP",
            resinId: "#5",
            packagingWeightGrams: 10,
            pcrRatio: 1.0,
            unitPrice: 249,
            unitEcoTax: 0.19,
            unitCarbonFootprint: 19.50,
            lineBaseTotal: 249,
            lineEcoTaxTotal: 0.19,
            lineCarbonTotal: 19.50
          }
        ],
        itemCount: 3,
        subtotal: 329.00,
        ecoTax: 0.75,
        carbonFootprint: 122.70,
        finalTotal: 329.75
      }
    ];
  }

  getProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find(p => p.id === id || p.barcode === id);
  }

  getMaterials() {
    return this.materials;
  }

  createOrder(orderData) {
    this.orders.unshift(orderData);
    return orderData;
  }

  getOrderById(orderId) {
    return this.orders.find(o => o.orderId === orderId);
  }

  getAllOrders() {
    return this.orders;
  }
}

const memoryDb = new MemoryDB();

async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.log('📦 [Database] MONGODB_URI not provided. Running on High-Performance In-Memory DB Layer.');
    return { isConnected: false, type: 'InMemory' };
  }

  try {
    const mongoose = require('mongoose');
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2500 });
    console.log('🍃 [Database] MongoDB Connected successfully.');
    return { isConnected: true, type: 'MongoDB' };
  } catch (err) {
    console.warn('⚠️ [Database] MongoDB connection failed. Falling back to In-Memory DB Layer.');
    return { isConnected: false, type: 'InMemory' };
  }
}

module.exports = {
  connectDB,
  memoryDb
};
