import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Property from '@/lib/models/Property';
import Inquiry from '@/lib/models/Inquiry';
import Testimonial from '@/lib/models/Testimonial';
import BlogPost from '@/lib/models/BlogPost';
import Subscriber from '@/lib/models/Subscriber';
import { v4 as uuidv4 } from 'uuid';
import { calculatePropertyMatch, calculateLeadScore } from '@/lib/utils/aiMatcher';

// Helper function to handle CORS
function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

// OPTIONS handler for CORS
export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders() });
}

// GET handler
export async function GET(request, { params }) {
  try {
    await connectDB();
    const { pathname } = new URL(request.url);
    const path = pathname.replace('/api/', '');

    // Properties endpoints
    if (path === 'properties' || path === 'properties/') {
      const { searchParams } = new URL(request.url);
      const page = parseInt(searchParams.get('page') || '1');
      const limit = parseInt(searchParams.get('limit') || '12');
      const skip = (page - 1) * limit;

      // Filters
      const filters = {};
      if (searchParams.get('type')) filters.propertyType = searchParams.get('type');
      if (searchParams.get('status')) filters.status = searchParams.get('status');
      if (searchParams.get('location')) filters.locationArea = searchParams.get('location');
      if (searchParams.get('minPrice')) filters.price = { ...filters.price, $gte: parseFloat(searchParams.get('minPrice')) };
      if (searchParams.get('maxPrice')) filters.price = { ...filters.price, $lte: parseFloat(searchParams.get('maxPrice')) };
      if (searchParams.get('bedrooms')) filters.bedrooms = parseInt(searchParams.get('bedrooms'));

      const properties = await Property.find(filters)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);
      
      const total = await Property.countDocuments(filters);

      return NextResponse.json({
        properties,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }, { headers: corsHeaders() });
    }

    if (path === 'properties/featured') {
      const properties = await Property.find({ featured: true }).limit(8);
      return NextResponse.json({ properties }, { headers: corsHeaders() });
    }

    if (path.startsWith('properties/')) {
      const slug = path.split('/')[1];
      const property = await Property.findOne({ slug });
      
      if (!property) {
        return NextResponse.json({ error: 'Property not found' }, { status: 404, headers: corsHeaders() });
      }

      // Increment views
      property.viewsCount += 1;
      await property.save();

      return NextResponse.json({ property }, { headers: corsHeaders() });
    }

    // Testimonials
    if (path === 'testimonials' || path === 'testimonials/') {
      const testimonials = await Testimonial.find({ approved: true }).sort({ createdAt: -1 });
      return NextResponse.json({ testimonials }, { headers: corsHeaders() });
    }

    // Blog posts
    if (path === 'blog' || path === 'blog/') {
      const posts = await BlogPost.find({ status: 'PUBLISHED' }).sort({ publishedAt: -1 }).limit(10);
      return NextResponse.json({ posts }, { headers: corsHeaders() });
    }

    if (path.startsWith('blog/')) {
      const slug = path.split('/')[1];
      const post = await BlogPost.findOne({ slug, status: 'PUBLISHED' });
      
      if (!post) {
        return NextResponse.json({ error: 'Post not found' }, { status: 404, headers: corsHeaders() });
      }

      return NextResponse.json({ post }, { headers: corsHeaders() });
    }

    // Inquiries (admin only for now)
    if (path === 'admin/inquiries' || path === 'admin/inquiries/') {
      const inquiries = await Inquiry.find().sort({ createdAt: -1 }).limit(50);
      return NextResponse.json({ inquiries }, { headers: corsHeaders() });
    }

    // Dashboard stats
    if (path === 'admin/stats' || path === 'admin/stats/') {
      const propertyCount = await Property.countDocuments();
      const inquiryCount = await Inquiry.countDocuments({ status: 'NEW' });
      const testimonialCount = await Testimonial.countDocuments();
      
      return NextResponse.json({
        stats: {
          properties: propertyCount,
          activeInquiries: inquiryCount,
          testimonials: testimonialCount
        }
      }, { headers: corsHeaders() });
    }

    // Filter options
    if (path === 'filters/options' || path === 'filters/options/') {
      const locations = await Property.distinct('locationArea');
      const types = await Property.distinct('propertyType');
      
      return NextResponse.json({
        locations,
        types
      }, { headers: corsHeaders() });
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404, headers: corsHeaders() });
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500, headers: corsHeaders() });
  }
}

