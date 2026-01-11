"use client";

import { useRef, use } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// Vehicle data with full details
const vehicleData: Record<string, any> = {
  "swift-dzire": {
    name: "Swift Dzire",
    type: "Sedan",
    tagline: "Compact Elegance",
    description: "The Maruti Swift Dzire is the perfect companion for couples and small families exploring the scenic mountain roads. Known for its fuel efficiency, compact design, and comfortable interiors, it navigates the winding Himalayan roads with ease while keeping your journey economical.",
    capacity: "4 Passengers",
    luggage: "2 Large Bags",
    pricePerDay: "₹2,500",
    pricePerKm: "₹12",
    minKmPerDay: "250 km",
    image: "/images/car rentals/swift dzire.png",
    transmission: "Manual",
    fuelType: "Petrol/CNG",
    acType: "Climate Control",
    features: [
      "Air Conditioning",
      "Music System with Bluetooth",
      "Comfortable Bucket Seats",
      "Power Windows",
      "Central Locking",
      "Fuel Efficient Engine",
      "USB Charging Ports",
      "First Aid Kit",
    ],
    idealFor: ["Couples", "Small Families", "Solo Travelers", "Budget Conscious"],
    specifications: {
      engine: "1.2L Petrol / CNG",
      mileage: "22-24 km/l",
      bootSpace: "378 L",
      groundClearance: "163 mm",
    },
  },
  "toyota-etios": {
    name: "Toyota Etios",
    type: "Sedan",
    tagline: "Reliable Comfort",
    description: "The Toyota Etios is renowned for its legendary reliability and spacious interiors. With a robust diesel engine and excellent ground clearance, it handles mountain terrains effortlessly while providing a comfortable ride for you and your family.",
    capacity: "4 Passengers",
    luggage: "3 Large Bags",
    pricePerDay: "₹2,800",
    pricePerKm: "₹14",
    minKmPerDay: "250 km",
    image: "/images/car rentals/etios.png",
    transmission: "Manual",
    fuelType: "Diesel",
    acType: "Climate Control",
    features: [
      "Air Conditioning",
      "Spacious Boot Space",
      "Diesel Engine",
      "Power Steering",
      "Central Locking",
      "Comfortable Ride Quality",
      "USB Charging Ports",
      "First Aid Kit",
    ],
    idealFor: ["Families", "Long Distance Travel", "Business Trips", "Airport Transfers"],
    specifications: {
      engine: "1.4L Diesel",
      mileage: "20-23 km/l",
      bootSpace: "595 L",
      groundClearance: "170 mm",
    },
  },
  "maruti-ertiga": {
    name: "Maruti Ertiga",
    type: "MUV",
    tagline: "Family Favorite",
    description: "The Maruti Ertiga strikes the perfect balance between space, comfort, and fuel efficiency. With seating for six, it's ideal for families who want to explore the mountains together without compromising on comfort or budget.",
    capacity: "6 Passengers",
    luggage: "3 Large Bags",
    pricePerDay: "₹3,500",
    pricePerKm: "₹16",
    minKmPerDay: "250 km",
    image: "/images/car rentals/ertiga.png",
    transmission: "Manual",
    fuelType: "Petrol/CNG",
    acType: "Dual Zone AC",
    features: [
      "Dual Zone Air Conditioning",
      "7-Seater Configuration",
      "Spacious Third Row",
      "Power Steering",
      "Rear AC Vents",
      "Fuel Efficient Engine",
      "USB Charging Ports",
      "First Aid Kit",
    ],
    idealFor: ["Families", "Group of Friends", "Comfortable Travel", "Budget MUV"],
    specifications: {
      engine: "1.5L Petrol / CNG",
      mileage: "17-19 km/l",
      bootSpace: "209 L (all seats up)",
      groundClearance: "185 mm",
    },
  },
  "toyota-innova": {
    name: "Toyota Innova",
    type: "MUV",
    tagline: "Road King",
    description: "The Toyota Innova is the legendary workhorse of Indian highways. With its powerful diesel engine, exceptional reliability, and high ground clearance, it's built to conquer the challenging mountain roads while keeping you comfortable throughout your Himalayan expedition.",
    capacity: "6 Passengers",
    luggage: "4 Large Bags",
    pricePerDay: "₹4,500",
    pricePerKm: "₹18",
    minKmPerDay: "250 km",
    image: "/images/car rentals/innova.png",
    transmission: "Manual",
    fuelType: "Diesel",
    acType: "Dual Zone AC",
    features: [
      "Powerful Diesel Engine",
      "High Ground Clearance",
      "Spacious Interiors",
      "Rear AC Vents",
      "Premium Sound System",
      "Ample Luggage Space",
      "USB Charging Ports",
      "First Aid Kit",
    ],
    idealFor: ["Large Families", "Long Expeditions", "Mountain Terrains", "Premium Comfort"],
    specifications: {
      engine: "2.4L Diesel",
      mileage: "14-16 km/l",
      bootSpace: "300 L",
      groundClearance: "178 mm",
    },
  },
  "innova-crysta": {
    name: "Innova Crysta",
    type: "Premium MUV",
    tagline: "Luxury Redefined",
    description: "The Innova Crysta represents the pinnacle of MUV luxury. With captain seats, superior suspension, automatic transmission, and premium interiors, it transforms your mountain journey into a first-class experience. Perfect for discerning travelers who refuse to compromise on comfort.",
    capacity: "6 Passengers",
    luggage: "4 Large Bags",
    pricePerDay: "₹5,500",
    pricePerKm: "₹22",
    minKmPerDay: "250 km",
    image: "/images/car rentals/innova crysta.png",
    transmission: "Automatic",
    fuelType: "Diesel",
    acType: "Automatic Climate Control",
    features: [
      "Captain Seats (2nd Row)",
      "Automatic Transmission",
      "Premium Leather Interiors",
      "Automatic Climate Control",
      "Premium JBL Sound System",
      "Ambient Lighting",
      "Multiple USB Charging Ports",
      "First Aid Kit",
      "Cruise Control",
    ],
    idealFor: ["VIP Travel", "Business Executives", "Honeymoon Couples", "Luxury Seekers"],
    specifications: {
      engine: "2.4L Diesel",
      mileage: "12-14 km/l",
      bootSpace: "300 L",
      groundClearance: "178 mm",
    },
  },
  "tempo-traveller": {
    name: "Tempo Traveller",
    type: "Van",
    tagline: "Group Explorer",
    description: "The Tempo Traveller is the ultimate choice for group travel. With pushback seats, ample standing room, and generous luggage space, it's designed for extended mountain journeys with friends, family, or corporate teams. Travel together, create memories together.",
    capacity: "12-17 Passengers",
    luggage: "15+ Bags",
    pricePerDay: "₹7,500",
    pricePerKm: "₹28",
    minKmPerDay: "250 km",
    image: "/images/car rentals/tempo traveller.png",
    transmission: "Manual",
    fuelType: "Diesel",
    acType: "Ducted AC",
    features: [
      "Pushback Reclining Seats",
      "Ducted Air Conditioning",
      "Ample Luggage Space",
      "Music System with Mic",
      "LED Interior Lighting",
      "Multiple Charging Points",
      "Ice Box / Cooler",
      "First Aid Kit",
      "GPS Tracking",
    ],
    idealFor: ["Large Groups", "Corporate Outings", "School Trips", "Wedding Parties"],
    specifications: {
      engine: "2.6L Diesel",
      mileage: "8-10 km/l",
      bootSpace: "Large Carrier",
      groundClearance: "200 mm",
    },
  },
};

