import { calculateEcoImpact, calculateCartTotals, MATERIALS } from '../utils/ecoCalculator';

const API_BASE = '/api';

// Initial local fallback products dataset
const localProducts = [
  {
    "id": "P001",
    "name": "Bisleri Packaged Drinking Water",
    "brand": "Bisleri",
    "category": "Beverages",
    "size": "1 L",
    "price": 20,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 25,
    "pcrRatio": 0,
    "barcode": "890103000101",
    "image": "https://images.unsplash.com/photo-1548839140-29a749e1cf4e?w=600&auto=format&fit=crop&q=80",
    "description": "1L bottled pure packaged drinking water in lightweight recyclable PET bottle with essential minerals.",
    "featured": true
  },
  {
    "id": "P002",
    "name": "Coca-Cola Original Taste",
    "brand": "Coca-Cola",
    "category": "Beverages",
    "size": "500 ml",
    "price": 35,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 30,
    "pcrRatio": 0,
    "barcode": "890103000102",
    "image": "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80",
    "description": "500ml refreshing sparkling soft drink in classic contoured PET plastic bottle.",
    "featured": true
  },
  {
    "id": "P003",
    "name": "Pepsi",
    "brand": "Pepsi",
    "category": "Beverages",
    "size": "2 L",
    "price": 90,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 50,
    "pcrRatio": 0,
    "barcode": "890103000103",
    "image": "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&auto=format&fit=crop&q=80",
    "description": "2L carbonated cola beverage in standard PET 50g family bottle.",
    "featured": true
  },
  {
    "id": "P004",
    "name": "Amul Taaza Toned Milk",
    "brand": "Amul",
    "category": "Dairy",
    "size": "1 L",
    "price": 27,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 8,
    "pcrRatio": 0,
    "barcode": "890103000104",
    "image": "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop&q=80",
    "description": "1L pasteurized homogenized toned milk in multi-layer food-grade LDPE pouch.",
    "featured": true
  },
  {
    "id": "P005",
    "name": "Lakmé Sun Expert Sunscreen",
    "brand": "Lakmé",
    "category": "Personal Care",
    "size": "50 g",
    "price": 199,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 15,
    "pcrRatio": 0,
    "barcode": "890103000105",
    "image": "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&auto=format&fit=crop&q=80",
    "description": "50g SPF 50 PA+++ daily sun protection lotion in opaque HDPE squeeze tube.",
    "featured": false
  },
  {
    "id": "P006",
    "name": "Head & Shoulders Shampoo",
    "brand": "Head & Shoulders",
    "category": "Personal Care",
    "size": "180 ml",
    "price": 199,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 25,
    "pcrRatio": 0.30,
    "barcode": "890103000106",
    "image": "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&auto=format&fit=crop&q=80",
    "description": "180ml anti-dandruff daily shampoo packaged in 30% PCR recycled HDPE bottle.",
    "featured": true
  },
  {
    "id": "P007",
    "name": "Fortune Sunlite Refined Sunflower Oil",
    "brand": "Fortune",
    "category": "Grocery",
    "size": "1 L",
    "price": 145,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 35,
    "pcrRatio": 0,
    "barcode": "890103000107",
    "image": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80",
    "description": "1L healthy refined cooking sunflower oil in clear grip-friendly PET bottle.",
    "featured": true
  },
  {
    "id": "P008",
    "name": "Surf Excel Matic Liquid Detergent",
    "brand": "Surf Excel",
    "category": "Cleaning",
    "size": "1 L",
    "price": 350,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 120,
    "pcrRatio": 1.0,
    "barcode": "890103000108",
    "image": "https://images.unsplash.com/photo-1585670270608-b404fb0dd164?w=600&auto=format&fit=crop&q=80",
    "description": "1L top load liquid laundry detergent in 100% PCR recycled HDPE container with dosing cap.",
    "featured": true
  },
  {
    "id": "P009",
    "name": "Parle-G Biscuits",
    "brand": "Parle",
    "category": "Snacks",
    "size": "120 g",
    "price": 20,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 10,
    "pcrRatio": 0,
    "barcode": "890103000109",
    "image": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&auto=format&fit=crop&q=80",
    "description": "120g iconic original glucose biscuits wrapped in moisture-resistant PP film.",
    "featured": true
  },
  {
    "id": "P010",
    "name": "Foam Takeout Container",
    "brand": "EcoStore Demo",
    "category": "Household",
    "size": "1 container",
    "price": 25,
    "material": "PS",
    "resinId": "#6",
    "packagingWeightGrams": 25,
    "pcrRatio": 0,
    "barcode": "890103000110",
    "image": "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=600&auto=format&fit=crop&q=80",
    "description": "1 container insulated expanded polystyrene takeout meal box.",
    "featured": false
  },
  {
    "id": "P011",
    "name": "Carry Bag",
    "brand": "Demo",
    "category": "Household",
    "size": "1 bag",
    "price": 3,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 5,
    "pcrRatio": 0,
    "barcode": "890103000111",
    "image": "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?w=600&auto=format&fit=crop&q=80",
    "description": "1 lightweight retail shopping carry bag made of low-density polyethylene.",
    "featured": false
  },
  {
    "id": "P012",
    "name": "Colin Glass Cleaner",
    "brand": "Colin",
    "category": "Cleaning",
    "size": "500 ml",
    "price": 85,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 40,
    "pcrRatio": 0.50,
    "barcode": "890103000112",
    "image": "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&auto=format&fit=crop&q=80",
    "description": "500ml ultra shine surface and glass cleaner in 50% PCR recycled spray trigger bottle.",
    "featured": true
  },
  {
    "id": "P013",
    "name": "Berry Plastic Punnet",
    "brand": "EcoStore Demo",
    "category": "Fruits",
    "size": "250 g",
    "price": 30,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 15,
    "pcrRatio": 0,
    "barcode": "890103000113",
    "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80",
    "description": "250g clear thermoformed vented fruit clamshell punnet in recyclable PET.",
    "featured": false
  },
  {
    "id": "P014",
    "name": "Tata Salt Vacuum Evaporated Iodised Salt",
    "brand": "Tata Salt",
    "category": "Grocery",
    "size": "1 kg",
    "price": 28,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 7,
    "pcrRatio": 0,
    "barcode": "890103000114",
    "image": "https://images.unsplash.com/photo-1518110165387-74f772947c1c?w=600&auto=format&fit=crop&q=80",
    "description": "1 kg pure vacuum-evaporated iodized cooking salt in recyclable moisture-barrier LDPE pouch.",
    "featured": true
  },
  {
    "id": "P015",
    "name": "Maggi 2-Minute Masala Instant Noodles",
    "brand": "Maggi",
    "category": "Snacks",
    "size": "280 g (Pack of 4)",
    "price": 56,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 12,
    "pcrRatio": 0,
    "barcode": "890103000115",
    "image": "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=600&auto=format&fit=crop&q=80",
    "description": "280g classic masala spice instant noodles 4-pack in protective moisture-proof PP wrapper.",
    "featured": true
  },
  {
    "id": "P016",
    "name": "Dettol Liquid Handwash Refill",
    "brand": "Dettol",
    "category": "Personal Care",
    "size": "675 ml",
    "price": 99,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 32,
    "pcrRatio": 0.40,
    "barcode": "890103000116",
    "image": "https://images.unsplash.com/photo-1607006482172-3ba499a2c3db?w=600&auto=format&fit=crop&q=80",
    "description": "675ml germ protection antibacterial liquid handwash refill in 40% PCR circular recycled HDPE pouch.",
    "featured": true
  },
  {
    "id": "P017",
    "name": "Tropicana 100% Orange Juice",
    "brand": "Tropicana",
    "category": "Beverages",
    "size": "1 L",
    "price": 130,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 28,
    "pcrRatio": 0.25,
    "barcode": "890103000117",
    "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&auto=format&fit=crop&q=80",
    "description": "1L pure squeezed refreshing orange juice rich in Vitamin C in 25% PCR recycled PET bottle.",
    "featured": true
  },
  {
    "id": "P018",
    "name": "Vim Lemon Liquid Dishwash Gel",
    "brand": "Vim",
    "category": "Cleaning",
    "size": "500 ml",
    "price": 105,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 26,
    "pcrRatio": 0.50,
    "barcode": "890103000118",
    "image": "https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=600&auto=format&fit=crop&q=80",
    "description": "500ml concentrated lemon grease-cutting dishwash gel in 50% PCR circular recycled PET bottle.",
    "featured": true
  },
  {
    "id": "P019",
    "name": "Lay's Classic Salted Potato Chips",
    "brand": "Lay's",
    "category": "Snacks",
    "size": "50 g",
    "price": 20,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 6,
    "pcrRatio": 0,
    "barcode": "890103000119",
    "image": "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80",
    "description": "50g crispy salted potato chips sealed in nitrogen-flushed protective PP metallized barrier bag.",
    "featured": true
  },
  {
    "id": "P020",
    "name": "Amul Pasteurized Salted Butter",
    "brand": "Amul",
    "category": "Dairy",
    "size": "100 g",
    "price": 58,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 4,
    "pcrRatio": 0,
    "barcode": "890103000120",
    "image": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600&auto=format&fit=crop&q=80",
    "description": "100g iconic pasteurized salted dairy butter wrapped in greaseproof LDPE foil barrier carton.",
    "featured": true
  },
  {
    "id": "P021",
    "name": "Colgate Total Antibacterial Toothpaste",
    "brand": "Colgate",
    "category": "Personal Care",
    "size": "150 g",
    "price": 125,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 14,
    "pcrRatio": 0.30,
    "barcode": "890103000121",
    "image": "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?w=600&auto=format&fit=crop&q=80",
    "description": "150g 12-hour antibacterial whole mouth protection toothpaste in recyclable 30% PCR HDPE squeeze tube.",
    "featured": true
  },
  {
    "id": "P022",
    "name": "Red Bull Energy Drink",
    "brand": "Red Bull",
    "category": "Beverages",
    "size": "250 ml",
    "price": 125,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 18,
    "pcrRatio": 0,
    "barcode": "890103000122",
    "image": "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=600&auto=format&fit=crop&q=80",
    "description": "250ml revitalizing carbonated energy drink with taurine and B-group vitamins in recyclable PET container.",
    "featured": true
  },
  {
    "id": "P023",
    "name": "Harpic Power Plus 10x Disinfectant Cleaner",
    "brand": "Harpic",
    "category": "Cleaning",
    "size": "1 L",
    "price": 195,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 55,
    "pcrRatio": 0.50,
    "barcode": "890103000123",
    "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
    "description": "1L 10x max power deep cleaning disinfectant liquid in angled dispensing nozzle 50% PCR HDPE bottle.",
    "featured": true
  },
  {
    "id": "P024",
    "name": "Aashirvaad Superior MP Shudh Chakki Atta",
    "brand": "Aashirvaad",
    "category": "Grocery",
    "size": "5 kg",
    "price": 265,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 22,
    "pcrRatio": 0,
    "barcode": "890103000124",
    "image": "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&auto=format&fit=crop&q=80",
    "description": "5 kg 100% pure whole wheat stone-ground chakki atta in heavy-duty food-grade LDPE bag.",
    "featured": true
  },
  {
    "id": "P025",
    "name": "Haldiram's Nagpur Bhujia Sev",
    "brand": "Haldiram's",
    "category": "Snacks",
    "size": "200 g",
    "price": 55,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 9,
    "pcrRatio": 0,
    "barcode": "890103000125",
    "image": "https://images.unsplash.com/photo-1621996346565-e3d5d6288339?w=600&auto=format&fit=crop&q=80",
    "description": "200g crispy spiced gram flour and moth bean namkeen bhujia in nitrogen-sealed moisture barrier PP pack.",
    "featured": true
  },
  {
    "id": "P026",
    "name": "Britannia Processed Cheese Slices",
    "brand": "Britannia",
    "category": "Dairy",
    "size": "200 g (10 Slices)",
    "price": 140,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 6,
    "pcrRatio": 0,
    "barcode": "890103000126",
    "image": "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&auto=format&fit=crop&q=80",
    "description": "200g creamy individually wrapped milk cheese slices in protective LDPE outer pack.",
    "featured": false
  },
  {
    "id": "P027",
    "name": "Epigamia Greek Yogurt Strawberry",
    "brand": "Epigamia",
    "category": "Dairy",
    "size": "85 g",
    "price": 50,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 12,
    "pcrRatio": 0.50,
    "barcode": "890103000127",
    "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&auto=format&fit=crop&q=80",
    "description": "85g high-protein authentic strained Greek yogurt with real strawberry pulp in 50% PCR PP tub.",
    "featured": true
  },
  {
    "id": "P028",
    "name": "Daawat Rozana Super Basmati Rice",
    "brand": "Daawat",
    "category": "Grocery",
    "size": "5 kg",
    "price": 420,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 25,
    "pcrRatio": 0,
    "barcode": "890103000128",
    "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&auto=format&fit=crop&q=80",
    "description": "5kg long grain aromatic Basmati rice for daily meals in food-grade heavy LDPE pouch.",
    "featured": true
  },
  {
    "id": "P029",
    "name": "Fortune Kachi Ghani Mustard Oil",
    "brand": "Fortune",
    "category": "Grocery",
    "size": "1 L",
    "price": 160,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 36,
    "pcrRatio": 0,
    "barcode": "890103000129",
    "image": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80",
    "description": "1L cold-pressed pungent pure mustard oil in ergonomically designed PET bottle.",
    "featured": false
  },
  {
    "id": "P030",
    "name": "Cadbury Dairy Milk Silk Chocolate",
    "brand": "Cadbury",
    "category": "Snacks",
    "size": "150 g",
    "price": 175,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 7,
    "pcrRatio": 0,
    "barcode": "890103000130",
    "image": "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=600&auto=format&fit=crop&q=80",
    "description": "150g ultra creamy milk chocolate bar sealed in premium foil inner wrapper and PP flowpack.",
    "featured": true
  },
  {
    "id": "P031",
    "name": "Oreo Original Chocolate Cream Biscuits",
    "brand": "Oreo",
    "category": "Snacks",
    "size": "120 g",
    "price": 35,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 8,
    "pcrRatio": 0,
    "barcode": "890103000131",
    "image": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&auto=format&fit=crop&q=80",
    "description": "120g crunchy cocoa sandwich cookies with rich vanilla cream center in PP film roll.",
    "featured": false
  },
  {
    "id": "P032",
    "name": "Nivea Soft Refreshing Moisturizer",
    "brand": "Nivea",
    "category": "Personal Care",
    "size": "100 ml",
    "price": 180,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 18,
    "pcrRatio": 0.50,
    "barcode": "890103000132",
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&auto=format&fit=crop&q=80",
    "description": "100ml lightweight non-greasy moisturizing cream with Jojoba oil & Vitamin E in 50% PCR PP jar.",
    "featured": true
  },
  {
    "id": "P033",
    "name": "Garnier Micellar Cleansing Water",
    "brand": "Garnier",
    "category": "Personal Care",
    "size": "125 ml",
    "price": 199,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 20,
    "pcrRatio": 1.0,
    "barcode": "890103000133",
    "image": "https://images.unsplash.com/photo-1556228722-d119320e75d5?w=600&auto=format&fit=crop&q=80",
    "description": "125ml gentle all-in-1 facial makeup remover cleanser in 100% PCR recycled clear PET bottle.",
    "featured": true
  },
  {
    "id": "P034",
    "name": "Lizol 3-in-1 Disinfectant Surface Cleaner",
    "brand": "Lizol",
    "category": "Cleaning",
    "size": "1 L",
    "price": 215,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 50,
    "pcrRatio": 0.60,
    "barcode": "890103000134",
    "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
    "description": "1L Citrus floor cleaner killing 99.9% germs in 60% PCR recycled HDPE jug.",
    "featured": true
  },
  {
    "id": "P035",
    "name": "Garbage Bag Roll 30 Count",
    "brand": "EcoStore Home",
    "category": "Household",
    "size": "30 Bags (Medium)",
    "price": 110,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 18,
    "pcrRatio": 0.80,
    "barcode": "890103000135",
    "image": "https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?w=600&auto=format&fit=crop&q=80",
    "description": "30 count leakproof heavy-duty black waste disposal bags made of 80% recycled LDPE.",
    "featured": false
  },
  {
    "id": "P036",
    "name": "Paper Boat Tender Coconut Water",
    "brand": "Paper Boat",
    "category": "Beverages",
    "size": "200 ml",
    "price": 50,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 10,
    "pcrRatio": 0,
    "barcode": "890103000136",
    "image": "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=600&auto=format&fit=crop&q=80",
    "description": "200ml naturally sweet electrolytes rich coconut water in sleek multi-layer LDPE pouch.",
    "featured": true
  },
  {
    "id": "P037",
    "name": "Nescafe Cold Coffee Iced Latte",
    "brand": "Nescafe",
    "category": "Beverages",
    "size": "250 ml",
    "price": 75,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 22,
    "pcrRatio": 0.50,
    "barcode": "890103000137",
    "image": "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80",
    "description": "250ml ready-to-drink rich creamy cold coffee in 50% PCR recycled PET bottle.",
    "featured": true
  },
  {
    "id": "P038",
    "name": "Kellogg's Corn Flakes Original",
    "brand": "Kellogg's",
    "category": "Dairy",
    "size": "475 g",
    "price": 190,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 15,
    "pcrRatio": 0,
    "barcode": "890103000138",
    "image": "https://images.unsplash.com/photo-1521483451569-e33803c0330c?w=600&auto=format&fit=crop&q=80",
    "description": "475g crispy golden toasted corn breakfast cereal in sealed protective LDPE inner pouch.",
    "featured": false
  },
  {
    "id": "P039",
    "name": "Quaker Rolled Oats Whole Grain",
    "brand": "Quaker",
    "category": "Dairy",
    "size": "1 kg",
    "price": 199,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 18,
    "pcrRatio": 0.40,
    "barcode": "890103000139",
    "image": "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop&q=80",
    "description": "1kg 100% natural soluble fiber rich whole grain oats in 40% PCR PP resealable bag.",
    "featured": true
  },
  {
    "id": "P040",
    "name": "Pringles Sour Cream & Onion",
    "brand": "Pringles",
    "category": "Snacks",
    "size": "107 g",
    "price": 115,
    "material": "PS",
    "resinId": "#6",
    "packagingWeightGrams": 22,
    "pcrRatio": 0,
    "barcode": "890103000140",
    "image": "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&auto=format&fit=crop&q=80",
    "description": "107g savory stackable potato crisps in sealed cylindrical composite canister with PS lid.",
    "featured": false
  },
  {
    "id": "P041",
    "name": "Dove Cream Beauty Bathing Soap Bar",
    "brand": "Dove",
    "category": "Personal Care",
    "size": "3 x 125 g",
    "price": 220,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 10,
    "pcrRatio": 0,
    "barcode": "890103000141",
    "image": "https://images.unsplash.com/photo-1607006482172-3ba499a2c3db?w=600&auto=format&fit=crop&q=80",
    "description": "3-pack 125g 1/4 moisturizing cream skin nourishing beauty bars wrapped in protective film.",
    "featured": false
  },
  {
    "id": "P042",
    "name": "Duracell Ultra AA Alkaline Batteries 4-Pack",
    "brand": "Duracell",
    "category": "Electronics",
    "size": "4 Batteries",
    "price": 180,
    "material": "PVC",
    "resinId": "#3",
    "packagingWeightGrams": 18,
    "pcrRatio": 0,
    "barcode": "890103000142",
    "image": "https://images.unsplash.com/photo-1619725002198-6a689b72f41d?w=600&auto=format&fit=crop&q=80",
    "description": "4-pack long-lasting 1.5V AA alkaline power batteries packaged in rigid PVC blister card.",
    "featured": true
  },
  {
    "id": "P043",
    "name": "boAt BassHeads 100 Wired Earphones",
    "brand": "boAt",
    "category": "Electronics",
    "size": "1 Unit",
    "price": 399,
    "material": "PVC",
    "resinId": "#3",
    "packagingWeightGrams": 28,
    "pcrRatio": 0,
    "barcode": "890103000143",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    "description": "Super extra bass wired in-ear earphones with HD mic packaged in PVC clamshell display box.",
    "featured": true
  },
  {
    "id": "P044",
    "name": "EcoChoice Bamboo Toothbrush 4-Pack",
    "brand": "EcoChoice",
    "category": "Sustainable Products",
    "size": "4 Toothbrushes",
    "price": 199,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 3,
    "pcrRatio": 1.0,
    "barcode": "890103000144",
    "image": "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=600&auto=format&fit=crop&q=80",
    "description": "4-pack 100% biodegradable natural bamboo charcoal bristles toothbrush in minimal 100% PCR pouch.",
    "featured": true
  },
  {
    "id": "P045",
    "name": "GreenCycle Compostable Bio-Trash Bags",
    "brand": "GreenCycle",
    "category": "Sustainable Products",
    "size": "15 Bags",
    "price": 160,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 12,
    "pcrRatio": 1.0,
    "barcode": "890103000145",
    "image": "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&auto=format&fit=crop&q=80",
    "description": "15 count 100% plant-starch certified compostable zero-plastic organic waste disposal bags.",
    "featured": true
  },
  {
    "id": "P046",
    "name": "OceanClean Recycled HDPE Storage Bin",
    "brand": "OceanClean",
    "category": "Sustainable Products",
    "size": "1 Bin (15L)",
    "price": 349,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 350,
    "pcrRatio": 1.0,
    "barcode": "890103000146",
    "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80",
    "description": "15L durable household organizer container molded from 100% ocean-bound recycled HDPE plastic.",
    "featured": true
  },
  {
    "id": "P047",
    "name": "Lipton Green Ice Tea Lemon",
    "brand": "Lipton",
    "category": "Beverages",
    "size": "350 ml",
    "price": 45,
    "material": "PET",
    "resinId": "#1",
    "packagingWeightGrams": 20,
    "pcrRatio": 0.30,
    "barcode": "890103000147",
    "image": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=80",
    "description": "350ml low-sugar antioxidant rich iced green tea with juicy lemon extract in 30% PCR PET bottle.",
    "featured": false
  },
  {
    "id": "P048",
    "name": "Mother Dairy Fresh Paneer",
    "brand": "Mother Dairy",
    "category": "Dairy",
    "size": "200 g",
    "price": 92,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 7,
    "pcrRatio": 0,
    "barcode": "890103000148",
    "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&auto=format&fit=crop&q=80",
    "description": "200g rich soft cottage cheese paneer vacuum packed in food-grade LDPE pouch.",
    "featured": true
  },
  {
    "id": "P049",
    "name": "Tata Sampann Unpolished Toor Dal",
    "brand": "Tata Sampann",
    "category": "Grocery",
    "size": "1 kg",
    "price": 175,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 8,
    "pcrRatio": 0,
    "barcode": "890103000149",
    "image": "https://images.unsplash.com/photo-1585996824241-105574347710?w=600&auto=format&fit=crop&q=80",
    "description": "1kg unpolished protein rich pigeon pea lentils in transparent LDPE bag.",
    "featured": false
  },
  {
    "id": "P050",
    "name": "Portronics Type-C Fast Charging Cable",
    "brand": "Portronics",
    "category": "Electronics",
    "size": "1 Meter",
    "price": 199,
    "material": "PVC",
    "resinId": "#3",
    "packagingWeightGrams": 22,
    "pcrRatio": 0,
    "barcode": "890103000150",
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
    "description": "1 meter 3A fast charging nylon braided Type-C cable packaged in protective PVC blister packaging.",
    "featured": false
  },
  {
    "id": "P051",
    "name": "Nandini Pasteurized Toned Milk",
    "brand": "Nandini",
    "category": "Dairy",
    "size": "500 ml",
    "price": 22,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 5,
    "pcrRatio": 0,
    "barcode": "890103000151",
    "image": "/images/products/nandini-toned-milk-500ml.jpg",
    "description": "500ml fresh pasteurized homogenized toned milk in recyclable food-grade LDPE pouch.",
    "featured": true
  },
  {
    "id": "P052",
    "name": "Nandini Pure Cow Ghee",
    "brand": "Nandini",
    "category": "Dairy",
    "size": "500 ml",
    "price": 310,
    "material": "HDPE",
    "resinId": "#2",
    "packagingWeightGrams": 30,
    "pcrRatio": 0.30,
    "barcode": "890103000152",
    "image": "/images/products/nandini-pure-ghee-500ml.jpg",
    "description": "500ml golden aromatic pure cow ghee made from fresh cream in recyclable 30% PCR HDPE jar.",
    "featured": true
  },
  {
    "id": "P053",
    "name": "Nandini Fresh Curd (Mosaru)",
    "brand": "Nandini",
    "category": "Dairy",
    "size": "400 g",
    "price": 25,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 6,
    "pcrRatio": 0,
    "barcode": "890103000153",
    "image": "/images/products/nandini-fresh-curd-400g.jpg",
    "description": "400g thick creamy pasteurized curd in food-grade sealed LDPE pouch.",
    "featured": true
  },
  {
    "id": "P054",
    "name": "Nandini GoodLife UHT Milk",
    "brand": "Nandini",
    "category": "Dairy",
    "size": "1 L",
    "price": 56,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 12,
    "pcrRatio": 0.20,
    "barcode": "890103000154",
    "image": "/images/products/nandini-goodlife-uht-1l.jpg",
    "description": "1L long-life ultra-high temperature treated fresh milk in multi-layer aseptic pack.",
    "featured": true
  },
  {
    "id": "P055",
    "name": "Nandini Fresh Malai Paneer",
    "brand": "Nandini",
    "category": "Dairy",
    "size": "200 g",
    "price": 85,
    "material": "LDPE",
    "resinId": "#4",
    "packagingWeightGrams": 7,
    "pcrRatio": 0,
    "barcode": "890103000155",
    "image": "/images/products/nandini-malai-paneer-200g.jpg",
    "description": "200g soft rich cottage cheese paneer in vacuum-sealed food-grade LDPE film.",
    "featured": false
  },
  {
    "id": "P056",
    "name": "Snickers Peanut Chocolate Bar",
    "brand": "Snickers",
    "category": "Snacks",
    "size": "50 g",
    "price": 50,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 5,
    "pcrRatio": 0,
    "barcode": "890103000156",
    "image": "/images/products/snickers-bar-50g.jpg",
    "description": "50g milk chocolate bar packed with roasted peanuts, nougat, and caramel wrapped in PP flowpack.",
    "featured": true
  },
  {
    "id": "P057",
    "name": "Cadbury Temptations Roast Almond Chocolate",
    "brand": "Cadbury",
    "category": "Snacks",
    "size": "72 g",
    "price": 125,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 8,
    "pcrRatio": 0,
    "barcode": "890103000157",
    "image": "/images/products/temptation-chocolate-72g.jpg",
    "description": "72g premium rich dark chocolate bar with whole roasted crunchy almonds in protective PP foil wrapper.",
    "featured": true
  },
  {
    "id": "P058",
    "name": "Cadbury Dairy Milk Silk Chocolate Bar",
    "brand": "Cadbury",
    "category": "Snacks",
    "size": "150 g",
    "price": 175,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 9,
    "pcrRatio": 0,
    "barcode": "890103000158",
    "image": "/images/products/dairymilk-silk-150g.jpg",
    "description": "150g ultra creamy, smooth melting milk chocolate bar wrapped in protective PP foil flowpack.",
    "featured": true
  },
  {
    "id": "P059",
    "name": "Sunfeast Dark Fantasy Choco Fills",
    "brand": "Sunfeast",
    "category": "Snacks",
    "size": "75 g",
    "price": 40,
    "material": "PP",
    "resinId": "#5",
    "packagingWeightGrams": 10,
    "pcrRatio": 0,
    "barcode": "8901725015886",
    "image": "/images/products/dark-fantasy-75g.jpg",
    "description": "75g luxurious deep chocolate cream-filled crunchy cookie biscuits in protective moisture-barrier PP wrapper.",
    "featured": true
  }
];

