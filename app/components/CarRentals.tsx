"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const vehicles = [
  {
    id: 1,
    name: "Swift Dzire",
    type: "Sedan",
    capacity: "4 Passengers",
    image: "/images/car rentals/swift dzire.png",
    features: ["AC", "Music System", "Comfortable Seats"],
  },
  {
    id: 2,
    name: "Toyota Etios",
    type: "Sedan",
    capacity: "4 Passengers",
    image: "/images/car rentals/etios.png",
    features: ["AC", "Spacious Boot", "Fuel Efficient"],
  },
  {
    id: 3,
    name: "Toyota Innova",
    type: "MUV",
    capacity: "6 Passengers",
    image: "/images/car rentals/innova.png",
    features: ["AC", "Spacious", "Premium Comfort"],
  },
  {
    id: 4,
    name: "Innova Crysta",
    type: "Premium MUV",
    capacity: "6 Passengers",
    image: "/images/car rentals/innova crysta.png",
    features: ["AC", "Luxury Interior", "Captain Seats"],
  },
  {
    id: 5,
    name: "Maruti Ertiga",
    type: "MUV",
    capacity: "6 Passengers",
    image: "/images/car rentals/ertiga.png",
    features: ["AC", "Fuel Efficient", "Family Friendly"],
  },
  {
    id: 6,
    name: "Tempo Traveller",
    type: "Van",
    capacity: "12-17 Passengers",
    image: "/images/car rentals/tempo traveller.png",
    features: ["AC", "Pushback Seats", "Group Travel"],
  },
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
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function CarRentals() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="car-rentals"
      ref={sectionRef}
      className="py-16 md:py-20 lg:py-24 px-4 md:px-6 lg:px-8 bg-cream relative overflow-hidden"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-96 h-96 bg-sand/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-deep-green/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-muted-gold/8 rounded-full blur-2xl" />
        {/* Subtle geometric pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '32px 32px'
        }} />
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
            className="text-stone text-sm tracking-[0.3em] uppercase mb-3"
          >
            Premium Fleet
          </motion.p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-medium text-[var(--color-charcoal)] mb-4">
            Car Rentals
          </h2>
          <p className="text-[var(--color-stone)] max-w-2xl mx-auto text-base md:text-lg">
            Explore the mountains at your own pace with our handpicked fleet of
            well-maintained vehicles.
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
            {vehicles.map((vehicle) => (
              <Link key={vehicle.id} href={`/car-rentals/${vehicle.id}`} className="flex-shrink-0 w-[85vw] snap-center">
                <motion.div
                  variants={itemVariants}
                  className="bg-white p-5 shadow-sm h-full"
                >
                {/* Vehicle Image */}
                <div className="relative h-36 mb-4 flex items-center justify-center">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    width={200}
                    height={120}
                    className="object-contain"
                  />
                </div>

                {/* Vehicle Info */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--color-charcoal)]">
                        {vehicle.name}
                      </h3>
                      <p className="text-[var(--color-stone)] text-sm">
                        {vehicle.type}
                      </p>
                    </div>
                    <span className="text-xs px-2 py-1 bg-[var(--color-cream)] text-[var(--color-deep-green)] rounded">
                      {vehicle.capacity}
                    </span>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {vehicle.features.map((feature, idx) => (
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
          {vehicles.map((vehicle) => (
            <Link key={vehicle.id} href={`/car-rentals/${vehicle.id}`}>
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.3 } }}
                className="group bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 h-full cursor-pointer"
              >
              {/* Vehicle Image */}
              <div className="relative h-40 mb-5 flex items-center justify-center overflow-hidden">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  width={240}
                  height={140}
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Vehicle Info */}
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--color-charcoal)]">
                      {vehicle.name}
                    </h3>
                    <p className="text-[var(--color-stone)] text-sm">
                      {vehicle.type}
                    </p>
                  </div>
                  <span className="text-xs px-2.5 py-1 bg-[var(--color-cream)] text-[var(--color-deep-green)] rounded">
                    {vehicle.capacity}
                  </span>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {vehicle.features.map((feature, idx) => (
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

        {/* View All Rentals Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
          className="mt-12 text-center"
        >
          <Link
            href="/car-rentals"
            className="inline-flex items-center justify-center px-8 py-4 bg-deep-green text-white text-sm md:text-base font-medium tracking-wide hover:bg-forest transition-colors duration-300"
          >
            View All Rentals
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