// POST handler
export async function POST(request, { params }) {
  try {
    await connectDB();
    const { pathname } = new URL(request.url);
    const path = pathname.replace('/api/', '');
    const body = await request.json();

    // Contact/Inquiry submission
    if (path === 'contact' || path === 'contact/' || path === 'inquiries' || path === 'inquiries/') {
      const inquiryData = {
        id: uuidv4(),
        name: body.name,
        email: body.email,
        phone: body.phone || '',
        message: body.message || '',
        inquiryType: body.inquiryType || 'GENERAL',
        propertyId: body.propertyId || '',
        propertyTitle: body.propertyTitle || '',
        budget: body.budget || '',
        timeline: body.timeline || '',
        preferences: body.preferences || {},
        leadScore: 0
      };

      // Calculate lead score
      inquiryData.leadScore = calculateLeadScore(inquiryData);

      const inquiry = new Inquiry(inquiryData);
      await inquiry.save();

      return NextResponse.json({ 
        success: true, 
        inquiry,
        message: 'Thank you! Ali will contact you within 2 hours.' 
      }, { headers: corsHeaders() });
    }

    // AI Property Matching
    if (path === 'search/ai-match' || path === 'search/ai-match/') {
      const { budget, locations, propertyTypes, investmentGoal, timeline, bedrooms } = body;

      const userPreferences = {
        budget,
        locations,
        propertyTypes,
        investmentGoal,
        timeline,
        bedrooms
      };

      // Get all available properties
      const allProperties = await Property.find({ status: { $in: ['AVAILABLE', 'OFF_PLAN'] } });

      // Calculate match scores
      const matches = allProperties
        .map(property => calculatePropertyMatch(userPreferences, property.toObject()))
        .sort((a, b) => b.score - a.score)
        .slice(0, 10); // Top 10 matches

      return NextResponse.json({ matches }, { headers: corsHeaders() });
    }

    // Newsletter subscription
    if (path === 'newsletter/subscribe' || path === 'newsletter/subscribe/') {
      const subscriber = new Subscriber({
        id: uuidv4(),
        email: body.email,
        name: body.name || ''
      });
      await subscriber.save();

      return NextResponse.json({ 
        success: true,
        message: 'Successfully subscribed to newsletter!' 
      }, { headers: corsHeaders() });
    }

    // Admin: Create property
    if (path === 'admin/properties' || path === 'admin/properties/') {
      const propertyData = {
        id: uuidv4(),
        slug: body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        ...body
      };

      const property = new Property(propertyData);
      await property.save();

      return NextResponse.json({ success: true, property }, { headers: corsHeaders() });
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404, headers: corsHeaders() });
  } catch (error) {
    console.error('POST Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500, headers: corsHeaders() });
  }
}

// PUT handler
export async function PUT(request, { params }) {
  try {
    await connectDB();
    const { pathname } = new URL(request.url);
    const path = pathname.replace('/api/', '');
    const body = await request.json();

    // Update inquiry status
    if (path.startsWith('admin/inquiries/')) {
      const id = path.split('/')[2];
      const inquiry = await Inquiry.findOneAndUpdate(
        { id },
        { $set: body },
        { new: true }
      );

      return NextResponse.json({ success: true, inquiry }, { headers: corsHeaders() });
    }

    // Update property
    if (path.startsWith('admin/properties/')) {
      const id = path.split('/')[2];
      const property = await Property.findOneAndUpdate(
        { id },
        { $set: { ...body, updatedAt: new Date() } },
        { new: true }
      );

      return NextResponse.json({ success: true, property }, { headers: corsHeaders() });
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404, headers: corsHeaders() });
  } catch (error) {
    console.error('PUT Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500, headers: corsHeaders() });
  }
}

// DELETE handler
export async function DELETE(request, { params }) {
  try {
    await connectDB();
    const { pathname } = new URL(request.url);
    const path = pathname.replace('/api/', '');

    // Delete property
    if (path.startsWith('admin/properties/')) {
      const id = path.split('/')[2];
      await Property.findOneAndDelete({ id });

      return NextResponse.json({ success: true }, { headers: corsHeaders() });
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404, headers: corsHeaders() });
  } catch (error) {
    console.error('DELETE Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500, headers: corsHeaders() });
  }
}
