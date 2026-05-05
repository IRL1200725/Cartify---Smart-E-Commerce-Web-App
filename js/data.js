/* ============================================
   DATA
============================================ */

const PRODUCTS = [

  // ── Electronics ──────────────────────────────────────────────────────────
  {
    id: 1, name: "Apple AirPods Pro (2nd Gen)", brand: "Apple", category: "Electronics",
    price: 10799, oldPrice: 14229, badge: "sale", rating: 4.8, reviews: 12430, stock: 45,
    sku: "MTJV3LL/A",
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80",
    description: "Active Noise Cancellation, Adaptive Transparency, H2 chip. 30-hour battery with case. IPX4 water resistance and MagSafe charging case."
  },
  {
    id: 2, name: "Sony WH-1000XM5 Headphones", brand: "Sony", category: "Electronics",
    price: 15923, oldPrice: 19893, badge: "sale", rating: 4.7, reviews: 8901, stock: 30,
    sku: "WH1000XM5",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
    description: "Industry-leading noise canceling with 8 mics. 30-hour battery, Speak-to-Chat, multi-point connection, ultra-soft ear cushions."
  },
  {
    id: 3, name: 'Apple MacBook Air 15" M3', brand: "Apple", category: "Electronics",
    price: 74043, oldPrice: null, badge: "new", rating: 4.9, reviews: 5670, stock: 22,
    sku: "MRXV3LL/A",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    description: "Apple M3 chip. 18-hour battery. 15.3\" Liquid Retina display. 8GB RAM, 256GB SSD. Fanless design with MagSafe charging."
  },
  {
    id: 4, name: 'iPad Air 11" M2', brand: "Apple", category: "Electronics",
    price: 34143, oldPrice: null, badge: "new", rating: 4.8, reviews: 4230, stock: 17,
    sku: "MUWC3LL/A",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
    description: "Apple M2 chip. 11\" Liquid Retina display. 5G capable with USB-C (USB 3). Compatible with Apple Pencil Pro and Magic Keyboard."
  },
  {
    id: 5, name: "Kindle Paperwhite 16GB", brand: "Amazon", category: "Electronics",
    price: 7923, oldPrice: 9063, badge: "sale", rating: 4.6, reviews: 28000, stock: 55,
    sku: "B09TMF6742",
    image: "https://images.unsplash.com/photo-1592434134753-a70baf7979d5?w=600&q=80",
    description: "6.8-inch glare-free display with adjustable warm light. Weeks of battery life. IPX8 waterproof. 16GB stores thousands of books."
  },
  {
    id: 6, name: "JBL Charge 5 Bluetooth Speaker", brand: "JBL", category: "Electronics",
    price: 8493, oldPrice: 10203, badge: "sale", rating: 4.6, reviews: 7200, stock: 38,
    sku: "JBLCHARGE5",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    description: "IP67 waterproof and dustproof. 20 hours playtime. Built-in powerbank. PartyBoost to link multiple JBL speakers."
  },
  {
    id: 19, name: "Samsung Galaxy S24 Ultra", brand: "Samsung", category: "Electronics",
    price: 74999, oldPrice: 84999, badge: "sale", rating: 4.8, reviews: 6320, stock: 25,
    sku: "SM-S928BZKBPHL",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
    description: "200MP camera, built-in S Pen, 6.8\" QHD+ Dynamic AMOLED display. Snapdragon 8 Gen 3. 5000mAh battery with 45W fast charging."
  },
  {
    id: 20, name: "Apple Watch Series 9", brand: "Apple", category: "Electronics",
    price: 23999, oldPrice: null, badge: "new", rating: 4.7, reviews: 9870, stock: 35,
    sku: "MR9F3LL/A",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80",
    description: "S9 chip for faster performance. Always-On Retina display. Blood oxygen and ECG app. Carbon neutral. Up to 18 hours battery."
  },
  {
    id: 21, name: 'LG 27" 4K UHD Monitor', brand: "LG", category: "Electronics",
    price: 18999, oldPrice: 22999, badge: "sale", rating: 4.6, reviews: 3410, stock: 18,
    sku: "27UL500-W",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&q=80",
    description: "27-inch 4K UHD IPS display. 99% sRGB color accuracy. HDR10. AMD FreeSync. Borderless design ideal for work and entertainment."
  },
  {
    id: 22, name: "Logitech MX Master 3S Mouse", brand: "Logitech", category: "Electronics",
    price: 5999, oldPrice: 6999, badge: "sale", rating: 4.8, reviews: 11200, stock: 60,
    sku: "910-006559",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    description: "8000 DPI sensor, ultra-fast MagSpeed scroll wheel. Works on any surface including glass. Connect up to 3 devices via Bluetooth or USB."
  },
  {
    id: 23, name: "Sony PlayStation 5 Slim", brand: "Sony", category: "Electronics",
    price: 24999, oldPrice: 27999, badge: "hot", rating: 4.9, reviews: 21000, stock: 10,
    sku: "CFI-2000A01",
    image: "https://images.unsplash.com/photo-1607016284318-d1384bf16f74?w=600&q=80",
    description: "Custom AMD CPU & GPU for 4K gaming. Ultra-high speed SSD. Up to 120fps support. DualSense wireless controller included."
  },
  {
    id: 24, name: "GoPro HERO12 Black", brand: "GoPro", category: "Electronics",
    price: 23499, oldPrice: 26499, badge: "sale", rating: 4.7, reviews: 4560, stock: 28,
    sku: "CHDHX-121",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80",
    description: "5.3K60 + 2.7K240 video. HyperSmooth 6.0 stabilization. 27m waterproof without housing. Max Lens Mod 2.0 compatible."
  },

  // ── Shoes ────────────────────────────────────────────────────────────────
  {
    id: 7, name: "Nike Air Force 1 '07", brand: "Nike", category: "Shoes",
    price: 6270, oldPrice: null, badge: null, rating: 4.8, reviews: 98000, stock: 80,
    sku: "CW2288-111",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    description: "The iconic AF1 in white leather since 1982. Perforated toe box for breathability. Nike Air cushioning and padded collar."
  },
  {
    id: 8, name: "Adidas Ultraboost 22", brand: "Adidas", category: "Shoes",
    price: 10260, oldPrice: 12540, badge: "sale", rating: 4.7, reviews: 14200, stock: 42,
    sku: "GX5591",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80",
    description: "Boost midsole returns energy with every step. Primeknit+ upper adapts to your foot. Continental rubber outsole for grip."
  },
  {
    id: 9, name: "Converse Chuck Taylor All Star", brand: "Converse", category: "Shoes",
    price: 3705, oldPrice: null, badge: "hot", rating: 4.6, reviews: 56000, stock: 90,
    sku: "M9166",
    image: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&q=80",
    description: "The iconic canvas sneaker since 1917. OrthoLite cushioning, signature rubber sole. Available in 50+ colorways."
  },
  {
    id: 25, name: "New Balance 990v6", brand: "New Balance", category: "Shoes",
    price: 12499, oldPrice: null, badge: "new", rating: 4.8, reviews: 5670, stock: 30,
    sku: "M990GL6",
    image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80",
    description: "Made in USA. ENCAP midsole technology for premium cushioning. Pigskin and mesh upper. The pinnacle of New Balance craftsmanship."
  },
  {
    id: 26, name: "Vans Old Skool", brand: "Vans", category: "Shoes",
    price: 3999, oldPrice: 4799, badge: "sale", rating: 4.7, reviews: 72000, stock: 65,
    sku: "VN000D3HY28",
    image: "https://images.unsplash.com/photo-1561861422-a549073e547a?w=600&q=80",
    description: "The iconic side stripe skate shoe. Sturdy canvas and suede upper. Padded collar for support. Waffle outsole for superior grip."
  },

  // ── Clothing ─────────────────────────────────────────────────────────────
  {
    id: 10, name: "Levi's 501 Original Fit Jeans", brand: "Levi's", category: "Clothing",
    price: 5586, oldPrice: 7296, badge: "sale", rating: 4.6, reviews: 54300, stock: 55,
    sku: "00501-0101",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    description: "The original straight-fit jean since 1873. Button fly, 5-pocket styling. 100% rigid cotton denim, shrink-to-fit."
  },
  {
    id: 11, name: "The North Face Nuptse Jacket", brand: "The North Face", category: "Clothing",
    price: 15960, oldPrice: null, badge: "hot", rating: 4.9, reviews: 8700, stock: 15,
    sku: "NF0A3C8D",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    description: "700-fill-power down insulation with box-baffle construction. Heatseeker Eco insulation. Packs into its own hand pocket."
  },
  {
    id: 12, name: 'Lululemon Align Leggings 25"', brand: "Lululemon", category: "Clothing",
    price: 5586, oldPrice: null, badge: "hot", rating: 4.7, reviews: 42000, stock: 50,
    sku: "LW5BQAS-025",
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
    description: "Buttery-soft Nulu fabric. Four-way stretch with a naked sensation. High-rise waistband. Available in 26 colors."
  },
  {
    id: 27, name: "Uniqlo Ultra Light Down Jacket", brand: "Uniqlo", category: "Clothing",
    price: 2990, oldPrice: 3990, badge: "sale", rating: 4.7, reviews: 31000, stock: 70,
    sku: "UQ-ULD-2024",
    image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=600&q=80",
    description: "Ultra-light 90% down fill. Packs into its own pocket. Wind and water resistant. Available in 20 colors. Machine washable."
  },
  {
    id: 28, name: "Champion Reverse Weave Hoodie", brand: "Champion", category: "Clothing",
    price: 3499, oldPrice: 4299, badge: "sale", rating: 4.6, reviews: 19800, stock: 45,
    sku: "GF70-Y08161",
    image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80",
    description: "Reverse weave construction resists shrinkage. Ribbed side panels for athletic fit. Embroidered Champion logo. 82% cotton fleece."
  },

  // ── Beauty ───────────────────────────────────────────────────────────────
  {
    id: 13, name: "Charlotte Tilbury Flawless Foundation", brand: "Charlotte Tilbury", category: "Beauty",
    price: 2508, oldPrice: null, badge: "hot", rating: 4.7, reviews: 31200, stock: 60,
    sku: "CTF-001-1N",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
    description: "World's #1 foundation. Micro-blurring particles for soft-focus skin. SPF 15, 24-hour wear, buildable medium coverage."
  },
  {
    id: 14, name: "Tatcha The Water Cream", brand: "Tatcha", category: "Beauty",
    price: 3876, oldPrice: null, badge: "new", rating: 4.8, reviews: 14700, stock: 35,
    sku: "TCH-WATCREAM",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
    description: "Oil-free water-gel moisturizer with anti-aging Japanese botanicals. Releases skin-improving nutrients, removes excess oil."
  },
  {
    id: 15, name: "Dyson Airwrap Multi-Styler", brand: "Dyson", category: "Beauty",
    price: 34143, oldPrice: 36993, badge: "sale", rating: 4.6, reviews: 9800, stock: 20,
    sku: "HS05-COMP",
    image: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600&q=80",
    description: "Coanda effect styles and dries simultaneously. Multiple attachments for curls, waves, and smooth finishes. No extreme heat."
  },
  {
    id: 29, name: "Rare Beauty Soft Pinch Blush", brand: "Rare Beauty", category: "Beauty",
    price: 1899, oldPrice: null, badge: "hot", rating: 4.9, reviews: 48200, stock: 80,
    sku: "RB-SPB-HOPE",
    image: "https://images.unsplash.com/photo-1631214499156-d8db02291ab7?w=600&q=80",
    description: "Lightweight liquid blush. A little goes a long way. Dewy, natural-looking flush. Long-lasting and buildable. Cruelty-free."
  },
  {
    id: 30, name: "The Ordinary Hyaluronic Acid 2%", brand: "The Ordinary", category: "Beauty",
    price: 799, oldPrice: null, badge: null, rating: 4.6, reviews: 62000, stock: 120,
    sku: "TO-HA2B5-30",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?w=600&q=80",
    description: "Multi-depth hyaluronic acid formula with Vitamin B5. Intense hydration and plumping. For all skin types. Vegan and cruelty-free."
  },

  // ── Home ─────────────────────────────────────────────────────────────────
  {
    id: 16, name: "Vitamix 5200 Blender", brand: "Vitamix", category: "Home",
    price: 25593, oldPrice: 31293, badge: "sale", rating: 4.8, reviews: 18200, stock: 20,
    sku: "001372",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80",
    description: "Professional 64oz container. Variable speed control. Stainless blades at 37,000 RPM. Self-cleaning. 7-year warranty."
  },
  {
    id: 17, name: "Le Creuset 5.5qt Dutch Oven", brand: "Le Creuset", category: "Home",
    price: 23940, oldPrice: null, badge: null, rating: 4.9, reviews: 9400, stock: 18,
    sku: "LS2501-2667",
    image: "https://images.unsplash.com/photo-1584990347449-a2d4c2c044e6?w=600&q=80",
    description: "Enameled cast iron for even heat distribution. Works on all stovetops. Oven-safe to 500°F. Lifetime warranty."
  },
  {
    id: 31, name: "Nespresso Vertuo Pop Coffee Maker", brand: "Nespresso", category: "Home",
    price: 6499, oldPrice: 7999, badge: "sale", rating: 4.7, reviews: 14300, stock: 32,
    sku: "ENV90A",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80",
    description: "Centrifusion technology for perfect espresso. Barcode reading for precise brewing. 5 cup sizes. 30 second heat-up time."
  },
  {
    id: 32, name: "Philips Air Fryer 4.1L", brand: "Philips", category: "Home",
    price: 7499, oldPrice: 8999, badge: "sale", rating: 4.6, reviews: 22100, stock: 40,
    sku: "HD9200/91",
    image: "https://images.unsplash.com/photo-1612244103518-4b4c1f78cd12?w=600&q=80",
    description: "Rapid Air technology fries with up to 90% less fat. 4.1L capacity. Digital touchscreen. Pre-set cooking programs. Dishwasher safe."
  },

  // ── Sports ───────────────────────────────────────────────────────────────
  {
    id: 18, name: "YETI Rambler 30oz Tumbler", brand: "YETI", category: "Sports",
    price: 2166, oldPrice: null, badge: null, rating: 4.8, reviews: 85000, stock: 100,
    sku: "21071500052",
    image: "https://images.unsplash.com/photo-1611735341450-74d61e660ad2?w=600&q=80",
    description: "Double-wall vacuum insulation. Cold 24hr / hot 6hr. 18/8 stainless steel. Dishwasher safe with MagSlider lid included."
  },
  {
    id: 33, name: "Garmin Forerunner 265 Watch", brand: "Garmin", category: "Sports",
    price: 27999, oldPrice: 31999, badge: "sale", rating: 4.8, reviews: 6700, stock: 22,
    sku: "010-02810-10",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
    description: "AMOLED display. Advanced running metrics. HRV status, training readiness. Up to 15 days battery. Multi-sport GPS tracking."
  },
  {
    id: 34, name: "Wilson Pro Staff RF97 Tennis Racket", brand: "Wilson", category: "Sports",
    price: 13999, oldPrice: null, badge: null, rating: 4.7, reviews: 3200, stock: 25,
    sku: "WR125611U",
    image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&q=80",
    description: "97 sq. in. head. 340g strung weight. Braided graphite construction. Roger Federer signature racket. Ideal for advanced players."
  },
  {
    id: 35, name: "Hydro Flask 32oz Wide Mouth", brand: "Hydro Flask", category: "Sports",
    price: 3299, oldPrice: 3899, badge: "sale", rating: 4.8, reviews: 41000, stock: 75,
    sku: "W32BTS001",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
    description: "TempShield double-wall insulation. Cold 24hr, hot 12hr. 18/8 pro-grade stainless steel. Flex Cap. BPA-free and phthalate-free."
  },
  {
    id: 36, name: "Nike Dri-FIT Running Shorts", brand: "Nike", category: "Sports",
    price: 1999, oldPrice: 2499, badge: "sale", rating: 4.6, reviews: 27400, stock: 85,
    sku: "DD4911-010",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    description: "Dri-FIT technology wicks sweat away. 5-inch inseam. Built-in brief for support. Side pockets for storage. Lightweight and breathable."
  },

];

