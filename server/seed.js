
import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';

await mongoose.connect(process.env.MONGODB_URI);

const products = [
  {
    name: 'Studio Headphones',
    price: 2499,
    category: 'Audio',
    description: 'Comfortable over-ear headphones for everyday listening.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Wireless Speaker',
    price: 1799,
    category: 'Audio',
    description: 'Compact wireless speaker for music at home or outdoors.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Premium Earbuds',
    price: 1299,
    category: 'Audio',
    description: 'Lightweight earbuds for everyday audio experiences.',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Urban Backpack',
    price: 1499,
    category: 'Lifestyle',
    description: 'A versatile backpack with a laptop compartment.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Travel Bottle',
    price: 699,
    category: 'Lifestyle',
    description: 'A reusable bottle for daily travel and outdoor activities.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Classic Sunglasses',
    price: 999,
    category: 'Lifestyle',
    description: 'A timeless accessory for your everyday look.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Minimal Desk Lamp',
    price: 899,
    category: 'Home',
    description: 'A compact lamp for a focused workspace.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Ceramic Coffee Mug',
    price: 499,
    category: 'Home',
    description: 'A simple ceramic mug for your everyday coffee.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Modern Lounge Chair',
    price: 4999,
    category: 'Home',
    description: 'A modern accent chair for a comfortable living space.',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Everyday Sneakers',
    price: 2199,
    category: 'Fashion',
    description: 'Casual sneakers designed for everyday styling.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Classic Wristwatch',
    price: 1899,
    category: 'Fashion',
    description: 'A minimal wristwatch with a timeless design.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Casual Hoodie',
    price: 1599,
    category: 'Fashion',
    description: 'A comfortable hoodie for relaxed everyday outfits.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Premium Notebook',
    price: 399,
    category: 'Workspace',
    description: 'A clean and minimal notebook for notes and ideas.',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Workspace Organizer',
    price: 799,
    category: 'Workspace',
    description: 'Keep your desk essentials organized and accessible.',
    image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Instant Camera',
    price: 3499,
    category: 'Lifestyle',
    description: 'Capture everyday moments with a classic camera style.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85'
  }
];

try {
  for (const product of products) {
    await Product.updateOne(
      { name: product.name },
      {
        $set: {
          ...product,
          active: true
        }
      },
      { upsert: true }
    );
  }

  console.log('15 sample products added or updated successfully!');
} catch (error) {
  console.error('Seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
