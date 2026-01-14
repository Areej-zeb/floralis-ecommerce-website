const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const products = [
  // Cleansers
  {
    name: 'Eco Face Cleanser',
    description: 'A gentle, eco-friendly cleanser suitable for all skin types. Made with natural ingredients.',
    price: 24.99,
    category: 'Cleansers',
    stock: 100,
    ingredients: ['Aloe Vera', 'Green Tea Extract', 'Chamomile'],
    benefits: ['Removes impurities', 'Gentle on skin', 'Eco-friendly'],
    howToUse: 'Apply to damp face, massage gently, rinse with water.',
    rating: 4.5,
    numReviews: 45
  },
  {
    name: 'Gentle Foam Cleanser',
    description: 'Luxurious foaming cleanser that deeply cleanses without stripping natural oils.',
    price: 22.99,
    category: 'Cleansers',
    stock: 85,
    ingredients: ['Glycerin', 'Coconut Oil', 'Vitamin E'],
    benefits: ['Deep cleansing', 'Moisturizing', 'Non-drying'],
    howToUse: 'Wet face, apply cleanser, massage in circular motions, rinse thoroughly.',
    rating: 4.7,
    numReviews: 62
  },
  {
    name: 'Deep Clean Gel',
    description: 'Powerful gel cleanser for deep pore cleansing and oil control.',
    price: 26.99,
    category: 'Cleansers',
    stock: 75,
    ingredients: ['Salicylic Acid', 'Tea Tree Oil', 'Niacinamide'],
    benefits: ['Controls oil', 'Unclogs pores', 'Prevents breakouts'],
    howToUse: 'Use morning and night on wet skin, rinse well.',
    rating: 4.6,
    numReviews: 38
  },
  {
    name: 'Hydrating Cleanser',
    description: 'Creamy cleanser that hydrates while cleansing, perfect for dry skin.',
    price: 28.99,
    category: 'Cleansers',
    stock: 90,
    ingredients: ['Hyaluronic Acid', 'Ceramides', 'Shea Butter'],
    benefits: ['Intense hydration', 'Gentle cleansing', 'Restores moisture'],
    howToUse: 'Massage onto dry or damp skin, rinse with lukewarm water.',
    rating: 4.8,
    numReviews: 71
  },
  {
    name: 'Purifying Cleanser',
    description: 'Activated charcoal cleanser that draws out impurities and toxins.',
    price: 25.99,
    category: 'Cleansers',
    stock: 65,
    ingredients: ['Activated Charcoal', 'Kaolin Clay', 'Peppermint Oil'],
    benefits: ['Detoxifies', 'Purifies pores', 'Refreshing'],
    howToUse: 'Apply to wet face, lather, rinse thoroughly. Use 2-3 times weekly.',
    rating: 4.4,
    numReviews: 29
  },

  // Moisturizers
  {
    name: 'Hydra Boost Cream',
    description: 'Intensive hydrating cream for all-day moisture.',
    price: 34.99,
    category: 'Moisturizers',
    stock: 120,
    ingredients: ['Hyaluronic Acid', 'Vitamin B5', 'Glycerin'],
    benefits: ['24-hour hydration', 'Plumps skin', 'Non-greasy'],
    howToUse: 'Apply to clean skin morning and night.',
    rating: 4.9,
    numReviews: 156
  },
  {
    name: 'Daily Glow Moisturizer',
    description: 'Lightweight daily moisturizer with SPF 30 protection.',
    price: 32.99,
    category: 'Moisturizers',
    stock: 110,
    ingredients: ['SPF 30', 'Vitamin C', 'Niacinamide'],
    benefits: ['Sun protection', 'Brightening', 'Lightweight'],
    howToUse: 'Apply generously every morning before sun exposure.',
    rating: 4.7,
    numReviews: 89
  },
  {
    name: 'Ultra Repair Cream',
    description: 'Rich repair cream for very dry and damaged skin.',
    price: 38.99,
    category: 'Moisturizers',
    stock: 95,
    ingredients: ['Ceramides', 'Colloidal Oatmeal', 'Shea Butter'],
    benefits: ['Repairs barrier', 'Intense moisture', 'Soothes irritation'],
    howToUse: 'Apply liberally to dry areas as needed.',
    rating: 4.8,
    numReviews: 102
  },
  {
    name: 'Radiant Skin Lotion',
    description: 'Illuminating body lotion with shimmer particles.',
    price: 29.99,
    category: 'Moisturizers',
    stock: 80,
    ingredients: ['Mica', 'Vitamin E', 'Argan Oil'],
    benefits: ['Subtle shimmer', 'Moisturizing', 'Radiant glow'],
    howToUse: 'Apply all over body for a luminous finish.',
    rating: 4.5,
    numReviews: 67
  },
  {
    name: 'Lightweight Gel Moisturizer',
    description: 'Oil-free gel moisturizer perfect for oily and combination skin.',
    price: 30.99,
    category: 'Moisturizers',
    stock: 105,
    ingredients: ['Aloe Vera', 'Cucumber Extract', 'Green Tea'],
    benefits: ['Oil-free', 'Fast absorbing', 'Mattifying'],
    howToUse: 'Apply to clean face morning and evening.',
    rating: 4.6,
    numReviews: 54
  },

  // Serums
  {
    name: 'Vitamin C Serum',
    description: 'Brightening serum with 20% pure Vitamin C for radiant skin.',
    price: 42.99,
    category: 'Serums',
    stock: 150,
    ingredients: ['20% Vitamin C', 'Ferulic Acid', 'Vitamin E'],
    benefits: ['Brightens complexion', 'Reduces dark spots', 'Antioxidant protection'],
    howToUse: 'Apply 3-4 drops to clean skin before moisturizer.',
    rating: 4.9,
    numReviews: 234
  },
  {
    name: 'Hyaluronic Acid Serum',
    description: 'Ultra-hydrating serum that plumps and smooths fine lines.',
    price: 39.99,
    category: 'Serums',
    stock: 130,
    ingredients: ['Hyaluronic Acid', 'Vitamin B5', 'Peptides'],
    benefits: ['Intense hydration', 'Plumps skin', 'Reduces fine lines'],
    howToUse: 'Apply to damp skin, follow with moisturizer.',
    rating: 4.8,
    numReviews: 187
  },
  {
    name: 'Retinol Renewal Serum',
    description: 'Anti-aging serum with retinol for smoother, younger-looking skin.',
    price: 45.99,
    category: 'Serums',
    stock: 95,
    ingredients: ['Retinol', 'Peptides', 'Niacinamide'],
    benefits: ['Reduces wrinkles', 'Improves texture', 'Firms skin'],
    howToUse: 'Use at night only. Start 2-3 times weekly, increase gradually.',
    rating: 4.7,
    numReviews: 143
  },
  {
    name: 'Anti-Aging Serum',
    description: 'Multi-action anti-aging serum with powerful peptides.',
    price: 48.99,
    category: 'Serums',
    stock: 88,
    ingredients: ['Matrixyl 3000', 'Argireline', 'Coenzyme Q10'],
    benefits: ['Reduces wrinkles', 'Lifts and firms', 'Boosts collagen'],
    howToUse: 'Apply morning and night before moisturizer.',
    rating: 4.8,
    numReviews: 165
  },
  {
    name: 'Brightening Serum',
    description: 'Luminous serum that evens skin tone and fades hyperpigmentation.',
    price: 41.99,
    category: 'Serums',
    stock: 102,
    ingredients: ['Alpha Arbutin', 'Kojic Acid', 'Licorice Extract'],
    benefits: ['Evens skin tone', 'Fades dark spots', 'Brightens'],
    howToUse: 'Apply to clean skin twice daily.',
    rating: 4.6,
    numReviews: 98
  },

  // Bodycare
  {
    name: 'Nourishing Body Lotion',
    description: 'Rich, nourishing lotion for soft, supple skin all day.',
    price: 27.99,
    category: 'Bodycare',
    stock: 140,
    ingredients: ['Shea Butter', 'Coconut Oil', 'Vitamin E'],
    benefits: ['Deep nourishment', 'Long-lasting softness', 'Non-greasy'],
    howToUse: 'Apply daily after shower to damp skin.',
    rating: 4.7,
    numReviews: 112
  },
  {
    name: 'Exfoliating Body Scrub',
    description: 'Sugar scrub that gently exfoliates and reveals smooth skin.',
    price: 24.99,
    category: 'Bodycare',
    stock: 95,
    ingredients: ['Brown Sugar', 'Jojoba Oil', 'Vanilla Extract'],
    benefits: ['Removes dead skin', 'Smooths texture', 'Sweet scent'],
    howToUse: 'Massage onto wet skin in circular motions, rinse. Use 2-3 times weekly.',
    rating: 4.8,
    numReviews: 87
  },
  {
    name: 'Moisturizing Body Butter',
    description: 'Ultra-rich body butter for extremely dry skin.',
    price: 32.99,
    category: 'Bodycare',
    stock: 78,
    ingredients: ['Cocoa Butter', 'Mango Butter', 'Almond Oil'],
    benefits: ['Intense moisture', 'Repairs dry skin', 'Luxurious texture'],
    howToUse: 'Warm between hands and massage into very dry areas.',
    rating: 4.9,
    numReviews: 134
  },
  {
    name: 'Refreshing Body Wash',
    description: 'Energizing body wash with citrus and mint.',
    price: 19.99,
    category: 'Bodycare',
    stock: 160,
    ingredients: ['Citrus Oils', 'Peppermint', 'Aloe Vera'],
    benefits: ['Refreshing', 'Cleansing', 'Invigorating'],
    howToUse: 'Lather onto wet skin in shower, rinse thoroughly.',
    rating: 4.6,
    numReviews: 76
  },
  {
    name: 'Soothing Body Oil',
    description: 'Lightweight oil that absorbs quickly for silky smooth skin.',
    price: 35.99,
    category: 'Bodycare',
    stock: 85,
    ingredients: ['Argan Oil', 'Rosehip Oil', 'Lavender'],
    benefits: ['Fast absorbing', 'Silky finish', 'Calming scent'],
    howToUse: 'Apply to damp skin after shower.',
    rating: 4.7,
    numReviews: 92
  },

  // Face Makeup
  {
    name: 'Flawless Foundation',
    description: 'Medium to full coverage foundation for a natural finish.',
    price: 36.99,
    category: 'Face',
    stock: 200,
    benefits: ['Buildable coverage', 'Natural finish', 'Long-lasting'],
    howToUse: 'Apply with brush or sponge, blend well.',
    rating: 4.6,
    numReviews: 145
  },
  {
    name: 'Radiant Blush',
    description: 'Silky powder blush for a healthy flush of color.',
    price: 22.99,
    category: 'Face',
    stock: 150,
    benefits: ['Buildable color', 'Natural glow', 'Long-wearing'],
    howToUse: 'Swirl brush in product, tap off excess, apply to apples of cheeks.',
    rating: 4.7,
    numReviews: 98
  },
  {
    name: 'Smooth Primer',
    description: 'Pore-minimizing primer for flawless makeup application.',
    price: 28.99,
    category: 'Face',
    stock: 125,
    benefits: ['Minimizes pores', 'Extends makeup wear', 'Smooths texture'],
    howToUse: 'Apply after skincare, before foundation.',
    rating: 4.5,
    numReviews: 87
  },
  {
    name: 'Perfect Concealer',
    description: 'Full coverage concealer that doesn\'t crease.',
    price: 24.99,
    category: 'Face',
    stock: 180,
    benefits: ['Full coverage', 'Doesn\'t crease', 'Brightening'],
    howToUse: 'Apply under eyes and on blemishes, blend gently.',
    rating: 4.8,
    numReviews: 167
  },
  {
    name: 'Luminous Highlighter',
    description: 'Champagne highlighter for a lit-from-within glow.',
    price: 26.99,
    category: 'Face',
    stock: 145,
    benefits: ['Radiant glow', 'Blendable', 'Light-reflecting'],
    howToUse: 'Apply to high points of face: cheekbones, brow bone, cupids bow.',
    rating: 4.9,
    numReviews: 201
  },

  // Eyes
  {
    name: 'Volume Mascara',
    description: 'Volumizing mascara for dramatic, full lashes.',
    price: 21.99,
    category: 'Eyes',
    stock: 175,
    benefits: ['Volumizing', 'No clumps', 'Long-lasting'],
    howToUse: 'Apply from root to tip, wiggling wand for maximum volume.',
    rating: 4.7,
    numReviews: 156
  },
  {
    name: 'Precision Eyeliner',
    description: 'Long-wearing liquid eyeliner with fine tip.',
    price: 18.99,
    category: 'Eyes',
    stock: 160,
    benefits: ['Precise application', 'Waterproof', 'Intense black'],
    howToUse: 'Draw along lash line, extend for wing if desired.',
    rating: 4.6,
    numReviews: 123
  },
  {
    name: 'Nude Eyeshadow Palette',
    description: '12-shade neutral eyeshadow palette with matte and shimmer finishes.',
    price: 44.99,
    category: 'Eyes',
    stock: 95,
    benefits: ['Versatile shades', 'Blendable', 'Long-wearing'],
    howToUse: 'Apply with eyeshadow brush, blend well.',
    rating: 4.9,
    numReviews: 234
  },
  {
    name: 'Define Brow Pencil',
    description: 'Ultra-fine brow pencil for natural-looking brows.',
    price: 16.99,
    category: 'Eyes',
    stock: 140,
    benefits: ['Natural finish', 'Easy to use', 'Long-lasting'],
    howToUse: 'Use short strokes to fill and define brows.',
    rating: 4.8,
    numReviews: 145
  },
  {
    name: 'Professional Lash Curler',
    description: 'Ergonomic lash curler for perfect curl every time.',
    price: 14.99,
    category: 'Eyes',
    stock: 120,
    benefits: ['Comfortable grip', 'Even curl', 'Durable'],
    howToUse: 'Position at lash base, gently squeeze for 5-10 seconds.',
    rating: 4.5,
    numReviews: 89
  },

  // Lips
  {
    name: 'Matte Lipstick',
    description: 'Long-wearing matte lipstick with rich color payoff.',
    price: 19.99,
    category: 'Lips',
    stock: 200,
    benefits: ['Long-lasting', 'Rich color', 'Comfortable wear'],
    howToUse: 'Apply directly to lips or use lip brush.',
    rating: 4.7,
    numReviews: 178
  },
  {
    name: 'Shine Lip Gloss',
    description: 'High-shine gloss with moisturizing formula.',
    price: 15.99,
    category: 'Lips',
    stock: 185,
    benefits: ['High shine', 'Moisturizing', 'Non-sticky'],
    howToUse: 'Apply to center of lips, spread outward.',
    rating: 4.6,
    numReviews: 134
  },
  {
    name: 'Nourishing Lip Balm',
    description: 'Hydrating lip balm with SPF 15.',
    price: 8.99,
    category: 'Lips',
    stock: 250,
    benefits: ['Intense hydration', 'SPF protection', 'Smooth texture'],
    howToUse: 'Apply as needed throughout the day.',
    rating: 4.8,
    numReviews: 267
  },
  {
    name: 'Define Lip Liner',
    description: 'Creamy lip liner that prevents feathering.',
    price: 13.99,
    category: 'Lips',
    stock: 165,
    benefits: ['Prevents feathering', 'Defines lips', 'Long-wearing'],
    howToUse: 'Outline lips before applying lipstick.',
    rating: 4.5,
    numReviews: 98
  },
  {
    name: 'Exfoliating Lip Scrub',
    description: 'Sugar lip scrub for soft, smooth lips.',
    price: 12.99,
    category: 'Lips',
    stock: 145,
    benefits: ['Exfoliates', 'Softens', 'Sweet taste'],
    howToUse: 'Massage onto lips, rinse. Use 2-3 times weekly.',
    rating: 4.7,
    numReviews: 112
  },

  // Fragrance
  {
    name: 'Ocean Breeze',
    description: 'Fresh aquatic fragrance with notes of sea salt and citrus.',
    price: 54.99,
    category: 'Fragrance',
    stock: 75,
    benefits: ['Fresh scent', 'Long-lasting', 'Unisex'],
    howToUse: 'Spray on pulse points: wrists, neck, behind ears.',
    rating: 4.6,
    numReviews: 87
  },
  {
    name: 'Lavender Dreams',
    description: 'Calming lavender fragrance perfect for evening.',
    price: 52.99,
    category: 'Fragrance',
    stock: 68,
    benefits: ['Relaxing', 'Calming', 'Floral notes'],
    howToUse: 'Spray lightly before bedtime for a calming effect.',
    rating: 4.8,
    numReviews: 123
  },
  {
    name: 'Amber Sunset',
    description: 'Warm, spicy fragrance with amber and vanilla notes.',
    price: 58.99,
    category: 'Fragrance',
    stock: 62,
    benefits: ['Warm scent', 'Sophisticated', 'Evening wear'],
    howToUse: 'Apply to pulse points for all-day fragrance.',
    rating: 4.9,
    numReviews: 156
  },
  {
    name: 'Citrus Zest',
    description: 'Energizing citrus fragrance with grapefruit and orange.',
    price: 49.99,
    category: 'Fragrance',
    stock: 82,
    benefits: ['Energizing', 'Uplifting', 'Perfect for day'],
    howToUse: 'Spray in the morning for an energizing start.',
    rating: 4.7,
    numReviews: 95
  },
  {
    name: 'Floral Essence',
    description: 'Romantic floral fragrance with rose and jasmine.',
    price: 56.99,
    category: 'Fragrance',
    stock: 71,
    benefits: ['Romantic', 'Feminine', 'Long-lasting'],
    howToUse: 'Perfect for special occasions, spray on pulse points.',
    rating: 4.8,
    numReviews: 134
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log('✓ MongoDB connected');

    // Clear existing data
    await Product.deleteMany();
    console.log('✓ Existing products removed');

    // Insert sample products
    await Product.insertMany(products);
    console.log(`✓ ${products.length} products added successfully`);

    // Create a sample admin/employee user
    const adminExists = await User.findOne({ email: 'admin@floralis.com' });
    if (!adminExists) {
      await User.create({
        username: 'admin',
        email: 'admin@floralis.com',
        password: 'admin123',
        fullName: 'Admin User',
        role: 'admin'
      });
      console.log('✓ Admin user created (username: admin, password: admin123)');
    }

    console.log('\n✓ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
