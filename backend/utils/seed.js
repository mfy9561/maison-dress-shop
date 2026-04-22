const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Product = require('../models/Product');

dotenv.config();

const products = [
  {
    name: "Silk Wrap Midi Dress",
    description: "Elegant silk wrap dress with a flattering midi length. Features a deep V-neckline, adjustable wrap waist tie, and flowing A-line silhouette. Perfect for dinner parties and special occasions.",
    price: 189,
    originalPrice: 240,
    category: "women",
    subcategory: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Sage Green", "Blush Pink"],
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80",
      "https://images.unsplash.com/photo-1566479179817-e67b26cf1df0?w=800&q=80"
    ],
    featured: true,
    rating: 4.8,
    reviewCount: 124,
    tags: ["silk", "wrap", "midi", "elegant"]
  },
  {
    name: "Linen Blazer Dress",
    description: "Sophisticated linen blazer dress combining workwear polish with effortless style. Features structured shoulders, gold button detailing, and a belt-cinched waist. Transitions seamlessly from office to evening.",
    price: 215,
    originalPrice: 280,
    category: "women",
    subcategory: "dresses",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: ["Camel", "Black", "Cream"],
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80",
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&q=80"
    ],
    featured: true,
    rating: 4.7,
    reviewCount: 89,
    tags: ["linen", "blazer", "office", "structured"]
  },
  {
    name: "Floral Maxi Sundress",
    description: "Breezy floral maxi dress crafted from lightweight cotton voile. Features a sweetheart neckline, adjustable spaghetti straps, and a tiered skirt with flutter hem. Ideal for beach days and summer festivities.",
    price: 125,
    originalPrice: 160,
    category: "women",
    subcategory: "dresses",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Tropical Print", "Ditsy Floral"],
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
    ],
    featured: true,
    rating: 4.6,
    reviewCount: 203,
    tags: ["floral", "maxi", "summer", "sundress"]
  },
  {
    name: "Tailored Wool Coat",
    description: "Classic double-breasted wool coat with sharp tailoring and a timeless silhouette. Features wide lapels, front welt pockets, and a half-belt at the back. A wardrobe investment piece.",
    price: 395,
    originalPrice: 520,
    category: "women",
    subcategory: "outerwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Camel", "Grey", "Burgundy"],
    images: [
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=800&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80"
    ],
    featured: false,
    rating: 4.9,
    reviewCount: 67,
    tags: ["wool", "coat", "tailored", "winter"]
  },
  {
    name: "Pleated Satin Slip Dress",
    description: "Luxurious satin slip dress with delicate pleating and adjustable spaghetti straps. The bias-cut silhouette drapes beautifully over the body. Style with a blazer for day or jewelry for evening.",
    price: 148,
    originalPrice: 195,
    category: "women",
    subcategory: "dresses",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Champagne", "Dusty Rose", "Midnight Blue"],
    images: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
    ],
    featured: true,
    rating: 4.7,
    reviewCount: 156,
    tags: ["satin", "slip", "bias-cut", "evening"]
  },
  {
    name: "Merino Turtleneck Sweater",
    description: "Ultra-fine merino wool turtleneck with a relaxed, oversized fit. Features ribbed cuffs and hem, drop shoulders, and exceptionally soft hand feel. A cozy essential for cooler months.",
    price: 135,
    originalPrice: 175,
    category: "women",
    subcategory: "knitwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Oatmeal", "Forest Green", "Charcoal"],
    images: [
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80"
    ],
    featured: false,
    rating: 4.8,
    reviewCount: 98,
    tags: ["merino", "turtleneck", "knit", "cozy"]
  },
  {
    name: "Slim Fit Oxford Shirt",
    description: "Classic Oxford cotton shirt with a modern slim fit. Features a button-down collar, single chest pocket, and barrel cuffs. Versatile enough for the boardroom or casual Friday.",
    price: 95,
    originalPrice: 120,
    category: "men",
    subcategory: "shirts",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Light Blue", "Navy"],
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80"
    ],
    featured: false,
    rating: 4.5,
    reviewCount: 211,
    tags: ["oxford", "shirt", "classic", "office"]
  },
  {
    name: "Tailored Slim Trousers",
    description: "Expertly cut slim-fit trousers in Italian wool-blend fabric. Features a flat front, side adjusters, and clean-finish cuffs. The perfect complement to any formal or smart-casual outfit.",
    price: 165,
    originalPrice: 210,
    category: "men",
    subcategory: "trousers",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Charcoal", "Navy", "Stone"],
    images: [
      "https://images.unsplash.com/photo-1519235624215-85175d5eb36e?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4396?w=800&q=80"
    ],
    featured: true,
    rating: 4.6,
    reviewCount: 88,
    tags: ["trousers", "tailored", "slim", "formal"]
  },
  {
    name: "Premium Leather Jacket",
    description: "Genuine lambskin leather moto jacket with a lived-in feel. Features asymmetric zipper, snap-button lapels, quilted shoulder panels, and multiple zippered pockets. A heritage piece that ages beautifully.",
    price: 485,
    originalPrice: 620,
    category: "men",
    subcategory: "outerwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Brown"],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=800&q=80"
    ],
    featured: true,
    rating: 4.9,
    reviewCount: 145,
    tags: ["leather", "jacket", "moto", "premium"]
  },
  {
    name: "Cashmere Crewneck Sweater",
    description: "Grade-A cashmere crewneck in a relaxed contemporary fit. Exceptionally soft with a slight sheen, featuring ribbed trim at neck, cuffs and hem. A lifelong wardrobe staple.",
    price: 245,
    originalPrice: 320,
    category: "men",
    subcategory: "knitwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Camel", "Navy", "Dark Grey"],
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80"
    ],
    featured: false,
    rating: 4.8,
    reviewCount: 76,
    tags: ["cashmere", "crewneck", "sweater", "luxury"]
  },
  {
    name: "Girls Ruffle Smocked Dress",
    description: "Adorable smocked cotton dress for girls with ruffled sleeves and tiered skirt. Features hand-smocked bodice with floral embroidery and adjustable back ties. Perfect for parties and portraits.",
    price: 68,
    originalPrice: 85,
    category: "kids",
    subcategory: "dresses",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    colors: ["Pink", "Yellow", "Mint"],
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80",
      "https://images.unsplash.com/photo-1476234251651-f353703a034d?w=800&q=80"
    ],
    featured: false,
    rating: 4.7,
    reviewCount: 134,
    tags: ["girls", "smocked", "ruffle", "party"]
  },
  {
    name: "Boys Chino Shorts & Polo Set",
    description: "Smart casual set featuring tailored chino shorts and a piqué cotton polo shirt. The shorts have an elastic waist with faux fly detail, and the polo features a classic three-button placket. Ideal for school and outings.",
    price: 55,
    originalPrice: 72,
    category: "kids",
    subcategory: "sets",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"],
    colors: ["Navy Set", "Grey Set"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&q=80",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=800&q=80"
    ],
    featured: false,
    rating: 4.5,
    reviewCount: 92,
    tags: ["boys", "chino", "polo", "set", "school"]
  },
  {
    name: "Mini Quilted Puffer Jacket",
    description: "Lightweight quilted puffer jacket for kids in a stylish cropped length. Features a stand collar, two-way zipper, side snap pockets, and recycled fill insulation. Warm, packable, and supremely cozy.",
    price: 89,
    originalPrice: 115,
    category: "kids",
    subcategory: "outerwear",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y", "12-13Y"],
    colors: ["Rose", "Sky Blue", "Olive"],
    images: [
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=800&q=80",
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=800&q=80"
    ],
    featured: true,
    rating: 4.6,
    reviewCount: 88,
    tags: ["kids", "puffer", "jacket", "warm"]
  },
  {
    name: "Wide-Leg Palazzo Trousers",
    description: "Dramatic wide-leg palazzo trousers in flowing crepe fabric. High-waisted silhouette with pleat detail and side pockets. The fluid drape creates an elegant, elongating effect perfect for any occasion.",
    price: 142,
    originalPrice: 185,
    category: "women",
    subcategory: "trousers",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Ivory", "Terracotta"],
    images: [
      "https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=800&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80"
    ],
    featured: false,
    rating: 4.6,
    reviewCount: 113,
    tags: ["palazzo", "wide-leg", "trousers", "flowy"]
  },
  {
    name: "Classic Denim Jacket",
    description: "Heritage-wash denim trucker jacket with a slightly oversized silhouette. Features chest pockets with button flaps, adjustable side tabs, and washed blue denim with subtle fading. An eternal casual staple.",
    price: 118,
    originalPrice: 150,
    category: "men",
    subcategory: "outerwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Medium Wash", "Dark Wash", "Light Wash"],
    images: [
      "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?w=800&q=80",
      "https://images.unsplash.com/photo-1574180566232-aaad1b5b8450?w=800&q=80"
    ],
    featured: false,
    rating: 4.5,
    reviewCount: 178,
    tags: ["denim", "jacket", "casual", "classic"]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding...');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);

    // Create admin user if not exists
    const adminExists = await User.findOne({ email: 'admin@dressshop.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@dressshop.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('Admin user created: admin@dressshop.com / admin123');
    }

    console.log('Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedDB();