function enrich(p) {
  const impact = calculateEcoImpact(p.material, p.packagingWeightGrams, p.pcrRatio);
  return {
    ...p,
    resinId: impact.resinId,
    materialName: impact.materialName,
    ecoTax: impact.ecoTax,
    carbonFootprint: impact.carbonFootprint,
    ecoScore: impact.ecoScore,
    breakdown: impact.breakdown
  };
}

export const api = {
  // Products
  async getProducts(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE}/products?${query}`);
      if (!res.ok) throw new Error('Network response not ok');
      return await res.json();
    } catch (err) {
      console.warn('Backend offline or unreachable, using local product catalog:', err.message);
      let list = localProducts.map(enrich);

      if (params.search) {
        const q = params.search.toLowerCase().trim();
        list = list.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q)
        );
      }
      if (params.category && params.category !== 'All' && params.category !== 'all') {
        list = list.filter(p => p.category.toLowerCase() === params.category.toLowerCase());
      }
      if (params.material && params.material !== 'All' && params.material !== 'all') {
        list = list.filter(p => p.material.toUpperCase() === params.material.toUpperCase());
      }
      if (params.featured === 'true') {
        list = list.filter(p => p.featured);
      }
      if (params.minPrice) {
        list = list.filter(p => p.price >= Number(params.minPrice));
      }
      if (params.maxPrice) {
        list = list.filter(p => p.price <= Number(params.maxPrice));
      }
      if (params.impact && params.impact !== 'All') {
        const imp = params.impact.toLowerCase();
        if (imp === 'low') list = list.filter(p => p.ecoScore.grade === 'A' || p.ecoScore.grade === 'B');
        else if (imp === 'medium') list = list.filter(p => p.ecoScore.grade === 'C');
        else if (imp === 'high') list = list.filter(p => p.ecoScore.grade === 'D' || p.ecoScore.grade === 'E');
      }
      if (params.sort) {
        if (params.sort === 'price_asc') list.sort((a, b) => a.price - b.price);
        if (params.sort === 'price_desc') list.sort((a, b) => b.price - a.price);
        if (params.sort === 'carbon_asc') list.sort((a, b) => a.carbonFootprint - b.carbonFootprint);
        if (params.sort === 'carbon_desc') list.sort((a, b) => b.carbonFootprint - a.carbonFootprint);
        if (params.sort === 'score_desc' || params.sort === 'best_score') list.sort((a, b) => b.ecoScore.score - a.ecoScore.score);
      }

      return { success: true, count: list.length, products: list };
    }
  },

  async getProductById(id) {
    try {
      const res = await fetch(`${API_BASE}/products/${id}`);
      if (!res.ok) throw new Error('Product not found');
      return await res.json();
    } catch (err) {
      const raw = localProducts.find(p => p.id === id || p.barcode === id);
      if (!raw) return { success: false, message: 'Product not found' };
      const product = enrich(raw);
      const all = localProducts.map(enrich);
      const betterChoices = all
        .filter(p => p.id !== product.id && p.carbonFootprint < product.carbonFootprint)
        .sort((a, b) => (b.category === product.category ? 1 : 0) - (a.category === product.category ? 1 : 0) || a.carbonFootprint - b.carbonFootprint)
        .slice(0, 3);
      return { success: true, product, betterChoices };
    }
  },

  // Environmental Calculations
  async calculateEcoImpact(data) {
    try {
      const res = await fetch(`${API_BASE}/calculate/eco-impact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Calculation API error');
      return await res.json();
    } catch (err) {
      return { success: true, ...calculateEcoImpact(data.material, data.weightGrams, data.pcrRatio) };
    }
  },

  async calculateCart(items) {
    try {
      const res = await fetch(`${API_BASE}/cart/calculate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items })
      });
      if (!res.ok) throw new Error('Cart calculate API error');
      return await res.json();
    } catch (err) {
      return { success: true, ...calculateCartTotals(items) };
    }
  },

  // Orders & Receipts
  async createOrder(orderData) {
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      if (!res.ok) throw new Error('Order creation error');
      return await res.json();
    } catch (err) {
      const cartTotals = calculateCartTotals(orderData.items);
      const order = {
        orderId: 'ECO-' + Math.floor(10000 + Math.random() * 90000),
        ...orderData,
        createdAt: new Date().toISOString(),
        ...cartTotals
      };
      // Save locally
      const savedOrders = JSON.parse(localStorage.getItem('ecoscan_orders') || '[]');
      savedOrders.unshift(order);
      localStorage.setItem('ecoscan_orders', JSON.stringify(savedOrders));
      return { success: true, order, message: 'Order placed successfully!' };
    }
  },

  async getOrderById(id) {
    try {
      const res = await fetch(`${API_BASE}/orders/${id}`);
      if (!res.ok) throw new Error('Order fetch error');
      return await res.json();
    } catch (err) {
      const savedOrders = JSON.parse(localStorage.getItem('ecoscan_orders') || '[]');
      const order = savedOrders.find(o => o.orderId === id);
      if (order) return { success: true, order };
      return { success: false, message: 'Order not found' };
    }
  },

  async getEcoStats() {
    try {
      const res = await fetch(`${API_BASE}/orders/stats`);
      if (!res.ok) throw new Error('Stats fetch error');
      return await res.json();
    } catch (err) {
      const savedOrders = JSON.parse(localStorage.getItem('ecoscan_orders') || '[]');
      let totalProducts = 0;
      let totalCarbon = 0;
      let totalEcoTax = 0;
      const carbonByMaterial = { PET: 0, HDPE: 0, PVC: 0, LDPE: 0, PP: 0, PS: 0 };
      const ecoTaxByMaterial = { PET: 0, HDPE: 0, PVC: 0, LDPE: 0, PP: 0, PS: 0 };
      const carbonByCategory = {};

      savedOrders.forEach(o => {
        totalCarbon += o.carbonFootprint || 0;
        totalEcoTax += o.ecoTax || 0;
        (o.items || []).forEach(item => {
          const qty = item.quantity || 1;
          totalProducts += qty;
          const mat = (item.material || 'PET').toUpperCase();
          if (carbonByMaterial[mat] !== undefined) {
            carbonByMaterial[mat] += (item.lineCarbonTotal || 0);
            ecoTaxByMaterial[mat] += (item.lineEcoTaxTotal || 0);
          }
          const cat = item.category || 'General';
          carbonByCategory[cat] = (carbonByCategory[cat] || 0) + (item.lineCarbonTotal || 0);
        });
      });

      return {
        success: true,
        stats: {
          totalOrders: savedOrders.length,
          totalProductsPurchased: totalProducts,
          totalCarbonFootprint: Number(totalCarbon.toFixed(2)),
          totalEcoTax: Number(totalEcoTax.toFixed(2)),
          averageEcoScore: 82,
          carbonByMaterial,
          ecoTaxByMaterial,
          carbonByCategory,
          recentOrders: savedOrders.slice(0, 5)
        }
      };
    }
  },

  // Scanners
  async scanBarcode(barcode) {
    try {
      const res = await fetch(`${API_BASE}/scan/barcode`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ barcode })
      });
      if (!res.ok) throw new Error('Barcode scan failed');
      return await res.json();
    } catch (err) {
      const raw = localProducts.find(p => p.barcode === String(barcode).trim() || p.id === String(barcode).trim());
      if (raw) {
        return { success: true, message: 'Product identified', product: enrich(raw) };
      }
      return {
        success: false,
        message: `No product found for barcode: ${barcode}`,
        demoBarcodes: localProducts.slice(0, 4).map(p => ({ name: p.name, barcode: p.barcode, material: p.material }))
      };
    }
  },

  async scanPackaging(data) {
    try {
      const res = await fetch(`${API_BASE}/scan/packaging`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Packaging scan failed');
      return await res.json();
    } catch (err) {
      const samplePresets = {
        bottle: { material: 'PET', resinId: '#1', weight: 50, pcr: 0.2, confidence: 0.984, label: 'Clear Beverage Container (Polyethylene Terephthalate)' },
        detergent: { material: 'HDPE', resinId: '#2', weight: 110, pcr: 0.8, confidence: 0.967, label: 'Opaque Detergent Jug (High-Density Polyethylene)' },
        blister: { material: 'PVC', resinId: '#3', weight: 35, pcr: 0.0, confidence: 0.942, label: 'Rigid Blister Card Packaging (Polyvinyl Chloride)' },
        pouch: { material: 'LDPE', resinId: '#4', weight: 20, pcr: 0.4, confidence: 0.958, label: 'Flexible Squeeze Film Pouch (Low-Density Polyethylene)' },
        tub: { material: 'PP', resinId: '#5', weight: 22, pcr: 0.5, confidence: 0.971, label: 'Rigid Snap-Lid Tub (Polypropylene)' },
        takeout: { material: 'PS', resinId: '#6', weight: 25, pcr: 0.0, confidence: 0.989, label: 'Expanded Foam Container (Polystyrene / Styrofoam)' }
      };
      const preset = samplePresets[data.sampleType] || samplePresets.bottle;
      const mat = data.materialOverride || preset.material;
      const weight = Number(data.weightGrams) || preset.weight;
      const pcr = data.pcrRatio !== undefined ? Number(data.pcrRatio) : preset.pcr;
      const impact = calculateEcoImpact(mat, weight, pcr);

      return {
        success: true,
        detection: {
          modelArchitecture: 'MobileNetV3-Polymer-Classification-v2.1',
          isSimulationService: true,
          notice: 'Real-time MobileNetV3 AI detection interface (Ready for custom model weights)',
          detectedMaterial: impact.material,
          resinId: impact.resinId,
          materialName: impact.materialName,
          confidence: preset.confidence,
          packagingDescription: preset.label,
          estimatedWeightGrams: weight,
          detectedPcrPercentage: Math.round(pcr * 100)
        },
        impact: {
          ecoTax: impact.ecoTax,
          carbonFootprint: impact.carbonFootprint,
          ecoScore: impact.ecoScore,
          breakdown: impact.breakdown
        }
      };
    }
  }
};
