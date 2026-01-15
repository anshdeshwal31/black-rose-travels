"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const tours = [
  {
    id: 1,
    name: "Shimla Manali Kasol",
    description:
      "6 days through mountain paradise. Shimla, Manali, and Kasol adventures.",
    duration: "6 Days",
    image: "/images/manali/pexels-mithulvarshan-3276841.jpg",
    slug: "shimla-manali-kasol",
  },
  {
    id: 2,
    name: "Kasol Kheerganga Tosh",
    description:
      "3 days in Parvati Valley. Trek to Kheerganga, explore Tosh village.",
    duration: "3 Days",
    image: "/images/kasol/pexels-ajay-donga-1113836-2140513.jpg",
    slug: "kasol-kheerganga-tosh",
  },
  {
    id: 3,
    name: "Spiti Valley Tour",
    description:
      "7 days in the cold desert. Ancient villages, starlit nights, and mountain passes.",
    duration: "7 Days",
    image: "/images/spiti/pexels-dtanpt-15804657.jpg",
    slug: "spiti-valley-tour",
  },
  {
    id: 4,
    name: "Jibhi Tirthan Kasol Manali",
    description:
      "6 days exploring offbeat Himachal. Jibhi, Tirthan Valley, Kasol, and Manali.",
    duration: "6 Days",
    image: "/images/himachal/pexels-simarphotos-24838509.jpg",
    slug: "jibhi-tirthan-kasol-manali",
  },
  {
    id: 5,
    name: "Manali Leh Expedition",
    description:
      "9 days across the highest motorable roads. Monasteries, lakes, and endless sky.",
    duration: "9 Days",
    image: "/images/leh-ladakh/pexels-vijit-bagh-3435480-5414576.jpg",
    slug: "manali-leh-expedition",
  },
  {
    id: 6,
    name: "Kashmir Paradise",
    description:
      "5 days through the valley of eternal spring. Houseboats, gardens, and serenity.",
    duration: "5 Days",
    image: "/images/kashmir/pexels-shubhendu-singh-1278012-2439787.jpg",
    slug: "kashmir-paradise",
  },
  {
    id: 7,
    name: "Amritsar Dharamshala Circuit",
    description:
      "5 days exploring Punjab and Himachal. Golden Temple, Dharamshala, Khajjiar, Dalhousie, Bir.",
    duration: "5 Days",
    image: "/images/himachal/pexels-simarphotos-27775799.jpg",
    slug: "amritsar-dharamshala-circuit",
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

export default function TourPackages() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="tours"
      ref={sectionRef}
      className="py-16 md:py-20 lg:py-24 px-4 md:px-6 lg:px-8 bg-off-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] as const }}
            className="text-stone text-sm tracking-[0.3em] uppercase mb-3"
          >
            Curated Experiences
          </motion.p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-medium text-charcoal mb-4">
            Featured Journeys
          </h2>
          <p className="text-stone max-w-2xl mx-auto text-base md:text-lg">
            Each itinerary is crafted with intention, balancing adventure with
            moments of quiet wonder.
          </p>
        </motion.div>

        {/* Tour Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {tours.slice(0, 3).map((tour) => (
            <Link key={tour.id} href={`/tours/${tour.slug}`}>
              <motion.article
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative overflow-hidden bg-cream h-[420px] md:h-[480px] lg:h-[520px] cursor-pointer"
              >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={tour.image}
                  alt={tour.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-8">
                {/* Duration Badge */}
                <span className="inline-block self-start px-3 py-1 bg-white/10 backdrop-blur-sm text-white text-xs tracking-wider uppercase mb-4">
                  {tour.duration}
                </span>

                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-medium text-white mb-2">
                  {tour.name}
                </h3>

                <p className="text-white/70 text-sm md:text-base mb-4 line-clamp-2">
                  {tour.description}
                </p>

                <div className="flex items-center justify-end">
                  <span className="inline-flex items-center text-white text-sm tracking-wide group/link">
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
                  </span>
                </div>
              </div>
            </motion.article>
            </Link>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
          className="text-center mt-12 md:mt-16"
        >
          <Link
            href="/tours"
            className="inline-flex items-center justify-center px-8 py-4 bg-deep-green text-white text-sm md:text-base font-medium tracking-wide hover:bg-forest transition-colors duration-300"
          >
            View All Tours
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
