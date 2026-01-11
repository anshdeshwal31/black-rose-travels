"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const vehicles = [
  {
    id: 1,
    name: "Swift Dzire",
    slug: "swift-dzire",
    type: "Sedan",
    tagline: "Compact Elegance",
    description: "The perfect companion for couples and small families exploring the mountain roads with style and efficiency.",
    capacity: "4 Passengers",
    luggage: "2 Large Bags",
    pricePerDay: "₹2,500",
    pricePerKm: "₹12",
    image: "/images/car rentals/swift dzire.png",
    features: ["AC", "Music System", "Comfortable Seats", "Fuel Efficient"],
    category: "sedan",
    transmission: "Manual",
    fuelType: "Petrol/CNG",
  },
  {
    id: 2,
    name: "Toyota Etios",
    slug: "toyota-etios",
    type: "Sedan",
    tagline: "Reliable Comfort",
    description: "A trusted sedan known for its reliability and spacious interiors, ideal for comfortable journeys through the Himalayas.",
    capacity: "4 Passengers",
    luggage: "3 Large Bags",
    pricePerDay: "₹2,800",
    pricePerKm: "₹14",
    image: "/images/car rentals/etios.png",
    features: ["AC", "Spacious Boot", "Fuel Efficient", "Comfortable Ride"],
    category: "sedan",
    transmission: "Manual",
    fuelType: "Diesel",
  },
  {
    id: 3,
    name: "Maruti Ertiga",
    slug: "maruti-ertiga",
    type: "MUV",
    tagline: "Family Favorite",
    description: "The ideal choice for families seeking comfort and space without compromising on fuel efficiency during mountain adventures.",
    capacity: "6 Passengers",
    luggage: "3 Large Bags",
    pricePerDay: "₹3,500",
    pricePerKm: "₹16",
    image: "/images/car rentals/ertiga.png",
    features: ["AC", "Fuel Efficient", "Family Friendly", "Spacious Interiors"],
    category: "muv",
    transmission: "Manual",
    fuelType: "Petrol/CNG",
  },
  {
    id: 4,
    name: "Toyota Innova",
    slug: "toyota-innova",
    type: "MUV",
    tagline: "Road King",
    description: "The legendary workhorse of Indian highways, offering unmatched reliability and comfort for your Himalayan expeditions.",
    capacity: "6 Passengers",
    luggage: "4 Large Bags",
    pricePerDay: "₹4,500",
    pricePerKm: "₹18",
    image: "/images/car rentals/innova.png",
    features: ["AC", "Spacious", "Premium Comfort", "High Ground Clearance"],
    category: "muv",
    transmission: "Manual",
    fuelType: "Diesel",
  },
  {
    id: 5,
    name: "Innova Crysta",
    slug: "innova-crysta",
    type: "Premium MUV",
    tagline: "Luxury Redefined",
    description: "Experience premium luxury with captain seats, superior suspension, and elegant interiors for the most discerning travelers.",
    capacity: "6 Passengers",
    luggage: "4 Large Bags",
    pricePerDay: "₹5,500",
    pricePerKm: "₹22",
    image: "/images/car rentals/innova crysta.png",
    features: ["AC", "Luxury Interior", "Captain Seats", "Premium Sound System"],
    category: "premium",
    transmission: "Automatic",
    fuelType: "Diesel",
  },
  {
    id: 6,
    name: "Tempo Traveller",
    slug: "tempo-traveller",
    type: "Van",
    tagline: "Group Explorer",
    description: "The ultimate choice for group travel with pushback seats, ample luggage space, and comfort for extended mountain journeys.",
    capacity: "12-17 Passengers",
    luggage: "15+ Bags",
    pricePerDay: "₹7,500",
    pricePerKm: "₹28",
    image: "/images/car rentals/tempo traveller.png",
    features: ["AC", "Pushback Seats", "Group Travel", "Music System", "Charging Points"],
    category: "van",
    transmission: "Manual",
    fuelType: "Diesel",
  },
];

