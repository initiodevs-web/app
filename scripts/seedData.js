// Seed initial data for Ali Memon Real Estate Website
import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'ali_memon_realestate';
const MONGODB_URI = `${MONGO_URL}/${DB_NAME}`;

// Property Schema
const PropertySchema = new mongoose.Schema({
  id: String,
  slug: String,
  title: String,
  description: String,
  propertyType: String,
  status: String,
  price: Number,
  bedrooms: Number,
  bathrooms: Number,
  areaSqft: Number,
  locationArea: String,
  locationCity: String,
  completionStatus: String,
  completionDate: Date,
  rentalYield: Number,
  developer: String,
  amenities: [String],
  images: Array,
  virtualTourUrl: String,
  floorPlanUrl: String,
  featured: Boolean,
  newListing: Boolean,
  viewsCount: Number,
  createdAt: Date,
  updatedAt: Date
});

const TestimonialSchema = new mongoose.Schema({
  id: String,
  clientName: String,
  clientPhoto: String,
  rating: Number,
  testimonial: String,
  propertyType: String,
  featured: Boolean,
  approved: Boolean,
  createdAt: Date
});

const BlogPostSchema = new mongoose.Schema({
  id: String,
  title: String,
  slug: String,
  excerpt: String,
  content: String,
  featuredImage: String,
  category: String,
  tags: [String],
  status: String,
  publishedAt: Date,
  viewsCount: Number,
  createdAt: Date,
  updatedAt: Date
});