const ORDERS = [
  {
    id: "CTF-2024-9901", date: "2024-11-20", total: 39248, status: "delivered", step: 4,
    items: [{ id: 1, qty: 1 }, { id: 7, qty: 1 }, { id: 13, qty: 1 }, { id: 18, qty: 2 }]
  },
  {
    id: "CTF-2025-0122", date: "2025-01-10", total: 15923, status: "shipped", step: 3,
    items: [{ id: 2, qty: 1 }]
  },
  {
    id: "CTF-2025-0318", date: "2025-01-28", total: 22230, status: "processing", step: 2,
    items: [{ id: 7, qty: 1 }, { id: 11, qty: 1 }]
  },
  {
    id: "CTF-2025-0441", date: "2025-02-03", total: 25593, status: "processing", step: 1,
    items: [{ id: 16, qty: 1 }]
  },
];

const CATEGORY_IMAGES = {
  Electronics: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&q=75",
  Shoes:       "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=75",
  Clothing:    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=75",
  Beauty:      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=75",
  Home:        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=75",
  Sports:      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&q=75",
};

const ORDER_STEPS = ['Ordered', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

const MONTHLY_REVENUE = [7079400,7911600,6804300,8681100,10180200,9416400,11063700,10738800,12135300,13737000,13098600,15013800];
const MONTH_LABELS    = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const CATEGORY_SALES = [
  { name: 'Electronics', value: 38, color: '#4f6ef7' },
  { name: 'Clothing',    value: 22, color: '#22d3a0' },
  { name: 'Shoes',       value: 15, color: '#f5a623' },
  { name: 'Beauty',      value: 12, color: '#f472b6' },
  { name: 'Home',        value:  8, color: '#a78bfa' },
  { name: 'Sports',      value:  5, color: '#60a5fa' },
];
