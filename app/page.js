'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, Phone, Mail, MapPin, Star, TrendingUp, 
  Calculator, Search, Filter, Bed, Bath, Maximize, 
  Heart, Share2, ChevronRight, ChevronLeft,
  MessageCircle, Instagram, Send, Award, Users,
  Home, ArrowRight, CheckCircle2, DollarSign,
  Calendar, Clock, ShieldCheck, BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function HomePage() {
  const [properties, setProperties] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [aiMatcherStep, setAiMatcherStep] = useState(0);
  const [showMatches, setShowMatches] = useState(false);
  const [matches, setMatches] = useState([]);
  const [aiFormData, setAiFormData] = useState({
    budget: '1000000-3000000',
    locations: [],
    propertyTypes: [],
    investmentGoal: 'personal',
    timeline: '3-6 months',
    bedrooms: null
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [propsRes, testsRes, blogRes] = await Promise.all([
        fetch('/api/properties/featured'),
        fetch('/api/testimonials'),
        fetch('/api/blog')
      ]);

      const propsData = await propsRes.json();
      const testsData = await testsRes.json();
      const blogData = await blogRes.json();

      setProperties(propsData.properties || []);
      setTestimonials(testsData.testimonials || []);
      setBlogPosts(blogData.posts || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleAIMatch = async () => {
    try {
      const response = await fetch('/api/search/ai-match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(aiFormData)
      });
      const data = await response.json();
      setMatches(data.matches || []);
      setShowMatches(true);
    } catch (error) {
      console.error('Error matching properties:', error);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      message: formData.get('message'),
      inquiryType: 'GENERAL'
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (result.success) {
        alert('Thank you! Ali will contact you within 2 hours.');
        e.target.reset();
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-[rgb(212,175,55)]" />
              <div>
                <h1 className="text-xl font-bold text-[rgb(10,24,40)]">ALI MEMON</h1>
                <p className="text-xs text-gray-600">RERA License: 57476</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#properties" className="text-gray-700 hover:text-[rgb(212,175,55)] transition">Properties</a>
              <a href="#about" className="text-gray-700 hover:text-[rgb(212,175,55)] transition">About</a>
              <a href="#services" className="text-gray-700 hover:text-[rgb(212,175,55)] transition">Services</a>
              <a href="#contact" className="text-gray-700 hover:text-[rgb(212,175,55)] transition">Contact</a>
              <Button 
                className="bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)]"
                onClick={() => window.open('https://wa.me/971563870124', '_blank')}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Trust Bar */}
      <div className="fixed top-20 w-full z-40 bg-[rgb(10,24,40)] text-white py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <Award className="h-4 w-4 text-[rgb(212,175,55)]" />
              <span>Top 1% Dubai Realtors</span>
            </div>
            <div className="flex items-center space-x-2">
              <ShieldCheck className="h-4 w-4 text-[rgb(212,175,55)]" />
              <span>100% RERA Score</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-[rgb(212,175,55)]" />
              <span>AED 500M+ Closed</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="h-4 w-4 text-[rgb(212,175,55)]" />
              <span>4.9/5 (247 Reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative h-screen mt-28 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1512453979798-5ea266f8880c)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
              ALI MEMON
            </h1>
            <p className="text-2xl md:text-3xl text-[rgb(212,175,55)] mb-2">
              Luxury Real Estate Advisor
            </p>
            <p className="text-lg text-white/80 mb-8">
              RERA License: 57476 | Springfield Properties
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 max-w-4xl mx-auto">
              Your Gateway to Dubai's Most Exclusive Properties
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button 
                size="lg" 
                className="bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)] px-8 py-6 text-lg"
                onClick={() => document.getElementById('properties').scrollIntoView({ behavior: 'smooth' })}
              >
                View 300+ Properties
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 backdrop-blur border-white text-white hover:bg-white hover:text-[rgb(10,24,40)] px-8 py-6 text-lg"
                onClick={() => window.open('https://wa.me/971563870124', '_blank')}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Me
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="h-8 w-8 text-white rotate-90" />
        </div>
      </section>

      {/* AI Property Matcher */}
      <section className="py-20 bg-gradient-to-br from-[rgb(232,244,248)] to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-[rgb(212,175,55)] text-[rgb(10,24,40)]">
              AI-Powered Technology
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-[rgb(10,24,40)] mb-4">
              Find Your Perfect Property in 60 Seconds
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI algorithm analyzes your preferences and matches you with properties that fit your exact criteria
            </p>
          </motion.div>

          <Card className="luxury-shadow border-0">
            <CardContent className="p-8">
              {!showMatches ? (
                <div className="space-y-8">
                  {/* Step 1: Budget */}
                  {aiMatcherStep === 0 && (
                    <div className="space-y-6">
                      <h3 className="text-2xl font-bold text-[rgb(10,24,40)]">What's your budget range?</h3>
                      <Select onValueChange={(value) => setAiFormData({...aiFormData, budget: value})}>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="500000-1000000">AED 500K - 1M</SelectItem>
                          <SelectItem value="1000000-3000000">AED 1M - 3M</SelectItem>
                          <SelectItem value="3000000-5000000">AED 3M - 5M</SelectItem>
                          <SelectItem value="5000000-10000000">AED 5M - 10M</SelectItem>
                          <SelectItem value="10000000-50000000">AED 10M+</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button 
                        className="w-full bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)]"
                        onClick={() => setAiMatcherStep(1)}
                      >
                        Next Step
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {/* Step 2: Property Types */}
                  {aiMatcherStep === 1 && (
                    <div className="space-y-6">
                      <Button 
                        variant="ghost" 
                        onClick={() => setAiMatcherStep(0)}
                        className="mb-4"
                      >
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <h3 className="text-2xl font-bold text-[rgb(10,24,40)]">What type of property?</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {['VILLA', 'TOWNHOUSE', 'APARTMENT', 'PENTHOUSE', 'STUDIO'].map((type) => (
                          <Card
                            key={type}
                            className={`cursor-pointer transition-all hover:scale-105 ${
                              aiFormData.propertyTypes.includes(type) 
                                ? 'border-[rgb(212,175,55)] bg-[rgb(212,175,55)]/10' 
                                : 'border-gray-200'
                            }`}
                            onClick={() => {
                              const types = aiFormData.propertyTypes.includes(type)
                                ? aiFormData.propertyTypes.filter(t => t !== type)
                                : [...aiFormData.propertyTypes, type];
                              setAiFormData({...aiFormData, propertyTypes: types});
                            }}
                          >
                            <CardContent className="p-6 text-center">
                              <Home className="h-8 w-8 mx-auto mb-2 text-[rgb(212,175,55)]" />
                              <p className="font-semibold">{type}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      <Button 
                        className="w-full bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)]"
                        onClick={() => setAiMatcherStep(2)}
                      >
                        Next Step
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {/* Step 3: Locations */}
                  {aiMatcherStep === 2 && (
                    <div className="space-y-6">
                      <Button 
                        variant="ghost" 
                        onClick={() => setAiMatcherStep(1)}
                        className="mb-4"
                      >
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <h3 className="text-2xl font-bold text-[rgb(10,24,40)]">Preferred locations?</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {['Downtown Dubai', 'Dubai Marina', 'Palm Jumeirah', 'Business Bay', 'JBR', 'Arabian Ranches', 'Dubai Hills'].map((location) => (
                          <Card
                            key={location}
                            className={`cursor-pointer transition-all hover:scale-105 ${
                              aiFormData.locations.includes(location) 
                                ? 'border-[rgb(212,175,55)] bg-[rgb(212,175,55)]/10' 
                                : 'border-gray-200'
                            }`}
                            onClick={() => {
                              const locs = aiFormData.locations.includes(location)
                                ? aiFormData.locations.filter(l => l !== location)
                                : [...aiFormData.locations, location];
                              setAiFormData({...aiFormData, locations: locs});
                            }}
                          >
                            <CardContent className="p-6 text-center">
                              <MapPin className="h-8 w-8 mx-auto mb-2 text-[rgb(212,175,55)]" />
                              <p className="font-semibold text-sm">{location}</p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      <Button 
                        className="w-full bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)]"
                        onClick={() => setAiMatcherStep(3)}
                      >
                        Next Step
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  )}

                  {/* Step 4: Investment Goal & Timeline */}
                  {aiMatcherStep === 3 && (
                    <div className="space-y-6">
                      <Button 
                        variant="ghost" 
                        onClick={() => setAiMatcherStep(2)}
                        className="mb-4"
                      >
                        <ChevronLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-[rgb(10,24,40)]">Investment goal?</h3>
                        <RadioGroup 
                          value={aiFormData.investmentGoal}
                          onValueChange={(value) => setAiFormData({...aiFormData, investmentGoal: value})}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="personal" id="personal" />
                            <Label htmlFor="personal">Personal Use</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="investment" id="investment" />
                            <Label htmlFor="investment">Investment/Rental Income</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="both" id="both" />
                            <Label htmlFor="both">Both</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-[rgb(10,24,40)]">Timeline to purchase?</h3>
                        <Select 
                          value={aiFormData.timeline}
                          onValueChange={(value) => setAiFormData({...aiFormData, timeline: value})}
                        >
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0-3 months">0-3 months (Immediate)</SelectItem>
                            <SelectItem value="3-6 months">3-6 months</SelectItem>
                            <SelectItem value="6-12 months">6-12 months</SelectItem>
                            <SelectItem value="12+ months">12+ months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button 
                        className="w-full bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)]"
                        onClick={handleAIMatch}
                      >
                        <Search className="mr-2 h-4 w-4" />
                        Find My Perfect Match
                      </Button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-[rgb(10,24,40)]">
                      Your Top Matches ({matches.length})
                    </h3>
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setShowMatches(false);
                        setAiMatcherStep(0);
                      }}
                    >
                      Start New Search
                    </Button>
                  </div>

                  <div className="grid gap-6">
                    {matches.slice(0, 5).map((match, index) => (
                      <Card key={index} className="border-2 border-[rgb(212,175,55)]">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <Badge className="mb-2 bg-[rgb(212,175,55)] text-[rgb(10,24,40)]">
                                {match.score}% Match
                              </Badge>
                              <h4 className="text-xl font-bold">{match.property.title}</h4>
                              <p className="text-gray-600">{match.property.locationArea}</p>
                            </div>
                            <p className="text-2xl font-bold text-[rgb(212,175,55)]">
                              AED {(match.property.price / 1000000).toFixed(2)}M
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Bed className="h-4 w-4 mr-1" />
                              {match.property.bedrooms}
                            </div>
                            <div className="flex items-center">
                              <Bath className="h-4 w-4 mr-1" />
                              {match.property.bathrooms}
                            </div>
                            <div className="flex items-center">
                              <Maximize className="h-4 w-4 mr-1" />
                              {match.property.areaSqft} sqft
                            </div>
                            {match.property.rentalYield && (
                              <Badge variant="secondary">
                                ROI: {match.property.rentalYield}%
                              </Badge>
                            )}
                          </div>

                          <div className="mb-4">
                            <p className="text-sm font-semibold mb-2 text-[rgb(10,24,40)]">Why this matches:</p>
                            <ul className="space-y-1">
                              {match.reasons.map((reason, i) => (
                                <li key={i} className="text-sm text-gray-600 flex items-start">
                                  <CheckCircle2 className="h-4 w-4 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                                  {reason}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex space-x-3">
                            <Button 
                              className="flex-1 bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)]"
                              onClick={() => window.open(`https://wa.me/971563870124?text=Hi Ali, I'm interested in ${match.property.title}`, '_blank')}
                            >
                              <MessageCircle className="mr-2 h-4 w-4" />
                              Contact Ali
                            </Button>
                            <Button variant="outline" className="flex-1">
                              View Details
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-[rgb(212,175,55)] text-[rgb(10,24,40)]">
              Featured Listings
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-[rgb(10,24,40)] mb-4">
              Exclusive Properties
            </h2>
            <p className="text-xl text-gray-600">
              Hand-picked selection of Dubai's finest real estate
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.slice(0, 6).map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 luxury-shadow">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={property.images?.[0]?.url || 'https://via.placeholder.com/400x300'}
                      alt={property.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 space-x-2">
                      {property.featured && (
                        <Badge className="bg-[rgb(212,175,55)] text-[rgb(10,24,40)]">Featured</Badge>
                      )}
                      {property.newListing && (
                        <Badge className="bg-green-600 text-white">New</Badge>
                      )}
                    </div>
                    <div className="absolute top-4 right-4 space-x-2">
                      <Button size="icon" variant="secondary" className="bg-white/90 hover:bg-white">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="secondary" className="bg-white/90 hover:bg-white">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <p className="text-3xl font-bold text-[rgb(212,175,55)] mb-2">
                        AED {(property.price / 1000000).toFixed(2)}M
                      </p>
                      <h3 className="text-xl font-bold text-[rgb(10,24,40)] mb-1">
                        {property.title}
                      </h3>
                      <p className="text-gray-600 flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {property.locationArea}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4 mb-4 text-gray-600">
                      <div className="flex items-center">
                        <Bed className="h-4 w-4 mr-1" />
                        <span>{property.bedrooms}</span>
                      </div>
                      <div className="flex items-center">
                        <Bath className="h-4 w-4 mr-1" />
                        <span>{property.bathrooms}</span>
                      </div>
                      <div className="flex items-center">
                        <Maximize className="h-4 w-4 mr-1" />
                        <span>{property.areaSqft} ft²</span>
                      </div>
                    </div>

                    {property.rentalYield && (
                      <div className="mb-4">
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          {property.rentalYield}% ROI
                        </Badge>
                      </div>
                    )}

                    <div className="flex space-x-3">
                      <Button 
                        className="flex-1 bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)]"
                        onClick={() => window.open(`https://wa.me/971563870124?text=Hi Ali, I'm interested in ${property.title}`, '_blank')}
                      >
                        Contact Ali
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg"
              className="bg-[rgb(10,24,40)] hover:bg-[rgb(26,26,26)] text-white"
            >
              View All Properties
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-[rgb(10,24,40)] to-[rgb(26,26,26)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-[rgb(212,175,55)] text-[rgb(10,24,40)]">
              Client Success Stories
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Clients Say
            </h2>
            <p className="text-xl text-gray-300">
              247+ Five-Star Reviews | 4.9/5 Rating
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/10 backdrop-blur border-white/20 h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-[rgb(212,175,55)] text-[rgb(212,175,55)]" />
                      ))}
                    </div>
                    <p className="text-white mb-6 italic">
                      "{testimonial.testimonial}"
                    </p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-[rgb(212,175,55)] flex items-center justify-center text-[rgb(10,24,40)] font-bold mr-3">
                        {testimonial.clientName.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white">{testimonial.clientName}</p>
                        <p className="text-sm text-gray-300">{testimonial.propertyType} Buyer</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex justify-center mb-4">
                <Instagram className="h-12 w-12 text-[rgb(212,175,55)]" />
              </div>
              <p className="text-4xl font-bold text-[rgb(10,24,40)] mb-2">12.4K+</p>
              <p className="text-gray-600">Instagram Followers</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex justify-center mb-4">
                <Send className="h-12 w-12 text-[rgb(212,175,55)]" />
              </div>
              <p className="text-4xl font-bold text-[rgb(10,24,40)] mb-2">2.3K+</p>
              <p className="text-gray-600">TikTok Followers</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex justify-center mb-4">
                <Users className="h-12 w-12 text-[rgb(212,175,55)]" />
              </div>
              <p className="text-4xl font-bold text-[rgb(10,24,40)] mb-2">500+</p>
              <p className="text-gray-600">Properties Sold</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="flex justify-center mb-4">
                <DollarSign className="h-12 w-12 text-[rgb(212,175,55)]" />
              </div>
              <p className="text-4xl font-bold text-[rgb(10,24,40)] mb-2">AED 500M+</p>
              <p className="text-gray-600">Total Sales Volume</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-[rgb(232,244,248)] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-[rgb(212,175,55)] text-[rgb(10,24,40)]">
              Get In Touch
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-[rgb(10,24,40)] mb-4">
              Let's Find Your Dream Property
            </h2>
            <p className="text-xl text-gray-600">
              Response time: Under 2 hours
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="luxury-shadow border-0">
              <CardContent className="p-8">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      required 
                      className="h-12" 
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      required 
                      className="h-12" 
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      required 
                      className="h-12" 
                      placeholder="+971 50 123 4567"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      rows={4}
                      placeholder="Tell me about your property requirements..."
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-[rgb(212,175,55)] hover:bg-[rgb(184,115,51)] text-[rgb(10,24,40)] h-12"
                  >
                    Send Message
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="luxury-shadow border-0">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[rgb(212,175,55)] p-3 rounded-full">
                      <Phone className="h-6 w-6 text-[rgb(10,24,40)]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[rgb(10,24,40)] mb-2">Phone</h3>
                      <p className="text-gray-600">+971 56 387 0124</p>
                      <p className="text-gray-600">+971 54 561 6583</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="luxury-shadow border-0">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[rgb(212,175,55)] p-3 rounded-full">
                      <Mail className="h-6 w-6 text-[rgb(10,24,40)]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[rgb(10,24,40)] mb-2">Email</h3>
                      <p className="text-gray-600">info@springfield-re.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="luxury-shadow border-0">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[rgb(212,175,55)] p-3 rounded-full">
                      <MapPin className="h-6 w-6 text-[rgb(10,24,40)]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[rgb(10,24,40)] mb-2">Office</h3>
                      <p className="text-gray-600">
                        Office 104-106, Bay Square Building 2<br />
                        Business Bay, Dubai, UAE
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="luxury-shadow border-0">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-green-600 p-3 rounded-full">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[rgb(10,24,40)] mb-2">WhatsApp</h3>
                      <Button 
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => window.open('https://wa.me/971563870124', '_blank')}
                      >
                        Chat on WhatsApp
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[rgb(10,24,40)] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Building2 className="h-8 w-8 text-[rgb(212,175,55)]" />
                <div>
                  <h3 className="text-xl font-bold">ALI MEMON</h3>
                  <p className="text-xs text-gray-400">RERA: 57476</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Your trusted luxury real estate advisor in Dubai
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#properties" className="hover:text-[rgb(212,175,55)]">Properties</a></li>
                <li><a href="#about" className="hover:text-[rgb(212,175,55)]">About</a></li>
                <li><a href="#services" className="hover:text-[rgb(212,175,55)]">Services</a></li>
                <li><a href="#contact" className="hover:text-[rgb(212,175,55)]">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Property Sales</li>
                <li>Investment Advisory</li>
                <li>Property Management</li>
                <li>Market Analysis</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="https://instagram.com/alimemon_realestate" target="_blank" rel="noopener noreferrer">
                  <Instagram className="h-6 w-6 text-[rgb(212,175,55)] hover:text-white transition" />
                </a>
                <a href="https://tiktok.com/@alimemon_realestate" target="_blank" rel="noopener noreferrer">
                  <Send className="h-6 w-6 text-[rgb(212,175,55)] hover:text-white transition" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 Ali Memon Real Estate. All rights reserved. | Springfield Properties | RERA License: 57476</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <Button
          size="lg"
          className="rounded-full w-16 h-16 bg-green-600 hover:bg-green-700 shadow-2xl"
          onClick={() => window.open('https://wa.me/971563870124?text=Hi Ali, I would like to inquire about Dubai properties', '_blank')}
        >
          <MessageCircle className="h-8 w-8 text-white" />
        </Button>
      </motion.div>
    </div>
  );
}
