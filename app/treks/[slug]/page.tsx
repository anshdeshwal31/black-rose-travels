import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

// Trek data
const treksData: Record<string, any> = {
  "kheerganga-trek": {
    name: "Kheerganga Trek",
    duration: "2 Days / 1 Night",
    difficulty: "Easy",
    altitude: "2,960m (9,711 ft)",
    image: "/images/mix/pexels-ranjan-simkhada-1263037-2402891.jpg",
    description: "Kheerganga Trek is one of the most popular treks in the Parvati Valley, known for its natural hot springs at the summit. The trek takes you through dense pine forests, alongside the Parvati River, and offers stunning views of the valley.",
    highlights: [
      "Natural hot water springs at the summit",
      "Scenic views of Parvati Valley",
      "Riverside camping experience",
      "Dense pine and deodar forests",
      "Waterfall encounters",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Barshaini to Kheerganga",
        description: "Trek from Barshaini to Kheerganga (12 km, 5-6 hours). Pass through Rudra Nag waterfall and reach the summit for hot springs. Overnight camping.",
      },
      {
        day: "Day 2",
        title: "Kheerganga to Barshaini",
        description: "Descend back to Barshaini after breakfast. Trek completed by afternoon.",
      },
    ],
    included: [
      "Accommodation in camps",
      "All meals (breakfast, lunch, dinner)",
      "Professional trek guide",
      "First aid kit",
      "Forest permits",
    ],
    excluded: [
      "Travel to/from Barshaini",
      "Personal expenses",
      "Insurance",
      "Porter charges",
    ],
  },
  "tosh-trek": {
    name: "Tosh Trek",
    duration: "2 Days / 1 Night",
    difficulty: "Easy",
    altitude: "2,400m (7,874 ft)",
    image: "/images/mix/pexels-julieaagaard-1374064.jpg",
    description: "Tosh is a beautiful village located at the end of Parvati Valley. Known for its serene atmosphere, traditional Himachali architecture, and stunning mountain views, Tosh offers an easy yet rewarding trekking experience.",
    highlights: [
      "Traditional Himachali village experience",
      "Panoramic mountain views",
      "Peaceful and less crowded",
      "Local culture immersion",
      "Beautiful meadows",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Barshaini to Tosh Village",
        description: "Trek from Barshaini to Tosh village (4 km, 2 hours). Explore the village, interact with locals. Overnight stay in guesthouse.",
      },
      {
        day: "Day 2",
        title: "Tosh Village Exploration & Return",
        description: "Morning village walk, visit viewpoints. Return trek to Barshaini by afternoon.",
      },
    ],
    included: [
      "Accommodation in local guesthouse",
      "All meals (breakfast, lunch, dinner)",
      "Trek guide",
      "Forest permits",
    ],
    excluded: [
      "Travel to/from Barshaini",
      "Personal expenses",
      "Insurance",
    ],
  },
  "sar-pass-trek": {
    name: "Sar Pass Trek",
    duration: "5 Days / 4 Nights",
    difficulty: "Moderate",
    altitude: "4,220m (13,845 ft)",
    image: "/images/mix/pexels-rohan-shahi-1280345-2443865.jpg",
    description: "Sar Pass is one of the most thrilling treks in Himachal Pradesh, offering snow trekking, alpine meadows, and breathtaking mountain views. This high-altitude trek is perfect for those seeking adventure and natural beauty.",
    highlights: [
      "High altitude mountain pass crossing",
      "Snow trekking experience",
      "Beautiful alpine meadows",
      "Stunning Himalayan panoramas",
      "Camping under the stars",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Kasol to Grahan Village",
        description: "Drive to trek base and start trekking to Grahan village (9 km, 5 hours). Overnight camping.",
      },
      {
        day: "Day 2",
        title: "Grahan to Padri",
        description: "Trek through dense forests to Padri campsite (7 km, 4-5 hours). Overnight camping.",
      },
      {
        day: "Day 3",
        title: "Padri to Sar Pass to Biskeri Thach",
        description: "Early morning start for Sar Pass crossing. Descend to Biskeri Thach (12 km, 7-8 hours). Overnight camping.",
      },
      {
        day: "Day 4",
        title: "Biskeri Thach to Barshaini",
        description: "Final descent to Barshaini (10 km, 4-5 hours). Drive back to Kasol.",
      },
    ],
    included: [
      "All camping equipment",
      "All meals during trek",
      "Professional trek leader and support staff",
      "First aid kit and oxygen cylinder",
      "Forest permits and camping charges",
    ],
    excluded: [
      "Travel to/from Kasol",
      "Personal trekking gear",
      "Insurance",
      "Porter for personal bags",
    ],
  },
  "chandrakhani-trek": {
    name: "Chandrakhani Trek",
    duration: "3 Days / 2 Nights",
    difficulty: "Easy to Moderate",
    altitude: "3,660m (12,008 ft)",
    image: "/images/mix/pexels-mohan-kumar-khangar-1281090-2445504.jpg",
    description: "Chandrakhani Pass offers spectacular 360-degree views of the Pir Panjal, Dhauladhar, and Parvati ranges. The trek passes through oak and deodar forests, traditional villages, and open meadows.",
    highlights: [
      "360-degree mountain panoramas",
      "Oak and deodar forests",
      "Traditional Himalayan villages",
      "Views of multiple mountain ranges",
      "Cultural immersion",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Naggar to Rumsu Village",
        description: "Trek from Naggar through villages and forests to Rumsu (6 km, 3-4 hours). Overnight camping.",
      },
      {
        day: "Day 2",
        title: "Rumsu to Chandrakhani Pass to Naggar",
        description: "Early morning trek to Chandrakhani Pass summit. Enjoy panoramic views. Descend to Naggar (14 km, 7-8 hours).",
      },
    ],
    included: [
      "Camping accommodation",
      "All meals during trek",
      "Trek guide",
      "First aid kit",
      "Forest permits",
    ],
    excluded: [
      "Travel to/from Naggar",
      "Personal expenses",
      "Insurance",
    ],
  },
  "hamta-pass-trek": {
    name: "Hamta Pass Trek",
    duration: "4 Days / 3 Nights",
    difficulty: "Moderate",
    altitude: "4,270m (14,009 ft)",
    image: "/images/mix/pexels-temo-1574843.jpg",
    description: "Hamta Pass Trek is a dramatic crossover trek from the lush green Kullu Valley to the barren Lahaul Valley. The trek offers diverse landscapes, from dense forests to alpine meadows to rocky terrain.",
    highlights: [
      "Dramatic landscape transitions",
      "Chandratal Lake (optional extension)",
      "Valley crossing experience",
      "Alpine meadows and glaciers",
      "Stunning mountain views",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Manali to Chika via Jobra",
        description: "Drive to Jobra, trek to Chika campsite (4 km, 2-3 hours). Overnight camping.",
      },
      {
        day: "Day 2",
        title: "Chika to Balu ka Ghera",
        description: "Trek through forests and meadows to Balu ka Ghera (6 km, 4-5 hours). Overnight camping.",
      },
      {
        day: "Day 3",
        title: "Balu ka Ghera to Hamta Pass to Shea Goru",
        description: "Cross Hamta Pass, descend to Shea Goru in Lahaul Valley (9 km, 6-7 hours). Overnight camping.",
      },
      {
        day: "Day 4",
        title: "Shea Goru to Chatru, Drive to Manali",
        description: "Trek to Chatru, drive back to Manali via Rohtang Pass (4 km trek, 4-5 hours drive).",
      },
    ],
    included: [
      "All camping equipment and tents",
      "All meals during trek",
      "Experienced trek leader",
      "First aid and safety equipment",
      "Forest permits and fees",
    ],
    excluded: [
      "Travel to/from Manali",
      "Personal trekking gear",
      "Insurance",
      "Porter charges",
    ],
  },
  "triund-trek": {
    name: "Triund Trek",
    duration: "2 Days / 1 Night",
    difficulty: "Easy",
    altitude: "2,828m (9,278 ft)",
    image: "/images/mix/pexels-packermann-1666012.jpg",
    description: "Triund is the most popular beginner-friendly trek near Dharamshala. Offering stunning views of the Dhauladhar range and Kangra Valley, this short trek is perfect for first-time trekkers and families.",
    highlights: [
      "Beginner-friendly trail",
      "Dhauladhar mountain range views",
      "Starlit camping experience",
      "Sunrise and sunset views",
      "Accessible year-round",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "McLeodganj to Triund",
        description: "Trek from McLeodganj to Triund (9 km, 4-5 hours). Enjoy sunset views. Overnight camping.",
      },
      {
        day: "Day 2",
        title: "Triund to McLeodganj",
        description: "Watch sunrise, descend back to McLeodganj after breakfast (9 km, 3-4 hours).",
      },
    ],
    included: [
      "Camping accommodation",
      "All meals (dinner, breakfast)",
      "Trek guide",
      "Forest permits",
    ],
    excluded: [
      "Travel to/from McLeodganj",
      "Lunch on Day 2",
      "Personal expenses",
      "Insurance",
    ],
  },
};

