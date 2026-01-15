"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import Navbar from "../components/Navbar";

const bikes = [
  {
    id: "hero-pulse",
    name: "Hero Pulse",
    type: "Street Bike",
    engine: "125cc",
    mileage: "50 km/l",
    image: "/images/bike rentals/hero pulse 1.png",
    features: ["ABS", "Digital Display", "LED Lights", "Fuel Efficient"],
  },
  {
    id: "honda-activa",
    name: "Honda Activa",
    type: "Scooter",
    engine: "110cc",
    mileage: "60 km/l",
    image: "/images/bike rentals/honda activa.png",
    features: ["Comfortable Ride", "Economical", "Easy Handling", "Storage Space"],
  },
  {
    id: "royal-enfield-himalayan",
    name: "Royal Enfield Himalayan",
    type: "Adventure Bike",
    engine: "411cc",
    mileage: "30 km/l",
    image: "/images/bike rentals/Himalayan.png",
    features: ["Off-Road Ready", "Long Range Tank", "Rugged Build", "Adventure Touring"],
  },
  {
    id: "royal-enfield-standard",
    name: "Royal Enfield Standard",
    type: "Cruiser Bike",
    engine: "350cc",
    mileage: "35 km/l",
    image: "/images/bike rentals/Royal enfield standard.png",
    features: ["Classic Design", "Comfortable Ride", "Reliable", "Iconic Sound"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function BikeRentalsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background with gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-deep-green to-charcoal" />
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-muted-gold/10 rounded-[70%_30%_50%_50%] blur-3xl" />
          <div className="absolute bottom-20 left-1/4 w-[400px] h-[400px] bg-sand/10 rounded-[30%_70%_60%_40%] blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6">
              Bike Rentals
            </h1>
            <p className="text-[var(--color-stone-200)] text-lg md:text-xl">
              Explore the Himalayas on two wheels. Choose from our premium fleet of bikes perfect for mountain adventures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Bikes Grid */}
      <section ref={ref} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {bikes.map((bike) => (
              <Link key={bike.id} href={`/bike-rentals/${bike.id}`}>
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.3 } }}
                  className="group bg-white p-6 shadow-sm hover:shadow-xl transition-all duration-300 h-full cursor-pointer border border-[var(--color-cream)]"
                >
                  {/* Bike Image */}
                  <div className="relative h-56 mb-5 flex items-center justify-center overflow-hidden">
                    <Image
                      src={bike.image}
                      alt={bike.name}
                      width={240}
                      height={140}
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Bike Info */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--color-charcoal)]">
                          {bike.name}
                        </h3>
                        <p className="text-[var(--color-stone)] text-sm">
                          {bike.type}
                        </p>
                      </div>
                      <span className="text-xs px-2.5 py-1 bg-[var(--color-cream)] text-[var(--color-deep-green)] rounded font-semibold">
                        {bike.engine}
                      </span>
                    </div>

                    {/* Mileage */}
                    <div className="flex items-center gap-2 text-sm text-[var(--color-stone)]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M12 2v20M2 12h20" />
                      </svg>
                      <span>Mileage: {bike.mileage}</span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {bike.features.slice(0, 3).map((feature, idx) => (
                        <span
                          key={idx}
                          className="text-xs text-[var(--color-stone)] bg-[var(--color-off-white)] px-2.5 py-1"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-end pt-4 border-t border-[var(--color-cream)]">
                      <div className="text-[var(--color-deep-green)] text-sm font-medium group-hover:translate-x-1 transition-transform">
                        View Details →
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-16"
          >
            <div className="bg-[var(--color-off-white)] p-8 md:p-12 max-w-3xl mx-auto">
              <h3 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-semibold text-[var(--color-charcoal)] mb-4">
                Need Help Choosing?
              </h3>
              <p className="text-[var(--color-stone)] mb-6 text-lg">
                Our team can help you select the perfect bike for your journey
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+918894491000"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--color-deep-green)] text-white font-medium text-lg hover:bg-[var(--color-forest)] transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  Call Us Now
                </a>
                <a
                  href="https://wa.me/918894491000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--color-muted-gold)] text-white font-medium text-lg hover:bg-[var(--color-sand)] transition-colors duration-300"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
