import mongoose from 'mongoose';

const InquirySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  propertyId: { type: String },
  propertyTitle: { type: String },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  message: { type: String },
  inquiryType: { 
    type: String,
    enum: ['VIEWING_REQUEST', 'INFO_REQUEST', 'CONSULTATION', 'GENERAL', 'AI_MATCH'],
    default: 'GENERAL'
  },
  status: { 
    type: String,
    enum: ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'],
    default: 'NEW'
  },
  budget: { type: String },
  timeline: { type: String },
  preferences: { type: mongoose.Schema.Types.Mixed },
  leadScore: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

InquirySchema.index({ status: 1 });
InquirySchema.index({ createdAt: -1 });

export default mongoose.models.Inquiry || mongoose.model('Inquiry', InquirySchema);