async function seedData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const Property = mongoose.models.Property || mongoose.model('Property', PropertySchema);
    const Testimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);
    const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema);

    // Clear existing data
    await Property.deleteMany({});
    await Testimonial.deleteMany({});
    await BlogPost.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Sample Properties
    const properties = [
      {
        id: uuidv4(),
        slug: 'luxury-villa-downtown-dubai-4br',
        title: 'Luxury 4BR Villa in Downtown Dubai',
        description: 'Stunning 4-bedroom villa with private pool and garden in the heart of Downtown Dubai. Modern architecture with high-end finishes, smart home technology, and breathtaking views of Burj Khalifa.',
        propertyType: 'VILLA',
        status: 'AVAILABLE',
        price: 4850000,
        bedrooms: 4,
        bathrooms: 5,
        areaSqft: 4200,
        locationArea: 'Downtown Dubai',
        locationCity: 'Dubai',
        completionStatus: 'READY',
        rentalYield: 7.2,
        developer: 'Emaar Properties',
        amenities: ['Private Pool', 'Garden', 'Smart Home System', '2 Parking Spaces', 'Maid\'s Room', 'BBQ Area'],
        images: [
          { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811', isPrimary: true, displayOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1613977257365-aaae5a9817ff', isPrimary: false, displayOrder: 1 },
          { url: 'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4', isPrimary: false, displayOrder: 2 }
        ],
        featured: true,
        newListing: true,
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        slug: 'penthouse-dubai-marina-3br',
        title: 'Luxury Penthouse in Dubai Marina',
        description: 'Exclusive 3-bedroom penthouse with panoramic marina views. Floor-to-ceiling windows, private terrace, and access to world-class amenities including infinity pool and gym.',
        propertyType: 'PENTHOUSE',
        status: 'AVAILABLE',
        price: 6200000,
        bedrooms: 3,
        bathrooms: 4,
        areaSqft: 3800,
        locationArea: 'Dubai Marina',
        locationCity: 'Dubai',
        completionStatus: 'READY',
        rentalYield: 6.5,
        developer: 'Emaar Properties',
        amenities: ['Private Terrace', 'Infinity Pool', 'Gym', 'Concierge', 'Marina View', 'Smart Home'],
        images: [
          { url: 'https://images.unsplash.com/photo-1686056040370-b5e5c06c4273', isPrimary: true, displayOrder: 0 },
          { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2', isPrimary: false, displayOrder: 1 }
        ],
        featured: true,
        newListing: true,
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        slug: 'townhouse-arabian-ranches-3br',
        title: 'Spacious 3BR Townhouse - Arabian Ranches',
        description: 'Family-friendly townhouse in prestigious Arabian Ranches. Private garden, community pool, and close to international schools. Perfect for families seeking a quiet lifestyle.',
        propertyType: 'TOWNHOUSE',
        status: 'AVAILABLE',
        price: 2850000,
        bedrooms: 3,
        bathrooms: 4,
        areaSqft: 2400,
        locationArea: 'Arabian Ranches',
        locationCity: 'Dubai',
        completionStatus: 'READY',
        rentalYield: 5.8,
        developer: 'Emaar Properties',
        amenities: ['Private Garden', 'Community Pool', 'Playground', 'BBQ Area', '2 Parking'],
        images: [
          { url: 'https://images.unsplash.com/photo-1613977257365-aaae5a9817ff', isPrimary: true, displayOrder: 0 }
        ],
        featured: false,
        newListing: false,
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        slug: 'apartment-business-bay-2br',
        title: '2BR Luxury Apartment - Business Bay',
        description: 'Modern 2-bedroom apartment with stunning canal views. Prime location in Business Bay with easy access to Downtown Dubai and DIFC. High rental yield potential.',
        propertyType: 'APARTMENT',
        status: 'AVAILABLE',
        price: 1650000,
        bedrooms: 2,
        bathrooms: 2,
        areaSqft: 1400,
        locationArea: 'Business Bay',
        locationCity: 'Dubai',
        completionStatus: 'READY',
        rentalYield: 8.2,
        developer: 'Damac Properties',
        amenities: ['Canal View', 'Gym', 'Pool', 'Parking', 'Balcony'],
        images: [
          { url: 'https://images.unsplash.com/photo-1632743441209-8a09b8a37e25', isPrimary: true, displayOrder: 0 }
        ],
        featured: true,
        newListing: true,
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        slug: 'villa-palm-jumeirah-5br',
        title: '5BR Beachfront Villa - Palm Jumeirah',
        description: 'Exclusive beachfront villa on the iconic Palm Jumeirah. Direct beach access, private pool, and panoramic views of Dubai skyline. The epitome of luxury living.',
        propertyType: 'VILLA',
        status: 'AVAILABLE',
        price: 12500000,
        bedrooms: 5,
        bathrooms: 6,
        areaSqft: 8500,
        locationArea: 'Palm Jumeirah',
        locationCity: 'Dubai',
        completionStatus: 'READY',
        rentalYield: 4.5,
        developer: 'Nakheel',
        amenities: ['Beach Access', 'Private Pool', 'Cinema Room', 'Gym', 'Elevator', 'Staff Quarters'],
        images: [
          { url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811', isPrimary: true, displayOrder: 0 }
        ],
        featured: true,
        newListing: false,
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        slug: 'offplan-apartment-downtown-1br',
        title: 'Off-Plan 1BR Studio - Downtown Dubai',
        description: 'Investment opportunity in Downtown Dubai. Modern studio with flexible payment plan. Expected completion Q4 2026. Prime location near Dubai Mall.',
        propertyType: 'STUDIO',
        status: 'OFF_PLAN',
        price: 950000,
        bedrooms: 1,
        bathrooms: 1,
        areaSqft: 650,
        locationArea: 'Downtown Dubai',
        locationCity: 'Dubai',
        completionStatus: 'OFF_PLAN',
        completionDate: new Date('2026-12-31'),
        rentalYield: 9.5,
        developer: 'Emaar Properties',
        amenities: ['Pool', 'Gym', 'Retail Access', 'Metro Link'],
        images: [
          { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2', isPrimary: true, displayOrder: 0 }
        ],
        featured: false,
        newListing: true,
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        slug: 'apartment-jumeirah-beach-residence-2br',
        title: '2BR Apartment - JBR Beach Access',
        description: 'Beachfront living at its finest. 2-bedroom apartment in JBR with direct beach access. Fully furnished with modern amenities and stunning sea views.',
        propertyType: 'APARTMENT',
        status: 'AVAILABLE',
        price: 2350000,
        bedrooms: 2,
        bathrooms: 2,
        areaSqft: 1650,
        locationArea: 'JBR',
        locationCity: 'Dubai',
        completionStatus: 'READY',
        rentalYield: 7.0,
        developer: 'Dubai Properties',
        amenities: ['Beach Access', 'Sea View', 'Pool', 'Gym', 'Restaurants Below'],
        images: [
          { url: 'https://images.unsplash.com/photo-1632743441209-8a09b8a37e25', isPrimary: true, displayOrder: 0 }
        ],
        featured: true,
        newListing: false,
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        slug: 'villa-dubai-hills-4br',
        title: '4BR Contemporary Villa - Dubai Hills',
        description: 'Modern villa in the prestigious Dubai Hills Estate. Golf course views, spacious layout, and family-friendly community. Close to top schools and malls.',
        propertyType: 'VILLA',
        status: 'AVAILABLE',
        price: 5200000,
        bedrooms: 4,
        bathrooms: 5,
        areaSqft: 4800,
        locationArea: 'Dubai Hills',
        locationCity: 'Dubai',
        completionStatus: 'READY',
        rentalYield: 5.5,
        developer: 'Emaar Properties',
        amenities: ['Golf View', 'Private Pool', 'Garden', 'Maid Room', 'Study Room'],
        images: [
          { url: 'https://images.unsplash.com/photo-1613977257365-aaae5a9817ff', isPrimary: true, displayOrder: 0 }
        ],
        featured: false,
        newListing: false,
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await Property.insertMany(properties);
    console.log(`✅ Seeded ${properties.length} properties`);

    // Sample Testimonials
    const testimonials = [
      {
        id: uuidv4(),
        clientName: 'Sarah & James Thompson',
        clientPhoto: 'https://images.unsplash.com/photo-1758518727888-ffa196002e59',
        rating: 5,
        testimonial: 'Ali helped us find our dream villa in Downtown Dubai. His market knowledge and negotiation skills saved us AED 400K on our purchase. Highly professional!',
        propertyType: 'Villa',
        featured: true,
        approved: true,
        createdAt: new Date()
      },
      {
        id: uuidv4(),
        clientName: 'Mohammed Al-Rashid',
        clientPhoto: 'https://images.unsplash.com/photo-1758518727888-ffa196002e59',
        rating: 5,
        testimonial: 'Best real estate agent in Dubai! Ali understood my investment goals and found me 3 properties with 8%+ ROI. Already seeing great returns.',
        propertyType: 'Apartment',
        featured: true,
        approved: true,
        createdAt: new Date()
      },
      {
        id: uuidv4(),
        clientName: 'Emily Chen',
        clientPhoto: 'https://images.unsplash.com/photo-1758518727888-ffa196002e59',
        rating: 5,
        testimonial: 'Moved from Hong Kong and Ali made everything seamless. From property search to finalizing paperwork, he was there every step. 5 stars!',
        propertyType: 'Penthouse',
        featured: true,
        approved: true,
        createdAt: new Date()
      },
      {
        id: uuidv4(),
        clientName: 'Ahmed & Fatima Hassan',
        clientPhoto: 'https://images.unsplash.com/photo-1758518727888-ffa196002e59',
        rating: 5,
        testimonial: 'Ali found us the perfect family home in Arabian Ranches. Great communication, honest advice, and truly cares about his clients.',
        propertyType: 'Townhouse',
        featured: false,
        approved: true,
        createdAt: new Date()
      }
    ];

    await Testimonial.insertMany(testimonials);
    console.log(`✅ Seeded ${testimonials.length} testimonials`);

    // Sample Blog Posts
    const blogPosts = [
      {
        id: uuidv4(),
        title: 'Dubai Real Estate Investment Guide 2026',
        slug: 'dubai-investment-guide-2026',
        excerpt: 'Everything you need to know about investing in Dubai property in 2026. Market trends, best areas, and ROI expectations.',
        content: 'Full article content about Dubai real estate investment in 2026...',
        featuredImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
        category: 'Investment Guides',
        tags: ['investment', 'guide', '2026', 'dubai'],
        status: 'PUBLISHED',
        publishedAt: new Date(),
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        title: 'Top 5 Areas for Villa Buyers in Dubai',
        slug: 'top-5-villa-areas-dubai',
        excerpt: 'Discover the best neighborhoods for luxury villa purchases in Dubai. From Palm Jumeirah to Arabian Ranches.',
        content: 'Full article content about top villa areas...',
        featuredImage: 'https://images.unsplash.com/flagged/photo-1559717865-a99cac1c95d8',
        category: 'Area Spotlights',
        tags: ['villa', 'neighborhoods', 'luxury'],
        status: 'PUBLISHED',
        publishedAt: new Date(),
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: uuidv4(),
        title: 'Understanding Dubai Property Laws for Foreign Investors',
        slug: 'dubai-property-laws-foreign-investors',
        excerpt: 'A comprehensive guide to property ownership laws in Dubai for international buyers.',
        content: 'Full article content about property laws...',
        featuredImage: 'https://images.unsplash.com/flagged/photo-1559717201-fbb671ff56b7',
        category: 'Legal & Financial',
        tags: ['legal', 'foreign-investors', 'laws'],
        status: 'PUBLISHED',
        publishedAt: new Date(),
        viewsCount: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await BlogPost.insertMany(blogPosts);
    console.log(`✅ Seeded ${blogPosts.length} blog posts`);

    console.log('\n🎉 Data seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seedData();
