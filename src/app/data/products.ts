// Centralized product data for consistency across catalog and detail pages

const assetImages = {
  fragrance: new URL('../../asset/Fragrance.jpg', import.meta.url).href,
  medical: new URL('../../asset/Alat Medis.jpg', import.meta.url).href,
  fitness: new URL('../../asset/Alat Kebugaran.jpg', import.meta.url).href,
  consumer: new URL('../../asset/Usaha Kecantikan.jpg', import.meta.url).href,
  construction: new URL('../../asset/Konstruksi.jpg', import.meta.url).href,
  photo: new URL('../../asset/Jasa Fotografi.jpg', import.meta.url).href,
  film: new URL('../../asset/Perfilman.jpg', import.meta.url).href,
};

export interface Product {
  id: number;
  name: string;
  category: string;
  categoryDisplay: string;
  description: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviews: number;
  sizes: string[];
  aromas: string[];
  image: string;
}

export const products: Product[] = [
  // Fragrance Products (IDs 1-8)
  {
    id: 1,
    name: "Luxury Aromatherapy Essential Oil",
    category: "fragrance",
    categoryDisplay: "Fragrance",
    description: "Experience the ultimate relaxation with our premium aromatherapy essential oil. Carefully crafted from 100% pure botanical extracts, this luxurious blend offers therapeutic benefits while filling your space with enchanting natural fragrances.",
    price: 299000,
    originalPrice: 399000,
    rating: 4.8,
    reviews: 243,
    sizes: ["100ml", "250ml", "500ml"],
    aromas: ["Lavender", "Rose", "Eucalyptus", "Peppermint"],
    image: assetImages.fragrance
  },
  {
    id: 2,
    name: "Premium Rose Perfume",
    category: "fragrance",
    categoryDisplay: "Fragrance",
    description: "Indulge in the timeless elegance of our premium rose perfume. Made with real rose extracts, this fragrance captures the essence of romance and sophistication.",
    price: 450000,
    originalPrice: 550000,
    rating: 4.9,
    reviews: 187,
    sizes: ["50ml", "100ml"],
    aromas: ["Red Rose", "White Rose", "Black Rose"],
    image: assetImages.fragrance
  },
  {
    id: 3,
    name: "Lavender Body Mist",
    category: "fragrance",
    categoryDisplay: "Fragrance",
    description: "Lightweight and refreshing, our lavender body mist provides long-lasting freshness throughout the day. Perfect for daily use.",
    price: 199000,
    originalPrice: 249000,
    rating: 4.7,
    reviews: 312,
    sizes: ["150ml", "250ml"],
    aromas: ["Classic Lavender", "Lavender Vanilla", "Lavender Mint"],
    image: assetImages.fragrance
  },
  {
    id: 4,
    name: "Eucalyptus Essential Oil",
    category: "fragrance",
    categoryDisplay: "Fragrance",
    description: "Pure eucalyptus essential oil for aromatherapy and wellness.",
    price: 275000,
    originalPrice: 0,
    rating: 4.7,
    reviews: 89,
    sizes: ["100ml", "250ml"],
    aromas: ["Eucalyptus"],
    image: assetImages.fragrance
  },
  {
    id: 5,
    name: "Citrus Fresh Cologne",
    category: "fragrance",
    categoryDisplay: "Fragrance",
    description: "Refreshing citrus cologne for daily use.",
    price: 350000,
    originalPrice: 420000,
    rating: 4.6,
    reviews: 156,
    sizes: ["50ml", "100ml"],
    aromas: ["Citrus", "Lemon", "Orange"],
    image: assetImages.fragrance
  },
  {
    id: 6,
    name: "Jasmine Night Essence",
    category: "fragrance",
    categoryDisplay: "Fragrance",
    description: "Elegant jasmine essence for evening wear.",
    price: 380000,
    originalPrice: 0,
    rating: 4.8,
    reviews: 134,
    sizes: ["50ml", "100ml"],
    aromas: ["Jasmine"],
    image: assetImages.fragrance
  },
  {
    id: 7,
    name: "Sandalwood Luxury Oil",
    category: "fragrance",
    categoryDisplay: "Fragrance",
    description: "Premium sandalwood oil for luxury aromatherapy.",
    price: 425000,
    originalPrice: 500000,
    rating: 4.9,
    reviews: 201,
    sizes: ["100ml", "250ml"],
    aromas: ["Sandalwood"],
    image: assetImages.fragrance
  },
  {
    id: 8,
    name: "Vanilla Dream Perfume",
    category: "fragrance",
    categoryDisplay: "Fragrance",
    description: "Sweet vanilla perfume for everyday elegance.",
    price: 320000,
    originalPrice: 0,
    rating: 4.7,
    reviews: 167,
    sizes: ["50ml", "100ml"],
    aromas: ["Vanilla"],
    image: assetImages.fragrance
  },

  // Medical Equipment Products (IDs 9-14)
  {
    id: 9,
    name: "Digital Blood Pressure Monitor",
    category: "medical",
    categoryDisplay: "Alat Medis",
    description: "Automatic blood pressure monitor with irregular heartbeat detection and large display for easy reading.",
    price: 450000,
    originalPrice: 550000,
    rating: 4.8,
    reviews: 234,
    sizes: ["Standard"],
    aromas: [],
    image: assetImages.medical
  },
  {
    id: 10,
    name: "Thermometer Digital Infrared",
    category: "medical",
    categoryDisplay: "Alat Medis",
    description: "High-precision infrared thermometer for fast and accurate temperature reading.",
    price: 275000,
    originalPrice: 350000,
    rating: 4.6,
    reviews: 156,
    sizes: ["Standard"],
    aromas: [],
    image: assetImages.medical
  },
  {
    id: 11,
    name: "Pulse Oximeter Professional",
    category: "medical",
    categoryDisplay: "Alat Medis",
    description: "Professional pulse oximeter for monitoring oxygen saturation levels.",
    price: 325000,
    originalPrice: 400000,
    rating: 4.9,
    reviews: 189,
    sizes: ["Standard"],
    aromas: [],
    image: assetImages.medical
  },
  {
    id: 12,
    name: "Glucose Meter Kit",
    category: "medical",
    categoryDisplay: "Alat Medis",
    description: "Complete glucose meter kit for diabetes management.",
    price: 385000,
    originalPrice: 0,
    rating: 4.7,
    reviews: 145,
    sizes: ["Standard"],
    aromas: [],
    image: assetImages.medical
  },
  {
    id: 13,
    name: "Nebulizer Portable",
    category: "medical",
    categoryDisplay: "Alat Medis",
    description: "Portable nebulizer for respiratory therapy.",
    price: 550000,
    originalPrice: 650000,
    rating: 4.8,
    reviews: 178,
    sizes: ["Standard"],
    aromas: [],
    image: assetImages.medical
  },
  {
    id: 14,
    name: "Massage Gun Therapy",
    category: "medical",
    categoryDisplay: "Alat Medis",
    description: "Professional massage gun for muscle therapy and recovery.",
    price: 425000,
    originalPrice: 500000,
    rating: 4.9,
    reviews: 212,
    sizes: ["Standard"],
    aromas: [],
    image: assetImages.medical
  },

  // Fitness Equipment Products (IDs 15-20)
  {
    id: 15,
    name: "Adjustable Dumbbell Set",
    category: "fitness",
    categoryDisplay: "Alat Kebugaran",
    description: "Complete adjustable dumbbell set for home workouts.",
    price: 1200000,
    originalPrice: 1500000,
    rating: 4.8,
    reviews: 267,
    sizes: ["5kg-25kg", "10kg-50kg"],
    aromas: [],
    image: assetImages.fitness
  },
  {
    id: 16,
    name: "Yoga Mat Premium",
    category: "fitness",
    categoryDisplay: "Alat Kebugaran",
    description: "Non-slip premium yoga mat with carrying strap. Provides excellent cushioning and stability.",
    price: 275000,
    originalPrice: 350000,
    rating: 4.8,
    reviews: 267,
    sizes: ["Standard", "Long"],
    aromas: [],
    image: assetImages.fitness
  },
  {
    id: 17,
    name: "Resistance Band Set",
    category: "fitness",
    categoryDisplay: "Alat Kebugaran",
    description: "Complete resistance band set with door anchor and exercise guide.",
    price: 185000,
    originalPrice: 250000,
    rating: 4.7,
    reviews: 189,
    sizes: ["5 bands set", "3 bands set"],
    aromas: [],
    image: assetImages.fitness
  },
  {
    id: 18,
    name: "Treadmill Electric",
    category: "fitness",
    categoryDisplay: "Alat Kebugaran",
    description: "Electric treadmill for home cardio training.",
    price: 3500000,
    originalPrice: 0,
    rating: 4.9,
    reviews: 134,
    sizes: ["Standard"],
    aromas: [],
    image: assetImages.fitness
  },
  {
    id: 19,
    name: "Kettlebell Iron Set",
    category: "fitness",
    categoryDisplay: "Alat Kebugaran",
    description: "Professional iron kettlebell set for strength training.",
    price: 450000,
    originalPrice: 550000,
    rating: 4.8,
    reviews: 201,
    sizes: ["8kg-32kg"],
    aromas: [],
    image: assetImages.fitness
  },
  {
    id: 20,
    name: "Jump Rope Professional",
    category: "fitness",
    categoryDisplay: "Alat Kebugaran",
    description: "Professional jump rope for cardio and training.",
    price: 125000,
    originalPrice: 175000,
    rating: 4.7,
    reviews: 156,
    sizes: ["Standard"],
    aromas: [],
    image: assetImages.fitness
  },

  // Beauty & Consumer Products (IDs 21-26)
  {
    id: 21,
    name: "Facial Cleanser Luxury",
    category: "consumer",
    categoryDisplay: "Usaha Kecantikan",
    description: "Premium facial cleanser for deep cleansing and skin care.",
    price: 185000,
    originalPrice: 250000,
    rating: 4.8,
    reviews: 234,
    sizes: ["100ml", "200ml"],
    aromas: ["Natural", "Floral"],
    image: assetImages.consumer
  },
  {
    id: 22,
    name: "Moisturizer Cream Premium",
    category: "consumer",
    categoryDisplay: "Usaha Kecantikan",
    description: "Luxurious moisturizer cream for all skin types.",
    price: 225000,
    originalPrice: 300000,
    rating: 4.9,
    reviews: 289,
    sizes: ["50ml", "100ml"],
    aromas: ["Natural", "Citrus"],
    image: assetImages.consumer
  },
  {
    id: 23,
    name: "Serum Vitamin C",
    category: "consumer",
    categoryDisplay: "Usaha Kecantikan",
    description: "Brightening vitamin C serum for radiant skin.",
    price: 275000,
    originalPrice: 350000,
    rating: 4.8,
    reviews: 267,
    sizes: ["30ml", "50ml"],
    aromas: ["Citrus"],
    image: assetImages.consumer
  },
  {
    id: 24,
    name: "Face Mask Sheet Set",
    category: "consumer",
    categoryDisplay: "Usaha Kecantikan",
    description: "Hydrating face mask sheet set for weekly skincare.",
    price: 145000,
    originalPrice: 0,
    rating: 4.7,
    reviews: 178,
    sizes: ["10 sheets", "20 sheets"],
    aromas: [],
    image: assetImages.consumer
  },
  {
    id: 25,
    name: "Lip Balm Organic",
    category: "consumer",
    categoryDisplay: "Usaha Kecantikan",
    description: "Organic lip balm for soft and moisturized lips.",
    price: 95000,
    originalPrice: 125000,
    rating: 4.6,
    reviews: 145,
    sizes: ["Standard"],
    aromas: ["Natural", "Vanilla"],
    image: assetImages.consumer
  },
  {
    id: 26,
    name: "Eye Cream Anti-Aging",
    category: "consumer",
    categoryDisplay: "Usaha Kecantikan",
    description: "Advanced anti-aging eye cream for delicate eye area.",
    price: 325000,
    originalPrice: 400000,
    rating: 4.9,
    reviews: 212,
    sizes: ["15ml", "30ml"],
    aromas: [],
    image: assetImages.consumer
  },

  // Construction Products (IDs 27-28)
  {
    id: 27,
    name: "Shear Connector Type A",
    category: "construction",
    categoryDisplay: "Konstruksi",
    description: "High-grade steel-concrete composite connectors for structural applications. Certified to ASTM A108 standards.",
    price: 75000,
    originalPrice: 85000,
    rating: 5.0,
    reviews: 45,
    sizes: ["19mm", "22mm"],
    aromas: [],
    image: assetImages.construction
  },
  {
    id: 28,
    name: "Structural Bolt Grade 8.8",
    category: "construction",
    categoryDisplay: "Konstruksi",
    description: "Industrial-grade fastening solutions for heavy-duty applications. High tensile strength and durability.",
    price: 125000,
    originalPrice: 145000,
    rating: 4.9,
    reviews: 67,
    sizes: ["M20", "M24", "M30"],
    aromas: [],
    image: assetImages.construction
  },

  // Photography Products (IDs 29-30)
  {
    id: 29,
    name: "Product Photography - Basic",
    category: "photo",
    categoryDisplay: "Jasa Foto Produk",
    description: "Fotografi produk dengan latar putih standar, 20 foto hasil edit",
    price: 2500000,
    originalPrice: 3000000,
    rating: 4.9,
    reviews: 45,
    sizes: ["Basic", "Standard", "Premium"],
    aromas: [],
    image: assetImages.photo
  },
  {
    id: 30,
    name: "E-commerce Photo Bundle",
    category: "photo",
    categoryDisplay: "Jasa Foto Produk",
    description: "Complete photo package for online stores. Multiple angles, white background, and lifestyle shots.",
    price: 850000,
    originalPrice: 1200000,
    rating: 4.9,
    reviews: 112,
    sizes: ["10 products", "25 products", "50 products"],
    aromas: [],
    image: assetImages.photo
  },

  // Film Products (IDs 31-32)
  {
    id: 31,
    name: "Commercial Production",
    category: "film",
    categoryDisplay: "Perfilman",
    description: "Professional commercial and advertisement production service. From concept to final edit.",
    price: 5000000,
    originalPrice: 7500000,
    rating: 4.9,
    reviews: 56,
    sizes: ["Short", "Medium", "Long"],
    aromas: [],
    image: assetImages.film
  },
  {
    id: 32,
    name: "Event Documentation",
    category: "film",
    categoryDisplay: "Perfilman",
    description: "Professional event coverage and documentation service. Capture your special moments in high quality.",
    price: 2500000,
    originalPrice: 3500000,
    rating: 4.7,
    reviews: 78,
    sizes: ["Half Day", "Full Day", "Multi Day"],
    aromas: [],
    image: assetImages.film
  }
];

export function getProductById(id: number): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return products;
  return products.filter(p => p.category === category);
}
