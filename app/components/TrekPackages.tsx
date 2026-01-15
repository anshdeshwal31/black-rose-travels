"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";

const treks = [
  {
    id: "kheerganga-trek",
    name: "Kheerganga Trek",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,960m",
    image: "/images/mix/pexels-ranjan-simkhada-1263037-2402891.jpg",
    description: "Experience the magical hot springs and stunning valley views on this popular trek.",
  },
  {
    id: "tosh-trek",
    name: "Tosh Trek",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,400m",
    image: "/images/mix/pexels-julieaagaard-1374064.jpg",
    description: "Explore the serene village of Tosh nestled in the Parvati Valley.",
  },
  {
    id: "sar-pass-trek",
    name: "Sar Pass Trek",
    duration: "5 Days",
    difficulty: "Moderate",
    altitude: "4,220m",
    image: "/images/mix/pexels-rohan-shahi-1280345-2443865.jpg",
    description: "Challenge yourself on this thrilling high-altitude trek with breathtaking views.",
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

export default function TrekPackages() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-16 md:py-24 bg-gradient-to-b from-[var(--color-off-white)] to-white"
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
            Himalayan Treks
          </h2>
          <p className="text-[var(--color-stone)] max-w-2xl mx-auto text-base md:text-lg">
            Embark on unforgettable trekking adventures through pristine mountain landscapes
          </p>
        </motion.div>

        {/* Trek Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {treks.map((trek) => (
            <Link key={trek.id} href={`/treks/${trek.id}`}>
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group bg-white shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer h-full flex flex-col"
              >
                {/* Trek Image */}
                <div className="relative h-64 md:h-72 overflow-hidden">
                  <Image
                    src={trek.image}
                    alt={trek.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Duration Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <span className="text-[var(--color-deep-green)] text-sm font-semibold">
                      {trek.duration}
                    </span>
                  </div>

                  {/* Trek Name Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-semibold text-white mb-2">
                      {trek.name}
                    </h3>
                  </div>
                </div>

                {/* Trek Details */}
                <div className="p-6 flex-grow flex flex-col">
                  <p className="text-[var(--color-stone)] text-sm md:text-base mb-4 flex-grow">
                    {trek.description}
                  </p>

                  {/* Trek Info Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4 pt-4 border-t border-[var(--color-cream)]">
                    <div>
                      <p className="text-xs text-[var(--color-stone)] mb-1">Difficulty</p>
                      <p className="text-sm font-semibold text-[var(--color-charcoal)]">
                        {trek.difficulty}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[var(--color-stone)] mb-1">Altitude</p>
                      <p className="text-sm font-semibold text-[var(--color-charcoal)]">
                        {trek.altitude}
                      </p>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex items-center justify-end pt-4 border-t border-[var(--color-cream)]">
                    <div className="text-[var(--color-deep-green)] text-sm font-medium group-hover:translate-x-1 transition-transform">
                      Explore Trek →
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* View All Treks Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            href="/treks"
            className="inline-flex items-center gap-2 px-8 py-3 bg-[var(--color-deep-green)] text-white font-medium hover:bg-[var(--color-forest)] transition-colors duration-300"
          >
            View All Treks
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
