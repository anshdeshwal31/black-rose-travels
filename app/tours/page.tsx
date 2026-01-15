"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const allTours = [
  {
    id: 1,
    name: "Shimla Manali Kasol",
    tagline: "The Classic Himalayan Trail",
    description:
      "6 days through mountain paradise. Shimla, Manali, and Kasol adventures. The perfect introduction to the Himalayas.",
    duration: "6 Days",
    nights: "5 Nights",
    image: "/images/manali/pexels-mithulvarshan-3276841.jpg",
    slug: "shimla-manali-kasol",
    highlights: ["Mall Road Shimla", "Solang Valley", "Kasol Cafes", "Parvati Valley"],
    category: "popular",
    difficulty: "Easy",
  },
  {
    id: 2,
    name: "Kasol Kheerganga Tosh",
    tagline: "Into the Parvati Valley",
    description:
      "3 days in Parvati Valley. Trek to Kheerganga, explore Tosh village. Experience rejuvenating hot springs.",
    duration: "3 Days",
    nights: "2 Nights",
    image: "/images/kasol/pexels-ajay-donga-1113836-2140513.jpg",
    slug: "kasol-kheerganga-tosh",
    highlights: ["Kheerganga Trek", "Hot Springs", "Tosh Village", "Riverside Camping"],
    category: "trek",
    difficulty: "Moderate",
  },
  {
    id: 3,
    name: "Spiti Valley Tour",
    tagline: "The Cold Desert Kingdom",
    description:
      "7 days in the cold desert. Ancient villages, starlit nights, and mountain passes. Discover mystical Spiti Valley.",
    duration: "7 Days",
    nights: "6 Nights",
    image: "/images/spiti/pexels-dtanpt-15804657.jpg",
    slug: "spiti-valley-tour",
    highlights: ["Key Monastery", "Chandratal Lake", "Hikkim Post Office", "Kunzum Pass"],
    category: "adventure",
    difficulty: "Challenging",
  },
  {
    id: 4,
    name: "Jibhi Tirthan Kasol Manali",
    tagline: "Hidden Gems of Himachal",
    description:
      "6 days exploring offbeat Himachal. Jibhi, Tirthan Valley, Kasol, and Manali. Lesser-known treasures await.",
    duration: "6 Days",
    nights: "5 Nights",
    image: "/images/himachal/pexels-simarphotos-24838509.jpg",
    slug: "jibhi-tirthan-kasol-manali",
    highlights: ["Jalori Pass Trek", "Serolsar Lake", "Tirthan River", "Chehni Kothi"],
    category: "offbeat",
    difficulty: "Easy",
  },
  {
    id: 5,
    name: "Manali Leh Expedition",
    tagline: "Where Earth Meets Sky",
    description:
      "9 days across the highest motorable roads. Monasteries, lakes, and endless sky. Journey through dramatic mountain passes.",
    duration: "9 Days",
    nights: "8 Nights",
    image: "/images/leh-ladakh/pexels-vijit-bagh-3435480-5414576.jpg",
    slug: "manali-leh-expedition",
    highlights: ["Khardung La Pass", "Pangong Lake", "Nubra Valley", "Ancient Monasteries"],
    category: "adventure",
    difficulty: "Moderate",
  },
  {
    id: 6,
    name: "Kashmir Paradise",
    tagline: "The Valley of Eternal Spring",
    description:
      "5 days through the valley of eternal spring. Houseboats, gardens, and serenity. Experience enchanting Kashmir beauty.",
    duration: "5 Days",
    nights: "4 Nights",
    image: "/images/kashmir/pexels-shubhendu-singh-1278012-2439787.jpg",
    slug: "kashmir-paradise",
    highlights: ["Dal Lake Shikara", "Gulmarg Gondola", "Pahalgam Valley", "Mughal Gardens"],
    category: "popular",
    difficulty: "Easy",
  },
  {
    id: 7,
    name: "Amritsar Dharamshala Circuit",
    tagline: "Spiritual Mountains & Culture",
    description:
      "5 days exploring Punjab and Himachal. Golden Temple, Dharamshala, Khajjiar, Dalhousie, Bir. Spirituality meets mountains.",
    duration: "5 Days",
    nights: "4 Nights",
    image: "/images/himachal/pexels-simarphotos-27775799.jpg",
    slug: "amritsar-dharamshala-circuit",
    highlights: ["Golden Temple", "Dalai Lama Temple", "Khajjiar Meadows", "Bir Billing"],
    category: "spiritual",
    difficulty: "Easy",
  },
];

