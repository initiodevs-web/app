import mongoose from 'mongoose';

const PropertySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  propertyType: { 
    type: String, 
    required: true,
    enum: ['VILLA', 'TOWNHOUSE', 'APARTMENT', 'PENTHOUSE', 'STUDIO', 'LAND']
  },
  status: { 
    type: String, 
    required: true,
    enum: ['AVAILABLE', 'UNDER_OFFER', 'SOLD', 'OFF_PLAN'],
    default: 'AVAILABLE'
  },
  price: { type: Number, required: true },
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  areaSqft: { type: Number },
  locationArea: { type: String, required: true },
  locationCity: { type: String, default: 'Dubai' },
  completionStatus: { 
    type: String,
    enum: ['READY', 'OFF_PLAN', 'UNDER_CONSTRUCTION'],
    default: 'READY'
  },
  completionDate: { type: Date },
  rentalYield: { type: Number },
  developer: { type: String },
  amenities: [String],
  images: [{
    url: String,
    thumbnailUrl: String,
    altText: String,
    displayOrder: { type: Number, default: 0 },
    isPrimary: { type: Boolean, default: false }
  }],
  virtualTourUrl: { type: String },
  floorPlanUrl: { type: String },
  featured: { type: Boolean, default: false },
  newListing: { type: Boolean, default: true },
  viewsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

PropertySchema.index({ slug: 1 });
PropertySchema.index({ propertyType: 1 });
PropertySchema.index({ status: 1 });
PropertySchema.index({ locationArea: 1 });
PropertySchema.index({ price: 1 });

export default mongoose.models.Property || mongoose.model('Property', PropertySchema);