export default async function TrekDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trek = treksData[slug];

  if (!trek) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Image Section */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <Image
          src={trek.image}
          alt={trek.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Trek Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 pb-12 md:pb-16">
          <div className="container mx-auto px-4">
            <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-4">
              {trek.name}
            </h1>
            <div className="flex flex-wrap gap-3 md:gap-4">
              <span className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[var(--color-deep-green)] font-semibold">
                {trek.duration}
              </span>
              <span className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[var(--color-charcoal)] font-semibold">
                {trek.difficulty}
              </span>
              <span className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full text-[var(--color-charcoal)] font-semibold">
                {trek.altitude}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview */}
            <section>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-[var(--color-charcoal)] mb-4">
                Overview
              </h2>
              <p className="text-[var(--color-stone)] text-base md:text-lg leading-relaxed">
                {trek.description}
              </p>
            </section>

            {/* Highlights */}
            <section>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-[var(--color-charcoal)] mb-6">
                Trek Highlights
              </h2>
              <ul className="space-y-3">
                {trek.highlights.map((highlight: string, index: number) => (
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
                    <span className="text-[var(--color-stone)] text-base md:text-lg">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Itinerary */}
            <section>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-[var(--color-charcoal)] mb-6">
                Itinerary
              </h2>
              <div className="space-y-6">
                {trek.itinerary.map((day: any, index: number) => (
                  <div key={index} className="border-l-4 border-[var(--color-deep-green)] pl-6 py-2">
                    <h3 className="font-semibold text-xl text-[var(--color-charcoal)] mb-2">
                      {day.day}: {day.title}
                    </h3>
                    <p className="text-[var(--color-stone)] text-base leading-relaxed">
                      {day.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--color-charcoal)] mb-4">
                  What's Included
                </h3>
                <ul className="space-y-2">
                  {trek.included.map((item: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-[var(--color-deep-green)] text-xl">✓</span>
                      <span className="text-[var(--color-stone)]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--color-charcoal)] mb-4">
                  What's Not Included
                </h3>
                <ul className="space-y-2">
                  {trek.excluded.map((item: string, index: number) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-[var(--color-stone)] text-xl">✗</span>
                      <span className="text-[var(--color-stone)]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-[var(--color-off-white)] p-6 md:p-8 shadow-lg">
              <div className="space-y-4 mb-6">
                <div className="flex justify-between py-3 border-b border-[var(--color-cream)]">
                  <span className="text-[var(--color-stone)]">Duration</span>
                  <span className="font-semibold text-[var(--color-charcoal)]">{trek.duration}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-[var(--color-cream)]">
                  <span className="text-[var(--color-stone)]">Difficulty</span>
                  <span className="font-semibold text-[var(--color-charcoal)]">{trek.difficulty}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-[var(--color-cream)]">
                  <span className="text-[var(--color-stone)]">Max Altitude</span>
                  <span className="font-semibold text-[var(--color-charcoal)]">{trek.altitude}</span>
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
                  Call Us Now
                </a>
                <a
                  href="https://wa.me/918894491000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-4 text-center font-semibold text-lg bg-stone-300 hover:bg-stone-200 transition-colors duration-300"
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

              <p className="text-[var(--color-stone)] text-sm text-center mt-6">
                Call us for customized packages and group bookings
              </p>
            </div>
          </div>
        </div>

        {/* Back to All Treks */}
        <div className="mt-16 text-center">
          <Link
            href="/treks"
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
            Back to All Treks
          </Link>
        </div>
      </div>
    </main>
  );
}