const categories = [
  { id: "all", label: "All Vehicles" },
  { id: "sedan", label: "Sedans" },
  { id: "muv", label: "MUV" },
  { id: "premium", label: "Premium" },
  { id: "van", label: "Group Travel" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function CarRentalsPage() {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const gridInView = useInView(gridRef, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredVehicles = activeCategory === "all" 
    ? vehicles 
    : vehicles.filter(v => v.category === activeCategory);

  return (
    <main className="min-h-screen bg-off-white">
      <Navbar />
      
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden"
      >
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-deep-green to-charcoal" />
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-muted-gold/10 rounded-[70%_30%_50%_50%] blur-3xl" />
          <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-sand/10 rounded-[30%_70%_60%_40%] blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 md:px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sand text-sm tracking-[0.3em] uppercase mb-4"
          >
            Premium Fleet
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-white mb-6"
          >
            Car Rentals
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/70 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Explore the majestic Himalayas at your own pace with our handpicked fleet 
            of well-maintained vehicles driven by experienced local chauffeurs.
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 md:py-12 px-4 md:px-6 lg:px-8 bg-off-white border-b border-stone/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 md:px-6 py-2 md:py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-deep-green text-white"
                    : "bg-white text-stone hover:text-charcoal hover:bg-cream"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicles Grid */}
      <section ref={gridRef} className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={containerVariants}
              initial="hidden"
              animate={gridInView ? "visible" : "hidden"}
              exit="hidden"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {filteredVehicles.map((vehicle) => (
                <motion.div key={vehicle.id} variants={itemVariants}>
                  <Link href={`/car-rentals/${vehicle.slug}`} className="block group">
                    <div className="bg-white shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden">
                      {/* Vehicle Image */}
                      <div className="relative h-48 md:h-56 bg-gradient-to-br from-cream to-off-white flex items-center justify-center p-6 overflow-hidden">
                        <div className="absolute inset-0 bg-deep-green/0 group-hover:bg-deep-green/5 transition-colors duration-500" />
                        <Image
                          src={vehicle.image}
                          alt={vehicle.name}
                          width={280}
                          height={160}
                          className="object-contain group-hover:scale-105 transition-transform duration-700"
                        />
                        {/* Type Badge */}
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-deep-green">
                            {vehicle.type}
                          </span>
                        </div>
                      </div>

                      {/* Vehicle Info */}
                      <div className="p-6">
                        <div className="mb-4">
                          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-charcoal group-hover:text-deep-green transition-colors duration-300">
                            {vehicle.name}
                          </h3>
                          <p className="text-stone text-sm mt-1">{vehicle.tagline}</p>
                        </div>

                        {/* Quick Specs */}
                        <div className="flex items-center gap-4 mb-4 text-sm text-stone">
                          <div className="flex items-center gap-1.5">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{vehicle.capacity}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                            <span>{vehicle.luggage}</span>
                          </div>
                        </div>

                        {/* Features */}
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {vehicle.features.slice(0, 3).map((feature, idx) => (
                            <span
                              key={idx}
                              className="text-xs text-stone bg-off-white px-2 py-1"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>

                        {/* Price & CTA */}
                        <div className="flex items-center justify-between pt-4 border-t border-cream">
                          <div>
                            <span className="text-charcoal font-semibold text-xl">
                              {vehicle.pricePerDay}
                            </span>
                            <span className="text-stone text-sm">/day</span>
                          </div>
                          <span className="text-deep-green text-sm font-medium group-hover:translate-x-1 transition-transform duration-300 flex items-center gap-1">
                            View Details
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Why Rent With Us */}
      <section className="py-16 md:py-20 px-4 md:px-6 lg:px-8 bg-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-stone text-sm tracking-[0.3em] uppercase mb-3">Our Promise</p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-medium text-charcoal">
              Why Rent With Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Verified Drivers",
                description: "All our chauffeurs are background verified with years of mountain driving experience.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "24/7 Support",
                description: "Round-the-clock assistance for any roadside emergencies or travel queries.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Transparent Pricing",
                description: "No hidden charges. What you see is what you pay with detailed breakdowns.",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                ),
                title: "Well-Maintained Fleet",
                description: "Regularly serviced vehicles ensuring safety and comfort on every journey.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-deep-green/10 rounded-full flex items-center justify-center text-deep-green">
                  {item.icon}
                </div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-charcoal mb-2">
                  {item.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 md:px-6 lg:px-8 bg-deep-green relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-muted-gold/5 rounded-[30%_70%_60%_40%] blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-sand/5 rounded-[60%_40%_70%_30%] blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-4">
            Ready to Hit the Road?
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Contact us for custom packages, group bookings, or any special requirements. 
            We&apos;re here to make your mountain journey unforgettable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-sand text-charcoal font-medium hover:bg-muted-gold transition-colors duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Us Now
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white/30 text-white font-medium hover:bg-white/10 transition-colors duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