// Get all vehicle slugs for static generation
const allVehicles = Object.keys(vehicleData);

export default function VehicleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const vehicle = vehicleData[resolvedParams.slug];

  const heroRef = useRef(null);
  const detailsRef = useRef(null);
  const featuresRef = useRef(null);
  const pricingRef = useRef(null);
  
  const heroInView = useInView(heroRef, { once: true });
  const detailsInView = useInView(detailsRef, { once: true, margin: "-100px" });
  const featuresInView = useInView(featuresRef, { once: true, margin: "-100px" });
  const pricingInView = useInView(pricingRef, { once: true, margin: "-100px" });

  if (!vehicle) {
    return (
      <main className="min-h-screen bg-off-white">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="font-[family-name:var(--font-cormorant)] text-4xl text-charcoal mb-4">
              Vehicle Not Found
            </h1>
            <Link href="/car-rentals" className="text-deep-green hover:underline">
              ← Back to Car Rentals
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  // Get other vehicles for recommendations
  const otherVehicles = allVehicles
    .filter(slug => slug !== resolvedParams.slug)
    .slice(0, 3)
    .map(slug => ({ slug, ...vehicleData[slug] }));

  return (
    <main className="min-h-screen bg-off-white">
      <Navbar />

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative pt-24 pb-12 md:pt-32 md:pb-16 lg:pb-20 px-4 md:px-6 lg:px-8 bg-gradient-to-br from-charcoal via-deep-green to-charcoal overflow-hidden"
      >
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-muted-gold/8 rounded-[70%_30%_50%_50%] blur-3xl" />
          <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-sand/8 rounded-[30%_70%_60%_40%] blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link href="/car-rentals" className="text-white/60 hover:text-white text-sm transition-colors">
              ← Back to Car Rentals
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Vehicle Info */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm text-sand text-sm mb-4"
              >
                {vehicle.type}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-3"
              >
                {vehicle.name}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-muted-gold text-lg md:text-xl mb-6"
              >
                {vehicle.tagline}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-white/70 text-base md:text-lg leading-relaxed mb-8"
              >
                {vehicle.description}
              </motion.p>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
              >
                {[
                  { 
                    label: "Capacity", 
                    value: vehicle.capacity, 
                    icon: (
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3s1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5S5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05c1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"/>
                      </svg>
                    )
                  },
                  { 
                    label: "Luggage", 
                    value: vehicle.luggage, 
                    icon: (
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17 6h-2V3c0-.55-.45-1-1-1h-4c-.55 0-1 .45-1 1v3H7c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2c0 .55.45 1 1 1s1-.45 1-1h6c0 .55.45 1 1 1s1-.45 1-1c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2M9.5 18H8V9h1.5zm3.25 0h-1.5V9h1.5zm.75-12h-3V3.5h3zM16 18h-1.5V9H16z"/>
                      </svg>
                    )
                  },
                  { 
                    label: "Transmission", 
                    value: vehicle.transmission, 
                    icon: (
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m-1 17.93c-3.95-.49-7-3.85-7-7.93c0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41c0 2.08-.8 3.97-2.1 5.39"/>
                      </svg>
                    )
                  },
                  { 
                    label: "Fuel", 
                    value: vehicle.fuelType, 
                    icon: (
                      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.77 7.23l.01-.01l-3.72-3.72L15 4.56l2.11 2.11c-.94.36-1.61 1.26-1.61 2.33a2.5 2.5 0 0 0 2.5 2.5c.36 0 .69-.08 1-.21v7.21c0 .55-.45 1-1 1s-1-.45-1-1V14c0-1.1-.9-2-2-2h-1V5c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v16h10v-7.5h1.5v5a2.5 2.5 0 0 0 5 0V9c0-.69-.28-1.32-.73-1.77M12 10H6V5h6z"/>
                      </svg>
                    )
                  },
                ].map((stat, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 text-center border border-white/10">
                    <div className="w-10 h-10 mx-auto mb-3 flex items-center justify-center text-muted-gold">
                      {stat.icon}
                    </div>
                    <p className="text-white font-medium text-sm">{stat.value}</p>
                    <p className="text-white/50 text-xs">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Vehicle Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={heroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-white/10 to-transparent rounded-sm p-8 lg:p-12">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  width={600}
                  height={400}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section ref={detailsRef} className="py-12 md:py-16 px-4 md:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={detailsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-stone text-sm tracking-[0.3em] uppercase mb-3">Technical Details</p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium text-charcoal">
              Specifications
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={detailsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {Object.entries(vehicle.specifications).map(([key, value], index) => (
              <div key={key} className="bg-off-white p-6 text-center">
                <p className="text-charcoal font-semibold text-lg mb-1">{value as string}</p>
                <p className="text-stone text-sm capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={featuresInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <p className="text-stone text-sm tracking-[0.3em] uppercase mb-3">Amenities</p>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium text-charcoal mb-8">
                Features & Facilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vehicle.features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-deep-green/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-deep-green" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-charcoal/80">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Ideal For */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={featuresInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-stone text-sm tracking-[0.3em] uppercase mb-3">Perfect Choice</p>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium text-charcoal mb-8">
                Ideal For
              </h2>
              <div className="space-y-4">
                {vehicle.idealFor.map((item: string, index: number) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-white">
                    <div className="w-10 h-10 rounded-full bg-muted-gold/20 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-muted-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <span className="text-charcoal font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section ref={pricingRef} className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={pricingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-stone text-sm tracking-[0.3em] uppercase mb-3">Transparent Pricing</p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium text-charcoal">
              Rental Rates
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={pricingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white p-8 md:p-10 shadow-sm"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-6 bg-off-white">
                <p className="text-stone text-sm mb-2">Per Day Rate</p>
                <p className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-charcoal">
                  {vehicle.pricePerDay}
                </p>
              </div>
              <div className="text-center p-6 bg-off-white">
                <p className="text-stone text-sm mb-2">Per Km Rate</p>
                <p className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-charcoal">
                  {vehicle.pricePerKm}
                </p>
              </div>
              <div className="text-center p-6 bg-off-white">
                <p className="text-stone text-sm mb-2">Min. Km/Day</p>
                <p className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-charcoal">
                  {vehicle.minKmPerDay}
                </p>
              </div>
            </div>

            <div className="border-t border-stone/10 pt-6 mb-8">
              <h3 className="font-medium text-charcoal mb-4">What&apos;s Included:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-deep-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Experienced Local Driver
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-deep-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Fuel Included
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-deep-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Toll & Parking (State Highways)
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-deep-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Driver Allowance
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-deep-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  24/7 Roadside Assistance
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-deep-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  GST Included
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+919876543210"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-deep-green text-white font-medium hover:bg-forest transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Book Now
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-transparent border border-deep-green text-deep-green font-medium hover:bg-deep-green/5 transition-colors duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Inquiry
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Vehicles */}
      <section className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-stone text-sm tracking-[0.3em] uppercase mb-3">Explore More</p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium text-charcoal">
              Other Vehicles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherVehicles.map((v, index) => (
              <motion.div
                key={v.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/car-rentals/${v.slug}`} className="block group">
                  <div className="bg-white shadow-sm hover:shadow-md transition-all duration-300">
                    <div className="relative h-40 bg-gradient-to-br from-cream to-off-white flex items-center justify-center p-4">
                      <Image
                        src={v.image}
                        alt={v.name}
                        width={200}
                        height={120}
                        className="object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-charcoal group-hover:text-deep-green transition-colors">
                        {v.name}
                      </h3>
                      <p className="text-stone text-sm">{v.type}</p>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-cream">
                        <span className="text-charcoal font-semibold">{v.pricePerDay}<span className="text-stone text-sm font-normal">/day</span></span>
                        <span className="text-deep-green text-sm group-hover:translate-x-1 transition-transform">
                          View →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
