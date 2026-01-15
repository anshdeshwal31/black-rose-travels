import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

// Bike data
const bikesData: Record<string, any> = {
  "hero-pulse": {
    name: "Hero Pulse",
    type: "Street Bike",
    engine: "125cc",
    mileage: "50 km/l",
    image: "/images/bike rentals/hero pulse 1.png",
    description: "The Hero Pulse is a perfect entry-level bike for city rides and short mountain trips. With its fuel-efficient engine and comfortable seating, it's ideal for exploring local areas and nearby attractions.",
    specifications: {
      engine: "125cc, Single Cylinder, Air Cooled",
      power: "11.4 HP @ 8000 rpm",
      torque: "11 Nm @ 6000 rpm",
      fuelCapacity: "11 Liters",
      weight: "120 kg",
      seatHeight: "795 mm",
    },
    features: [
      "Anti-lock Braking System (ABS)",
      "Digital instrument cluster",
      "LED headlights and taillights",
      "Fuel-efficient engine",
      "Comfortable seat for long rides",
      "Easy handling for beginners",
    ],
    idealFor: [
      "City commuting",
      "Short valley rides",
      "Beginner riders",
      "Fuel-conscious travelers",
    ],
  },
  "honda-activa": {
    name: "Honda Activa",
    type: "Scooter",
    engine: "110cc",
    mileage: "60 km/l",
    image: "/images/bike rentals/honda activa.png",
    description: "Honda Activa is India's most trusted scooter, perfect for comfortable city rides and exploring local markets. With its automatic transmission and easy handling, it's ideal for all age groups and riding experience levels.",
    specifications: {
      engine: "110cc, Single Cylinder, Air Cooled",
      power: "7.68 HP @ 8000 rpm",
      torque: "8.79 Nm @ 5500 rpm",
      fuelCapacity: "5.3 Liters",
      weight: "109 kg",
      seatHeight: "765 mm",
    },
    features: [
      "Automatic transmission - no gear shifts",
      "Comfortable ride quality",
      "Excellent fuel economy",
      "Under-seat storage space",
      "Easy handling for all riders",
      "Lightweight and maneuverable",
    ],
    idealFor: [
      "City exploration",
      "Market visits",
      "Non-riders and beginners",
      "Comfortable short trips",
    ],
  },
  "royal-enfield-himalayan": {
    name: "Royal Enfield Himalayan",
    type: "Adventure Bike",
    engine: "411cc",
    mileage: "30 km/l",
    image: "/images/bike rentals/Himalayan.png",
    description: "The legendary Royal Enfield Himalayan is purpose-built for mountain adventures. With its rugged design, long-range fuel tank, and excellent ground clearance, it's the ultimate choice for exploring challenging terrains and high mountain passes.",
    specifications: {
      engine: "411cc, Single Cylinder, Oil Cooled",
      power: "24.3 HP @ 6500 rpm",
      torque: "32 Nm @ 4000-4500 rpm",
      fuelCapacity: "15 Liters",
      weight: "199 kg",
      seatHeight: "800 mm",
      groundClearance: "220 mm",
    },
    features: [
      "Purpose-built for Himalayan terrain",
      "Long-range 15L fuel tank",
      "High ground clearance for rough roads",
      "Rugged and durable build quality",
      "Comfortable for long-distance touring",
      "Dual-purpose tires for on/off-road",
      "Front and rear disc brakes with ABS",
      "Luggage mounting points",
    ],
    idealFor: [
      "Leh-Ladakh expeditions",
      "Spiti Valley tours",
      "Off-road adventures",
      "Long-distance mountain touring",
      "Experienced riders",
    ],
  },
  "royal-enfield-standard": {
    name: "Royal Enfield Standard",
    type: "Cruiser Bike",
    engine: "350cc",
    mileage: "35 km/l",
    image: "/images/bike rentals/Royal enfield standard.png",
    description: "The Royal Enfield Standard 350 is an iconic cruiser motorcycle that combines classic design with modern reliability. Perfect for leisurely rides through mountain valleys and highways, it offers a comfortable riding position and the legendary Royal Enfield thump.",
    specifications: {
      engine: "350cc, Single Cylinder, Air Cooled",
      power: "20.2 HP @ 6100 rpm",
      torque: "27 Nm @ 4000 rpm",
      fuelCapacity: "13.5 Liters",
      weight: "187 kg",
      seatHeight: "805 mm",
    },
    features: [
      "Classic Royal Enfield design",
      "Comfortable upright riding position",
      "Reliable and durable engine",
      "Iconic exhaust note",
      "Easy maintenance",
      "Good fuel efficiency",
      "Relaxed cruising capability",
      "Heritage styling",
    ],
    idealFor: [
      "Leisure touring",
      "Highway cruising",
      "Valley exploration",
      "Classic bike enthusiasts",
    ],
  },
};

