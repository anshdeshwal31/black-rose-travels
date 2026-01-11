"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    avatar: "PS",
    rating: 5,
    text: "Our Kashmir trip was nothing short of magical. Every detail was thoughtfully planned, from the houseboat stay to the hidden gardens only locals know about. Black Rose truly understands luxury travel.",
    tour: "Kashmir Paradise",
    date: "October 2025",
    accentColor: "bg-[var(--color-sand)]/30",
  },
  {
    id: 2,
    name: "Rahul Mehta",
    location: "Delhi",
    avatar: "RM",
    rating: 5,
    text: "The Ladakh expedition exceeded all expectations. The team's knowledge of the terrain and culture made our journey deeply meaningful. The Pangong Lake sunrise is forever etched in my memory.",
    tour: "Ladakh Expedition",
    date: "September 2025",
    accentColor: "bg-[var(--color-deep-green)]/20",
  },
  {
    id: 3,
    name: "Ananya Desai",
    location: "Bangalore",
    avatar: "AD",
    rating: 5,
    text: "Spiti Valley felt like stepping into another world. The cold desert landscapes, ancient monasteries, and the warmth of our hosts created an experience I'll treasure forever.",
    tour: "Spiti Odyssey",
    date: "August 2025",
    accentColor: "bg-[var(--color-muted-gold)]/30",
  },
  {
    id: 4,
    name: "Vikram Singh",
    location: "Jaipur",
    avatar: "VS",
    rating: 5,
    text: "Traveling with family can be challenging, but Black Rose made our Manali trip seamless. The kids loved every moment, and we felt completely taken care of throughout.",
    tour: "Manali Retreat",
    date: "December 2025",
    accentColor: "bg-[var(--color-forest)]/20",
  },
  {
    id: 5,
    name: "Meera Iyer",
    location: "Chennai",
    avatar: "MI",
    rating: 5,
    text: "As a solo traveler, safety and comfort are paramount. Black Rose delivered on both while ensuring I had authentic local experiences. Their attention to detail is remarkable.",
    tour: "Kashmir Paradise",
    date: "November 2025",
    accentColor: "bg-[var(--color-sand)]/40",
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Reviews() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 lg:py-24 px-4 md:px-6 lg:px-8 bg-off-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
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
            Traveler Stories
          </motion.p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-medium text-[var(--color-charcoal)] mb-4">
            Voices of Our Journeys
          </h2>
          <p className="text-[var(--color-stone)] max-w-2xl mx-auto text-base md:text-lg">
            Real experiences from travelers who chose to explore with us.
          </p>
        </motion.div>

        {/* Mobile: Horizontal Scroll */}
        <div className="md:hidden -mx-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex gap-4 overflow-x-auto px-4 pb-4 snap-x snap-mandatory scrollbar-hide"
            style={{ 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                variants={itemVariants}
                className="relative flex-shrink-0 w-[calc(100vw-2rem)] snap-center"
              >
                {/* Accent Background */}
                <div
                  className={`absolute -top-4 -left-4 w-24 h-24 rounded-full ${review.accentColor} blur-2xl`}
                />
                <div
                  className={`absolute -bottom-4 -right-4 w-32 h-32 rounded-full ${review.accentColor} blur-3xl`}
                />

                {/* Card */}
                <div className="relative bg-white p-6 shadow-sm">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-[var(--color-muted-gold)]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-[var(--color-charcoal)] text-base leading-relaxed mb-6">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[var(--color-deep-green)] text-white flex items-center justify-center text-sm font-medium">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-[var(--color-charcoal)]">
                        {review.name}
                      </p>
                      <p className="text-sm text-[var(--color-stone)]">
                        {review.tour} • {review.date}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <div className="flex justify-center gap-1.5 mt-6">
            {reviews.map((_, index) => (
              <div
                key={index}
                className="w-1.5 h-1.5 rounded-full bg-[var(--color-stone)]/30"
              />
            ))}
          </div>
        </div>

        {/* Desktop: Layered Composition */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="hidden md:block relative"
        >
          {/* Decorative Blurs */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[var(--color-sand)]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[var(--color-deep-green)]/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-[var(--color-muted-gold)]/20 rounded-full blur-2xl" />

          {/* Cards Grid */}
          <div className="relative grid grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 5).map((review, index) => (
              <motion.div
                key={review.id}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.3 } }}
                className={`relative bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 ${
                  index === 2 ? "lg:col-span-1 lg:row-span-1" : ""
                } ${index === 4 ? "col-span-2 lg:col-span-1" : ""}`}
              >
                {/* Accent */}
                <div
                  className={`absolute -top-2 -left-2 w-16 h-16 rounded-full ${review.accentColor} blur-xl opacity-60`}
                />

                {/* Content */}
                <div className="relative">
                  {/* Rating */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-3.5 h-3.5 text-[var(--color-muted-gold)]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-[var(--color-charcoal)] text-sm leading-relaxed mb-4 line-clamp-4">
                    &ldquo;{review.text}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[var(--color-deep-green)] text-white flex items-center justify-center text-xs font-medium">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-[var(--color-charcoal)]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[var(--color-stone)]">
                        {review.tour}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* View All Reviews Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mt-12 md:mt-16"
        >
          <Link
            href="/reviews"
            className="inline-flex items-center justify-center px-8 py-4 bg-deep-green text-white text-sm md:text-base font-medium tracking-wide hover:bg-forest transition-colors duration-300"
          >
            View All Reviews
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
