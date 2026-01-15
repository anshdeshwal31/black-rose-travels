"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const bikes = [
  {
    id: "hero-pulse",
    name: "Hero Pulse",
    type: "Street Bike",
    engine: "125cc",
    mileage: "50 km/l",
    image: "/images/bike rentals/hero pulse 1.png",
    features: ["ABS", "Digital Display", "LED Lights"],
  },
  {
    id: "honda-activa",
    name: "Honda Activa",
    type: "Scooter",
    engine: "110cc",
    mileage: "60 km/l",
    image: "/images/bike rentals/honda activa.png",
    features: ["Comfortable", "Economical", "Easy Handling"],
  },
  {
    id: "royal-enfield-himalayan",
    name: "Royal Enfield Himalayan",
    type: "Adventure Bike",
    engine: "411cc",
    mileage: "30 km/l",
    image: "/images/bike rentals/Himalayan.png",
    features: ["Off-Road Ready", "Long Range", "Rugged Build"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export default function BikeRentals() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-24 bg-white"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-medium text-[var(--color-charcoal)] mb-4">
            Bike Rentals
          </h2>
          <p className="text-[var(--color-stone)] max-w-2xl mx-auto text-base md:text-lg">
            Explore the mountains on two wheels with our premium bike rental fleet
          </p>
        </motion.div>

        {/* Mobile: Horizontal Scroll */}
        <div className="md:hidden -mx-4 px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {bikes.map((bike) => (
              <Link key={bike.id} href={`/bike-rentals/${bike.id}`} className="flex-shrink-0 w-[85vw] snap-center">
                <motion.div
                  variants={itemVariants}
                  className="bg-white p-5 shadow-sm h-full"
                >
                  {/* Bike Image */}
                  <div className="relative h-36 mb-4 flex items-center justify-center">
                    <Image
                      src={bike.image}
                      alt={bike.name}
                      width={200}
                      height={120}
                      className="object-contain"
                    />
                  </div>

                  {/* Bike Info */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--color-charcoal)]">
                          {bike.name}
                        </h3>
                        <p className="text-[var(--color-stone)] text-sm">
                          {bike.type}
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-[var(--color-cream)] text-[var(--color-deep-green)] rounded">
                        {bike.engine}
                      </span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {bike.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="text-xs text-[var(--color-stone)] bg-[var(--color-off-white)] px-2 py-0.5"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-end pt-3 border-t border-[var(--color-cream)]">
                      <button className="text-[var(--color-deep-green)] text-sm font-medium">
                        Call Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Desktop: Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {bikes.map((bike) => (
            <Link key={bike.id} href={`/bike-rentals/${bike.id}`}>
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.3 } }}
                className="group bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 h-full cursor-pointer"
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
                    <span className="text-xs px-2.5 py-1 bg-[var(--color-cream)] text-[var(--color-deep-green)] rounded">
                      {bike.engine}
                    </span>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {bike.features.map((feature, idx) => (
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
                    <button className="px-5 py-2 bg-[var(--color-deep-green)] text-white text-sm font-medium hover:bg-[var(--color-forest)] transition-colors duration-300">
                      Call Now
                    </button>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* View All Bikes Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/bike-rentals"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[var(--color-deep-green)] text-white font-medium hover:bg-[var(--color-forest)] transition-colors duration-300"
          >
            View All Bikes
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