const categories = [
  { id: "all", label: "All Tours" },
  { id: "popular", label: "Popular" },
  { id: "adventure", label: "Adventure" },
  { id: "trek", label: "Treks" },
  { id: "offbeat", label: "Offbeat" },
  { id: "spiritual", label: "Spiritual" },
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
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function ToursPage() {
  const heroRef = useRef(null);
  const toursRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });
  const isToursInView = useInView(toursRef, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredTours =
    activeCategory === "all"
      ? allTours
      : allTours.filter((tour) => tour.category === activeCategory);

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-off-white">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/images/mix/pexels-riciardus-789380.jpg"
            alt="Himalayan Mountains"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-sm tracking-[0.3em] uppercase mb-3 md:mb-4"
          >
            Explore Our Collection
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white leading-[1.1] mb-4 md:mb-6"
          >
            All Journeys
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/70 text-base md:text-lg lg:text-xl max-w-2xl"
          >
            Curated experiences across the majestic Himalayas. Each journey
            crafted with intention, balancing adventure with moments of quiet wonder.
          </motion.p>
        </div>
      </section>

      {/* Filter & Tours Section */}
      <section
        ref={toursRef}
        className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isToursInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-3 mb-10 md:mb-14"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-deep-green text-white"
                    : "bg-white text-charcoal hover:bg-cream border border-stone/20"
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Tours Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {filteredTours.map((tour) => (
                <motion.article
                  key={tour.id}
                  variants={itemVariants}
                  layout
                  className="group relative bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-500"
                >
                  {/* Image Container */}
                  <div className="relative h-64 md:h-72 overflow-hidden">
                    <Image
                      src={tour.image}
                      alt={tour.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Difficulty Badge */}
                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-charcoal text-xs font-medium tracking-wide">
                      {tour.difficulty}
                    </span>

                    {/* Duration Badge */}
                    <span className="absolute top-4 right-4 px-3 py-1 bg-deep-green/90 backdrop-blur-sm text-white text-xs font-medium tracking-wide">
                      {tour.duration}
                    </span>

                    {/* Bottom Image Content */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-white/80 text-xs tracking-wider uppercase mb-1">
                        {tour.tagline}
                      </p>
                      <h3 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-medium text-white">
                        {tour.name}
                      </h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 md:p-6">
                    <p className="text-stone text-sm leading-relaxed mb-4 line-clamp-2">
                      {tour.description}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {tour.highlights.slice(0, 3).map((highlight, index) => (
                        <span
                          key={index}
                          className="px-2.5 py-1 bg-cream text-charcoal text-xs tracking-wide"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-end pt-4 border-t border-stone/10">
                      <Link
                        href={`/tours/${tour.slug}`}
                        className="inline-flex items-center text-deep-green text-sm font-medium tracking-wide group/link hover:text-forest transition-colors"
                      >
                        View Details
                        <svg
                          className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1"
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
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty State */}
          {filteredTours.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-stone text-lg">
                No tours found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 lg:py-24 px-4 md:px-6 lg:px-8 bg-deep-green">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sand/80 text-sm tracking-[0.3em] uppercase mb-4"
          >
            Can&apos;t Find What You&apos;re Looking For?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-5"
          >
            Let Us Craft Your Perfect Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/60 text-base md:text-lg mb-8 max-w-2xl mx-auto"
          >
            Our travel experts can customize any itinerary to match your preferences,
            duration, and budget. Every journey is unique, just like you.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-charcoal text-sm md:text-base font-medium tracking-wide hover:bg-cream transition-colors duration-300"
            >
              Get Custom Quote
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
            <a
              href="tel:+918894491000"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white text-sm md:text-base font-medium tracking-wide hover:bg-white/10 transition-colors duration-300"
            >
              <svg
                className="mr-2 w-4 h-4"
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
          </motion.div>
        </div>
      </section>
    </div>
    <Footer />
    </>
  );
}
