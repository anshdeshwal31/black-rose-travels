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
    highlights: ["Natural hot springs", "Parvati Valley views", "Riverside camping"],
  },
  {
    id: "tosh-trek",
    name: "Tosh Trek",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,400m",
    image: "/images/mix/pexels-julieaagaard-1374064.jpg",
    description: "Explore the serene village of Tosh nestled in the Parvati Valley.",
    highlights: ["Traditional village life", "Scenic landscapes", "Peace and tranquility"],
  },
  {
    id: "sar-pass-trek",
    name: "Sar Pass Trek",
    duration: "5 Days",
    difficulty: "Moderate",
    altitude: "4,220m",
    image: "/images/mix/pexels-rohan-shahi-1280345-2443865.jpg",
    description: "Challenge yourself on this thrilling high-altitude trek with breathtaking views.",
    highlights: ["High altitude pass", "Snow trekking", "Alpine meadows"],
  },
  {
    id: "chandrakhani-trek",
    name: "Chandrakhani Trek",
    duration: "3 Days",
    difficulty: "Easy to Moderate",
    altitude: "3,660m",
    image: "/images/mix/pexels-mohan-kumar-khangar-1281090-2445504.jpg",
    description: "Witness panoramic views of Parvati and Kullu valleys from Chandrakhani Pass.",
    highlights: ["360° mountain views", "Oak and deodar forests", "Cultural villages"],
  },
  {
    id: "hamta-pass-trek",
    name: "Hamta Pass Trek",
    duration: "4 Days",
    difficulty: "Moderate",
    altitude: "4,270m",
    image: "/images/mix/pexels-temo-1574843.jpg",
    description: "Cross from lush Kullu Valley to the barren landscapes of Lahaul on this dramatic trek.",
    highlights: ["Dramatic landscapes", "Chandratal Lake", "Valley crossing"],
  },
  {
    id: "triund-trek",
    name: "Triund Trek",
    duration: "2 Days",
    difficulty: "Easy",
    altitude: "2,828m",
    image: "/images/mix/pexels-packermann-1666012.jpg",
    description: "Perfect for beginners, this short trek offers stunning views of Dhauladhar range.",
    highlights: ["Beginner-friendly", "Dhauladhar views", "Starlit camping"],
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

export default function TreksPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <main className="min-h-screen bg-gradient-to-b from-[var(--color-off-white)] to-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-[var(--color-charcoal)]">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/mix/himalaya-8880286_1920.jpg"
            alt="Himalayan Mountains"
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-6">
              Himalayan Treks
            </h1>
            <p className="text-[var(--color-stone-200)] text-lg md:text-xl">
              Discover breathtaking trails through the majestic Himalayas. From beginner-friendly hikes to challenging high-altitude adventures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Treks Grid */}
      <section ref={ref} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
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
                    
                    {/* Duration & Difficulty Badges */}
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                      <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        <span className="text-[var(--color-deep-green)] text-sm font-semibold">
                          {trek.duration}
                        </span>
                      </div>
                      <div className="bg-[var(--color-charcoal)]/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                        <span className="text-white text-sm font-medium">
                          {trek.difficulty}
                        </span>
                      </div>
                    </div>

                    {/* Trek Name Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-semibold text-white mb-2">
                        {trek.name}
                      </h3>
                      <p className="text-white/90 text-sm">
                        Max Altitude: {trek.altitude}
                      </p>
                    </div>
                  </div>

                  {/* Trek Details */}
                  <div className="p-6 flex-grow flex flex-col">
                    <p className="text-[var(--color-stone)] text-sm md:text-base mb-4">
                      {trek.description}
                    </p>

                    {/* Highlights */}
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-[var(--color-charcoal)] mb-2">
                        Trek Highlights:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {trek.highlights.map((highlight, idx) => (
                          <span
                            key={idx}
                            className="text-xs text-[var(--color-stone)] bg-[var(--color-off-white)] px-2.5 py-1"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-end pt-4 border-t border-[var(--color-cream)] mt-auto">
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
            <p className="text-[var(--color-stone)] mb-6 text-lg">
              Need help choosing the perfect trek?
            </p>
            <a
              href="tel:+918894491000"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-deep-green)] text-white font-medium text-lg hover:bg-[var(--color-forest)] transition-colors duration-300"
            >
              Call Us Now
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
