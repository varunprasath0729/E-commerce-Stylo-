// ─── Product Database ───────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, brand: "Zephyr", name: "Oversized Graphic Tee — Urban Drift",
    price: 1299, originalPrice: 2199,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    category: "men", subcategory: "tshirts",
    rating: 4.5, reviews: 128,
    badge: "trending", sizes: ["XS","S","M","L","XL","XXL"],
    colors: ["#1a1a2e","#e94560","#f5f5f5"],
    description: "Our best-selling oversized tee with unique urban graphic prints. Made from 100% organic cotton for ultimate comfort.",
    inStock: true
  },
  {
    id: 2, brand: "Luna", name: "Floral Midi Dress — Summer Bloom",
    price: 2499, originalPrice: 4199,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80",
    category: "women", subcategory: "dresses",
    rating: 4.8, reviews: 245,
    badge: "sale", sizes: ["XS","S","M","L","XL"],
    colors: ["#ff6b9d","#ffd166","#a8dadc"],
    description: "A dreamy floral midi dress perfect for summer occasions. Features a relaxed silhouette with delicate floral patterns.",
    inStock: true
  },
  {
    id: 3, brand: "Nordix", name: "Slim Fit Chinos — Charcoal Stone",
    price: 1899, originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
    category: "men", subcategory: "pants",
    rating: 4.3, reviews: 89,
    badge: "new", sizes: ["28","30","32","34","36","38"],
    colors: ["#3d3d3d","#8b7355","#1a2a3a"],
    description: "Premium slim-fit chinos crafted from stretch cotton blend. Perfect for both casual and smart-casual looks.",
    inStock: true
  },
  {
    id: 4, brand: "Vella", name: "Cropped Hoodie — Lavender Mist",
    price: 1699, originalPrice: 2799,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    category: "women", subcategory: "hoodies",
    rating: 4.6, reviews: 174,
    badge: "trending", sizes: ["XS","S","M","L","XL"],
    colors: ["#c9b1ff","#f8c8d4","#a8e6cf"],
    description: "Super soft cropped hoodie in our signature lavender mist color. The perfect everyday staple.",
    inStock: true
  },
  {
    id: 5, brand: "Apex", name: "Performance Joggers — Midnight Black",
    price: 1599, originalPrice: 2499,
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80",
    category: "men", subcategory: "joggers",
    rating: 4.4, reviews: 203,
    badge: "sale", sizes: ["S","M","L","XL","XXL"],
    colors: ["#000000","#1a1a2e","#2d3436"],
    description: "High-performance joggers with moisture-wicking technology. Ideal for workouts and everyday wear.",
    inStock: true
  },
  {
    id: 6, brand: "Aria", name: "Linen Co-ord Set — Ivory Elegance",
    price: 3299, originalPrice: 5499,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
    category: "women", subcategory: "sets",
    rating: 4.9, reviews: 311,
    badge: "new", sizes: ["XS","S","M","L","XL"],
    colors: ["#f5f0e8","#d4c5a9","#8b7355"],
    description: "Sophisticated linen co-ord set with a relaxed yet polished aesthetic. Effortlessly chic for any occasion.",
    inStock: true
  },
  {
    id: 7, brand: "Bolt", name: "Denim Jacket — Vintage Wash",
    price: 2999, originalPrice: 4799,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    category: "men", subcategory: "jackets",
    rating: 4.7, reviews: 156,
    badge: "trending", sizes: ["S","M","L","XL","XXL"],
    colors: ["#4a90d9","#2c3e50","#7f8c8d"],
    description: "Classic denim jacket with a vintage wash finish. A timeless wardrobe essential that never goes out of style.",
    inStock: true
  },
  {
    id: 8, brand: "Nyx", name: "Knit Cardigan — Warm Terracotta",
    price: 2199, originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    category: "women", subcategory: "knitwear",
    rating: 4.5, reviews: 92,
    badge: "sale", sizes: ["XS","S","M","L"],
    colors: ["#e07b54","#2c3e50","#a8dadc"],
    description: "Cozy knit cardigan in warm terracotta tones. Perfect for layering during cooler months.",
    inStock: true
  },
  {
    id: 9, brand: "Zephyr", name: "Polo Shirt — Classic Navy",
    price: 1099, originalPrice: 1799,
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&q=80",
    category: "men", subcategory: "shirts",
    rating: 4.2, reviews: 67,
    badge: null, sizes: ["S","M","L","XL","XXL"],
    colors: ["#1a2a5e","#ffffff","#2c3e50"],
    description: "Timeless polo shirt crafted from premium pique cotton. A classic style for every wardrobe.",
    inStock: true
  },
  {
    id: 10, brand: "Luna", name: "Wrap Skirt — Bohemian Print",
    price: 1499, originalPrice: 2299,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4b3fb1?w=600&q=80",
    category: "women", subcategory: "skirts",
    rating: 4.4, reviews: 135,
    badge: "new", sizes: ["XS","S","M","L","XL"],
    colors: ["#ff6b35","#f7c59f","#c9b1ff"],
    description: "Vibrant bohemian wrap skirt with adjustable tie closure. Ideal for beach or festival looks.",
    inStock: true
  },
  {
    id: 11, brand: "Apex", name: "Sports Bra — Energy Coral",
    price: 899, originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
    category: "women", subcategory: "activewear",
    rating: 4.6, reviews: 289,
    badge: "trending", sizes: ["XS","S","M","L","XL"],
    colors: ["#ff7675","#fdcb6e","#6c5ce7"],
    description: "High-support sports bra with breathable mesh panels. Designed for maximum comfort during workouts.",
    inStock: true
  },
  {
    id: 12, brand: "Nordix", name: "Cargo Shorts — Olive Green",
    price: 1299, originalPrice: 2099,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80",
    category: "men", subcategory: "shorts",
    rating: 4.3, reviews: 78,
    badge: "sale", sizes: ["28","30","32","34","36"],
    colors: ["#4a5240","#8b7355","#2c3e50"],
    description: "Functional cargo shorts with multiple pockets. Built to handle all your outdoor adventures.",
    inStock: false
  }
];

const CATEGORIES = [
  { id: "men", name: "Men's Fashion", count: 6, image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&q=80" },
  { id: "women", name: "Women's Fashion", count: 6, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80" },
  { id: "sneakers", name: "Footwear", count: 45, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" },
  { id: "accessories", name: "Accessories", count: 32, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80" }
];

// Helpers
function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function filterProducts(category = 'all') {
  if (category === 'all') return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

function formatPrice(num) {
  return '₹' + num.toLocaleString('en-IN');
}

function getDiscount(original, current) {
  return Math.round((1 - current / original) * 100);
}
