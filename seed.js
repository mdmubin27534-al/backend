/**
 * seed.js — Run once to populate MongoDB with your existing categories
 * Usage: node seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Gallery = require('./models/Gallery');
const User = require('./models/User');

const categories = [
  {
    name: "Wildlife",
    cover: "img/cover/coverW.jpg",
    order: 1,
    images: [
      "img/wild/wild1.jpg", "img/wild/wild2.jpg", "img/wild/wild3.jpg",
      "img/wild/wild4.jpg", "img/wild/wild5.jpg", "img/wild/wild6.jpg",
      "img/wild/wild7.jpg", "img/wild/wild8.jpg", "img/wild/wild9.jpg",
      "img/wild/wild11.jpg", "img/wild/wild12.jpg", "img/wild/wild13.jpg"
    ]
  },
  {
    name: "Portrait",
    cover: "img/cover/coverP.jpg",
    order: 2,
    images: [
      "img/potrait/potrait1.jpg", "img/potrait/potrait2.jpg",
      "img/potrait/potrait3.jpg", "img/potrait/potrait4.jpg",
      "img/potrait/potrait5.jpg", "img/potrait/potrait6.jpg",
      "img/potrait/potrait7.jpg", "img/potrait/potrait8.jpg"
    ]
  },
  {
    name: "Vintage",
    cover: "img/cover/coverV (1).jpg",
    order: 3,
    images: [
      "img/vintage/vintage1.jpg", "img/vintage/vintage2.jpg",
      "img/vintage/vintage3.jpg", "img/vintage/vintage4.jpg",
      "img/vintage/vintage5.jpg", "img/vintage/vintage6.jpg",
      "img/vintage/vintage7.jpg", "img/vintage/vintage8.jpg"
    ]
  },
  {
    name: "Nature",
    cover: "img/cover/coverN.jpg",
    order: 4,
    images: [
      "img/nature/nature1 (1).jpg", "img/nature/nature1 (2).jpg",
      "img/nature/nature1 (3).jpg", "img/nature/nature1 (4).jpg",
      "img/nature/nature1 (5).jpg", "img/nature/nature1 (6).jpg",
      "img/nature/nature1 (7).jpg", "img/nature/nature1 (8).jpg"
    ]
  }
];

// Default admin account
const adminUser = {
  name: 'Admin',
  email: 'admin@gmail.com',
  password: 'Admin@123',  // ⚠️ Change this after first login!
  role: 'admin'
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Seed gallery categories
    await Gallery.deleteMany({});
    await Gallery.insertMany(categories);
    console.log(`✅ Seeded ${categories.length} gallery categories`);

    // Seed admin user (skip if already exists)
    const existing = await User.findOne({ email: adminUser.email });
    if (!existing) {
      await User.create(adminUser);
      console.log(`✅ Admin user created: ${adminUser.email}`);
      console.log(`   ⚠️  Default password: Admin@123 — CHANGE IT after login!`);
    } else {
      console.log(`ℹ️  Admin user already exists, skipping`);
    }

    console.log('\n🎉 Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}

seed();