export default async function BikeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const bike = bikesData[slug];

  if (!bike) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[var(--color-charcoal)] to-[var(--color-charcoal)]/90 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Bike Image */}
            <div className="relative h-64 md:h-96 flex items-center justify-center">
              <Image
                src={bike.image}
                alt={bike.name}
                width={500}
                height={350}
                className="object-contain"
                priority
              />
            </div>

            {/* Bike Info */}
            <div className="text-white">
              <div className="mb-4">
                <span className="inline-block bg-[var(--color-deep-green)] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                  {bike.type}
                </span>
              </div>
              <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-semibold mb-4">
                {bike.name}
              </h1>
              <div className="flex flex-wrap gap-6 mb-6 text-[var(--color-stone-200)]">
                <div>
                  <p className="text-sm opacity-80">Engine</p>
                  <p className="text-xl font-semibold text-white">{bike.engine}</p>
                </div>
                <div>
                  <p className="text-sm opacity-80">Mileage</p>
                  <p className="text-xl font-semibold text-white">{bike.mileage}</p>
                </div>
              </div>
              <p className="text-[var(--color-stone-200)] text-lg leading-relaxed">
                {bike.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Specifications */}
            <section>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-[var(--color-charcoal)] mb-6">
                Technical Specifications
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {Object.entries(bike.specifications).map(([key, value]: [string, any]) => (
                  <div
                    key={key}
                    className="bg-[var(--color-off-white)] p-4 border-l-4 border-[var(--color-deep-green)]"
                  >
                    <p className="text-sm text-[var(--color-stone)] mb-1 capitalize">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </p>
                    <p className="font-semibold text-[var(--color-charcoal)]">{value}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Features */}
            <section>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-[var(--color-charcoal)] mb-6">
                Key Features
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {bike.features.map((feature: string, index: number) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg
                      className="w-6 h-6 text-[var(--color-deep-green)] flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-[var(--color-stone)] text-base">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Ideal For */}
            <section>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-[var(--color-charcoal)] mb-6">
                Ideal For
              </h2>
              <div className="flex flex-wrap gap-3">
                {bike.idealFor.map((use: string, index: number) => (
                  <span
                    key={index}
                    className="bg-[var(--color-off-white)] px-4 py-2 text-[var(--color-charcoal)] border border-[var(--color-cream)]"
                  >
                    {use}
                  </span>
                ))}
              </div>
            </section>

            {/* Rental Terms */}
            <section className="bg-[var(--color-off-white)] p-6 md:p-8">
              <h2 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-semibold text-[var(--color-charcoal)] mb-4">
                Rental Terms & Conditions
              </h2>
              <ul className="space-y-2 text-[var(--color-stone)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-deep-green)]">•</span>
                  <span>Valid driving license required (minimum 1 year old)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-deep-green)]">•</span>
                  <span>Security deposit applicable (refundable)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-deep-green)]">•</span>
                  <span>Helmet and basic toolkit included</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-deep-green)]">•</span>
                  <span>Fuel not included - return with same fuel level</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-deep-green)]">•</span>
                  <span>24/7 roadside assistance available</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--color-deep-green)]">•</span>
                  <span>Multi-day rental discounts available</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-[var(--color-off-white)] p-6 md:p-8 shadow-lg border border-[var(--color-cream)]">
              <div className="space-y-4 mb-6">
                <div className="flex justify-between py-3 border-b border-[var(--color-cream)]">
                  <span className="text-[var(--color-stone)]">Type</span>
                  <span className="font-semibold text-[var(--color-charcoal)]">{bike.type}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-[var(--color-cream)]">
                  <span className="text-[var(--color-stone)]">Engine</span>
                  <span className="font-semibold text-[var(--color-charcoal)]">{bike.engine}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-[var(--color-cream)]">
                  <span className="text-[var(--color-stone)]">Mileage</span>
                  <span className="font-semibold text-[var(--color-charcoal)]">{bike.mileage}</span>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href="tel:+918894491000"
                  className="flex items-center justify-center gap-2 w-full py-4 bg-[var(--color-deep-green)] text-white text-center font-semibold text-lg hover:bg-[var(--color-forest)] transition-colors duration-300"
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
                  Call to Book
                </a>
                <a
                  href="https://wa.me/918894491000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-4  text-center font-semibold text-lg bg-stone-300 hover:bg-stone-200 transition-colors duration-300"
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

              <div className="mt-6 pt-6 border-t border-[var(--color-cream)]">
                <p className="text-xs text-[var(--color-stone)] text-center">
                  <strong>Multi-day Discounts:</strong><br />
                  5+ days: 10% off | 10+ days: 15% off
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back to All Bikes */}
        <div className="mt-16 text-center">
          <Link
            href="/bike-rentals"
            className="inline-flex items-center gap-2 text-[var(--color-deep-green)] hover:text-[var(--color-forest)] font-medium transition-colors"
          >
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
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to All Bikes
          </Link>
        </div>
      </div>
    </main>
  );
}
