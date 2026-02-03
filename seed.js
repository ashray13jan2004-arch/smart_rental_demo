const db = require('./db');
const bcrypt = require('bcryptjs');

// Clear existing data (optional - comment out if you want to keep data)
db.exec('DELETE FROM listings');
db.exec('DELETE FROM users');

// Demo users
const users = [
  // Tenants
  {
    email: 'student1@demo.com',
    password: 'student123',
    name: 'Rahul Sharma',
    role: 'tenant',
    preferred_area: 'Sitabuldi',
    phone: null,
  },
  {
    email: 'student2@demo.com',
    password: 'student123',
    name: 'Priya Patel',
    role: 'tenant',
    preferred_area: 'Dharampeth',
    phone: null,
  },
  // Owners
  {
    email: 'owner1@demo.com',
    password: 'owner123',
    name: 'Rajesh Kumar',
    role: 'owner',
    preferred_area: null,
    phone: '+91 98765 43210',
  },
  {
    email: 'owner2@demo.com',
    password: 'owner123',
    name: 'Sunita Deshmukh',
    role: 'owner',
    preferred_area: null,
    phone: '+91 98765 43211',
  },
];

const userIds = {};
for (const u of users) {
  const hash = bcrypt.hashSync(u.password, 10);
  const stmt = db.prepare(
    'INSERT INTO users (email, password_hash, name, role, preferred_area, phone) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const result = stmt.run(u.email, hash, u.name, u.role, u.preferred_area, u.phone);
  userIds[u.email] = result.lastInsertRowid;
}

// Demo listings (Nagpur locations)
const listings = [
  {
    owner_id: userIds['owner1@demo.com'],
    title: 'Cozy Boys PG near VNIT',
    address: 'Plot 45, Near VNIT Gate, Sitabuldi',
    area: 'Sitabuldi',
    city: 'Nagpur',
    property_type: 'PG',
    gender_preference: 'Boys',
    rent: 4500,
    description: 'Well-maintained PG with AC rooms, WiFi, and home-cooked meals. Near VNIT campus. Perfect for students.',
    image_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
  },
  {
    owner_id: userIds['owner1@demo.com'],
    title: 'Girls Hostel - Safe & Secure',
    address: 'Building 12, Dharampeth Main Road',
    area: 'Dharampeth',
    city: 'Nagpur',
    property_type: 'Hostel',
    gender_preference: 'Girls',
    rent: 5500,
    description: 'Secure girls hostel with 24/7 security, CCTV, mess facility, and study room. Close to colleges.',
    image_url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
  },
  {
    owner_id: userIds['owner2@demo.com'],
    title: 'Furnished Room for Boys',
    address: 'Flat 302, Shankar Nagar',
    area: 'Shankar Nagar',
    city: 'Nagpur',
    property_type: 'Room',
    gender_preference: 'Boys',
    rent: 6000,
    description: 'Fully furnished single room with attached bathroom. Shared kitchen. Near bus stop.',
    image_url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
  },
  {
    owner_id: userIds['owner2@demo.com'],
    title: '2BHK Flat - Sitabuldi',
    address: 'Apartment 5B, Sitabuldi Main Road',
    area: 'Sitabuldi',
    city: 'Nagpur',
    property_type: 'Flat',
    gender_preference: 'Any',
    rent: 12000,
    description: 'Spacious 2BHK flat with balcony, parking, and power backup. Near railway station.',
    image_url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800',
  },
  {
    owner_id: userIds['owner1@demo.com'],
    title: 'Boys PG - Dharampeth',
    address: 'Room 15, Dharampeth Colony',
    area: 'Dharampeth',
    city: 'Nagpur',
    property_type: 'PG',
    gender_preference: 'Boys',
    rent: 5000,
    description: 'Clean PG accommodation with WiFi, laundry, and breakfast included. Walking distance to market.',
    image_url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
  },
  {
    owner_id: userIds['owner2@demo.com'],
    title: 'Girls PG - Wardha Road',
    address: 'Building A, Wardha Road',
    area: 'Wardha Road',
    city: 'Nagpur',
    property_type: 'PG',
    gender_preference: 'Girls',
    rent: 4800,
    description: 'Safe girls PG with home-like environment, home-cooked meals, and study area.',
    image_url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
  },
  {
    owner_id: userIds['owner1@demo.com'],
    title: '1BHK Flat - Shankar Nagar',
    address: 'Flat 201, Shankar Nagar',
    area: 'Shankar Nagar',
    city: 'Nagpur',
    property_type: 'Flat',
    gender_preference: 'Any',
    rent: 10000,
    description: 'Compact 1BHK flat, fully furnished, with parking. Good for bachelors or couples.',
    image_url: 'https://images.unsplash.com/photo-1560448075-cbc16bf4e335?w=800',
  },
  {
    owner_id: userIds['owner2@demo.com'],
    title: 'Boys Hostel - Near College',
    address: 'Hostel Block 3, Sitabuldi',
    area: 'Sitabuldi',
    city: 'Nagpur',
    property_type: 'Hostel',
    gender_preference: 'Boys',
    rent: 4200,
    description: 'Boys hostel with mess, WiFi, and common room. Ideal for college students.',
    image_url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800',
  },
  {
    owner_id: userIds['owner1@demo.com'],
    title: 'Shared Room for Girls',
    address: 'Room 8, Dharampeth',
    area: 'Dharampeth',
    city: 'Nagpur',
    property_type: 'Room',
    gender_preference: 'Girls',
    rent: 3500,
    description: 'Shared room (2 girls) with attached bathroom. Shared kitchen and living area.',
    image_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
  },
  {
    owner_id: userIds['owner2@demo.com'],
    title: 'Premium Boys PG - AC Rooms',
    address: 'Luxury PG, Shankar Nagar',
    area: 'Shankar Nagar',
    city: 'Nagpur',
    property_type: 'PG',
    gender_preference: 'Boys',
    rent: 7000,
    description: 'Premium PG with AC rooms, gym access, WiFi, and quality meals. Best facilities.',
    image_url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
  },
  {
    owner_id: userIds['owner1@demo.com'],
    title: 'Girls Hostel - Wardha Road',
    address: 'Girls Hostel, Wardha Road',
    area: 'Wardha Road',
    city: 'Nagpur',
    property_type: 'Hostel',
    gender_preference: 'Girls',
    rent: 5200,
    description: 'Well-maintained girls hostel with security, mess, and study facilities.',
    image_url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
  },
  {
    owner_id: userIds['owner2@demo.com'],
    title: '3BHK Flat - Dharampeth',
    address: 'Apartment 3C, Dharampeth',
    area: 'Dharampeth',
    city: 'Nagpur',
    property_type: 'Flat',
    gender_preference: 'Any',
    rent: 18000,
    description: 'Large 3BHK flat, semi-furnished, with parking and power backup. Great for sharing.',
    image_url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800',
  },
];

for (const l of listings) {
  const stmt = db.prepare(
    'INSERT INTO listings (owner_id, title, address, area, city, property_type, gender_preference, rent, description, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  );
  stmt.run(
    l.owner_id,
    l.title,
    l.address,
    l.area,
    l.city,
    l.property_type,
    l.gender_preference,
    l.rent,
    l.description,
    l.image_url
  );
}

console.log('✅ Seed data added successfully!');
console.log('\nDemo Credentials:');
console.log('Tenants:');
console.log('  student1@demo.com / student123');
console.log('  student2@demo.com / student123');
console.log('Owners:');
console.log('  owner1@demo.com / owner123');
console.log('  owner2@demo.com / owner123');
console.log('\nTotal listings:', listings.length);
