"use client";

import { useRef, use } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

// Tour data with full details
const tourData: Record<string, any> = {
  "kashmir-paradise": {
    name: "Kashmir Paradise",
    tagline: "The Valley of Eternal Spring",
    description:
      "Immerse yourself in the ethereal beauty of Kashmir, where snow-capped peaks embrace verdant valleys, and centuries-old traditions blend seamlessly with breathtaking natural splendor.",
    duration: "6 Days",
    nights: "5 Nights",
    groupSize: "2-12 People",
    difficulty: "Easy",
    price: "₹35,000",
    priceNote: "per person (twin sharing)",
    heroImage: "/images/kashmir/pexels-shubhendu-singh-1278012-2439787.jpg",
    gallery: [
      "/images/kashmir/pexels-qaarif-11065148.jpg",
      "/images/kashmir/pexels-medusa-14871529.jpg",
      "/images/kashmir/pexels-sam-clickx-24038849-20789234.jpg",
    ],
    highlights: [
      "Shikara ride on Dal Lake at sunset",
      "Stay in traditional Kashmiri houseboat",
      "Explore Mughal Gardens - Nishat, Shalimar, Chashme Shahi",
      "Gondola ride in Gulmarg meadows",
      "Visit Betaab Valley and Aru Valley in Pahalgam",
      "Experience Kashmiri cuisine and local culture",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Srinagar",
        activities: [
          "Welcome to the paradise on earth",
          "Transfer from Srinagar Airport to houseboat/hotel on Dal Lake",
          "Check-in and settle into your accommodation",
          "Evening Shikara ride on glimmering Dal Lake waters",
          "Watch the sunset paint the sky in hues of gold and crimson",
        ],
        meals: "Dinner",
        accommodation: "Houseboat/Hotel",
      },
      {
        day: 2,
        title: "Srinagar Sightseeing",
        activities: [
          "Visit Nishat Bagh (Garden of Pleasure) - terraced Mughal garden",
          "Explore Shalimar Bagh (Abode of Love) with cascading fountains",
          "Discover Chashme Shahi (Royal Spring) garden",
          "Visit Shankaracharya Temple for panoramic valley views",
          "Explore local markets in Lal Chowk",
          "Evening at leisure",
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Houseboat/Hotel",
      },
      {
        day: 3,
        title: "Srinagar to Gulmarg",
        activities: [
          "Drive to Gulmarg (90km, 2.5 hours) - Meadow of Flowers",
          "Take Gondola cable car ride to Apharwat Peak",
          "Enjoy spectacular views of snow-clad mountains",
          "Optional horse riding through alpine meadows",
          "Explore the flower-carpeted landscape",
          "Overnight in Gulmarg",
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Gulmarg",
      },
      {
        day: 4,
        title: "Gulmarg to Pahalgam",
        activities: [
          "Journey to Pahalgam (140km, 4 hours) - Valley of Shepherds",
          "En-route visit ancient Awantipora ruins",
          "See seasonal saffron fields",
          "Explore picturesque Betaab Valley",
          "Visit Aru Valley with pine forests and meadows",
          "Enjoy the crystal-clear Lidder River views",
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Pahalgam",
      },
      {
        day: 5,
        title: "Pahalgam to Srinagar",
        activities: [
          "Morning at leisure by Lidder River",
          "Optional pony ride to Baisaran (Mini Switzerland)",
          "Drive back to Srinagar after lunch",
          "Shopping for Kashmiri handicrafts and Pashmina shawls",
          "Browse traditional papier-mâché items",
          "Farewell dinner with local Kashmiri Wazwan cuisine",
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Srinagar",
      },
      {
        day: 6,
        title: "Departure from Srinagar",
        activities: [
          "Breakfast at hotel",
          "Check out from accommodation",
          "Transfer to Srinagar Airport",
          "Depart with cherished memories of Kashmir",
        ],
        meals: "Breakfast",
        accommodation: "N/A",
      },
    ],
    inclusions: [
      "5 nights accommodation in hotels/houseboat",
      "Daily breakfast and dinner",
      "All transfers and sightseeing in private vehicle",
      "Shikara ride on Dal Lake",
      "Driver allowances, toll taxes, and parking",
      "All applicable hotel taxes",
      "24/7 travel assistance",
    ],
    exclusions: [
      "Airfare/train tickets to and from Srinagar",
      "Gondola cable car tickets in Gulmarg",
      "Lunch and any meals not mentioned",
      "Pony rides and adventure activities",
      "Entry fees to monuments and gardens",
      "Personal expenses and tips",
      "Travel insurance",
      "Anything not mentioned in inclusions",
    ],
    bestTime: "April to October (Summer) or December to February (Winter/Snow)",
    thingsToCarry: [
      "Warm clothing and jackets",
      "Comfortable walking shoes",
      "Sunscreen and sunglasses",
      "Personal medications",
      "Camera and chargers",
      "Valid ID proofs",
    ],
  },
  "ladakh-expedition": {
    name: "Ladakh Expedition",
    tagline: "Where Earth Meets Sky",
    description:
      "Embark on an extraordinary journey through the highest motorable roads on earth, where ancient Buddhist monasteries cling to cliffsides, and turquoise lakes mirror the endless sky.",
    duration: "10 Days",
    nights: "9 Nights",
    groupSize: "2-10 People",
    difficulty: "Moderate",
    price: "₹55,000",
    priceNote: "per person (twin sharing)",
    heroImage: "/images/leh-ladakh/pexels-vijit-bagh-3435480-5414576.jpg",
    gallery: [
      "/images/leh-ladakh/pexels-tkirkgoz-14557594.jpg",
      "/images/leh-ladakh/pexels-rajendra-2702627.jpg",
      "/images/leh-ladakh/pexels-abhilash-mishra-190481-1539702.jpg",
    ],
    highlights: [
      "Cross Khardung La - world's highest motorable road",
      "Witness the magical blue waters of Pangong Lake",
      "Explore ancient monasteries - Thiksey, Hemis, Diskit",
      "Experience the double-humped Bactrian camels in Nubra",
      "Drive through dramatic landscapes and high passes",
      "Acclimatization stops for safe high-altitude travel",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Manali",
        activities: [
          "Arrive in Manali and check into your hotel",
          "Rest and prepare for the epic journey ahead",
          "Evening briefing about road conditions and altitude acclimatization",
          "Explore Mall Road or Old Manali at leisure"
        ],
        meals: "Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 2,
        title: "Manali to Jispa",
        activities: [
          "Begin expedition through the newly built Atal Tunnel",
          "Drive through the stunning Lahaul Valley with dramatic landscapes",
          "Stop at Sissu waterfall and Deepak Tal lake",
          "Reach Jispa on the banks of Bhaga River"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Jispa",
      },
      {
        day: 3,
        title: "Jispa to Sarchu",
        activities: [
          "Cross the spectacular Baralacha La Pass (16,040 ft)",
          "Enjoy views of Suraj Tal and Deepak Tal lakes",
          "Experience the moonscape with dramatic color changes",
          "Reach Sarchu at the Himachal-Ladakh boundary (14,070 ft)"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Camp in Sarchu",
      },
      {
        day: 4,
        title: "Sarchu to Leh",
        activities: [
          "Navigate 21 hairpin bends of the famous Gata Loops",
          "Cross Nakee La, Lachung La, and Tanglang La (17,582 ft)",
          "Descend into the beautiful Indus Valley",
          "Evening at leisure for rest and acclimatization in Leh"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Leh",
      },
      {
        day: 5,
        title: "Leh Acclimatization & Local Sightseeing",
        activities: [
          "Visit Shanti Stupa for panoramic views of Leh",
          "Explore the historic Leh Palace",
          "Pay respects at the Hall of Fame war museum",
          "Drive to Magnetic Hill and witness the optical illusion",
          "Visit Gurudwara Pathar Sahib",
          "See confluence of Indus and Zanskar rivers at Sangam"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Leh",
      },
      {
        day: 6,
        title: "Leh to Nubra Valley via Khardung La",
        activities: [
          "Cross legendary Khardung La Pass (18,380 ft) - world's highest motorable road",
          "Descend into enchanting Nubra Valley",
          "Visit ancient Diskit Monastery with 106-ft Maitreya Buddha statue",
          "Experience sand dunes at Hunder",
          "Ride double-humped Bactrian camels"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Camp/Hotel in Nubra",
      },
      {
        day: 7,
        title: "Nubra Valley to Pangong Lake",
        activities: [
          "Take scenic route to Pangong via Shyok Valley",
          "Enjoy adventure through ever-changing landscapes",
          "Arrive at Pangong Tso (14,270 ft)",
          "Witness the lake changing colors from azure to sapphire",
          "Watch sunset paint the sky over crystalline waters"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Camp near Pangong",
      },
      {
        day: 8,
        title: "Pangong Lake to Leh",
        activities: [
          "Wake up to mesmerizing sunrise over Pangong Lake",
          "Drive back to Leh via Changla Pass (17,590 ft)",
          "Visit famous Thiksey Monastery resembling Potala Palace",
          "Evening leisure in Leh for shopping and cafes"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Leh",
      },
      {
        day: 9,
        title: "Leh - Leisure Day",
        activities: [
          "Free day to rest and explore at your own pace",
          "Visit local market for souvenirs and handicrafts",
          "Optional visit to Hemis or Shey Palace monasteries",
          "Optional river rafting on the Zanskar River",
          "Optional Ladakhi cooking class"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Leh",
      },
      {
        day: 10,
        title: "Departure from Leh",
        activities: [
          "Breakfast at hotel",
          "Transfer to Leh Airport for onward journey",
          "Depart with lifetime memories from the Land of High Passes"
        ],
        meals: "Breakfast",
        accommodation: "N/A",
      },
    ],
    inclusions: [
      "9 nights accommodation in hotels/camps",
      "Daily breakfast and dinner",
      "All transfers in private vehicle (Tempo Traveller/SUV)",
      "Experienced driver with allowances",
      "All toll taxes, parking, and permits",
      "Inner Line Permits for restricted areas",
      "Oxygen cylinder and first aid in vehicle",
      "24/7 travel assistance",
    ],
    exclusions: [
      "Airfare to and from Leh",
      "Lunch and beverages",
      "Camel ride in Nubra Valley",
      "Entry fees to monasteries and monuments",
      "Adventure activities (rafting, etc.)",
      "Personal expenses and tips",
      "Travel insurance (highly recommended)",
      "Anything not mentioned in inclusions",
    ],
    bestTime: "May to September (Roads open, pleasant weather)",
    thingsToCarry: [
      "Warm layered clothing (temperatures can drop)",
      "Sunscreen SPF 50+ and lip balm",
      "Sunglasses and sun hat",
      "Personal medications and basic first aid",
      "Diamox for altitude sickness (consult doctor)",
      "Power bank and camera",
      "Valid ID and permits",
    ],
  },
  "spiti-odyssey": {
    name: "Spiti Odyssey",
    tagline: "The Cold Desert Kingdom",
    description:
      "Venture into the mystical Spiti Valley, a land frozen in time where ancient monasteries perch on cliffsides, starlit nights illuminate fossil villages, and every turn reveals a landscape more stunning than the last.",
    duration: "8 Days",
    nights: "7 Nights",
    groupSize: "2-10 People",
    difficulty: "Challenging",
    price: "₹45,000",
    priceNote: "per person (twin sharing)",
    heroImage: "/images/spiti/pexels-dtanpt-15804657.jpg",
    gallery: [
      "/images/spiti/pexels-nikhlesh-tyagi-1610382-14095829.jpg",
      "/images/spiti/pexels-simarphotos-23476471.jpg",
      "/images/spiti/pexels-prajwalmalvephotography-28238634.jpg",
    ],
    highlights: [
      "Visit Key Monastery - iconic 1000-year-old monastery",
      "Camp by the pristine Chandratal Lake",
      "Send postcards from Hikkim - world's highest post office",
      "Explore Langza fossil village with Buddha statue",
      "Cross Kunzum Pass with prayer flags",
      "Experience the raw, untouched beauty of cold desert",
    ],
    itinerary: [
      {
        day: 1,
        title: "Chandigarh to Shimla",
        activities: [
          "Pick up from Chandigarh railway station or airport",
          "Scenic drive to Shimla through mountain roads",
          "Enjoy views of pine forests and terraced fields",
          "Evening at leisure on historic Mall Road",
          "Overnight stay in Shimla"
        ],
        meals: "Dinner",
        accommodation: "Hotel in Shimla",
      },
      {
        day: 2,
        title: "Shimla to Kalpa",
        activities: [
          "Drive through apple orchards of Kinnaur Valley",
          "Stop at Roghi Village for panoramic views",
          "Visit dramatic Suicide Point for gorge views",
          "Reach Kalpa with stunning Kinner Kailash views",
          "Evening at leisure enjoying mountain scenery"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Kalpa",
      },
      {
        day: 3,
        title: "Kalpa to Tabo",
        activities: [
          "Journey deeper into Spiti along Sutlej River",
          "Cross confluence of Sutlej and Spiti rivers",
          "Visit Tabo Monastery - UNESCO World Heritage Site",
          "Explore ancient murals and scriptures dating 1000 years",
          "Experience the mystical atmosphere of this sacred place"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Homestay/Hotel in Tabo",
      },
      {
        day: 4,
        title: "Tabo to Kaza via Dhankar",
        activities: [
          "Visit Dhankar Monastery perched on cliff edge",
          "Optional trek to serene Dhankar Lake",
          "Continue to Kaza - headquarters of Spiti",
          "Evening free to explore Kaza market",
          "Acclimatize to the high altitude"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Kaza",
      },
      {
        day: 5,
        title: "Kaza Local Sightseeing",
        activities: [
          "Visit iconic Key Monastery - largest in Spiti Valley",
          "Explore Kibber Village (14,200 ft) - one of the highest inhabited villages",
          "Cross Chicham Bridge - Asia's highest suspension bridge",
          "Visit Langza Village with giant Buddha statue and fossils",
          "Send postcards from Hikkim - world's highest post office"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Kaza",
      },
      {
        day: 6,
        title: "Kaza to Chandratal",
        activities: [
          "Drive to legendary Chandratal Lake (Moon Lake)",
          "Cross Kunzum Pass adorned with colorful prayer flags",
          "Witness the crescent-shaped lake changing colors",
          "Camp near the lake at 14,100 ft altitude",
          "Experience world-class stargazing under clear skies"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Camp near Chandratal",
      },
      {
        day: 7,
        title: "Chandratal to Manali",
        activities: [
          "Enjoy magical sunrise at the lake",
          "Drive to Manali via Kunzum Pass",
          "Descend through Atal Tunnel",
          "Experience dramatic landscape change to lush green valleys",
          "Evening at leisure in Manali"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 8,
        title: "Manali to Chandigarh - Departure",
        activities: [
          "Breakfast at hotel",
          "Drive back to Chandigarh via scenic Kullu Valley",
          "Tour concludes with drop at Chandigarh",
          "Carry memories of Spiti's mystical beauty forever"
        ],
        meals: "Breakfast",
        accommodation: "N/A",
      },
    ],
    inclusions: [
      "7 nights accommodation in hotels/homestays/camps",
      "Daily breakfast and dinner",
      "All transfers in private vehicle (SUV/Tempo Traveller)",
      "Driver allowances, toll taxes, and parking",
      "Inner Line Permits for restricted areas",
      "Basic first aid and oxygen cylinder in vehicle",
      "Experienced driver familiar with terrain",
      "24/7 travel assistance",
    ],
    exclusions: [
      "Transportation from your city to Chandigarh",
      "Lunch and beverages",
      "Entry fees to monasteries",
      "Personal expenses and tips",
      "Travel and medical insurance",
      "Camera fees at monasteries",
      "Any activities not mentioned",
      "Anything not in inclusions",
    ],
    bestTime: "May to October (Roads are closed in winter)",
    thingsToCarry: [
      "Warm winter clothing even in summer",
      "High SPF sunscreen and sunglasses",
      "Personal medications",
      "Torch/flashlight for camps",
      "Power bank and camera",
      "Reusable water bottle",
      "Valid photo ID",
    ],
  },
  "shimla-manali-kasol": {
    name: "Shimla Manali Kasol",
    tagline: "The Classic Himalayan Trail",
    description:
      "The perfect introduction to the Himalayas covering colonial Shimla, adventurous Manali, and bohemian Kasol in one scenic journey through pine forests, snow valleys, and riverside camps.",
    duration: "7 Days",
    nights: "6 Nights",
    groupSize: "2-15 People",
    difficulty: "Easy",
    price: "₹28,000",
    priceNote: "per person (twin sharing)",
    heroImage: "/images/himachal/pexels-simarphotos-25753265.jpg",
    gallery: [
      "/images/shimla/pexels-ankiyay-2528431.jpg",
      "/images/manali/pexels-mithulvarshan-3276841.jpg",
      "/images/kasol/pexels-ajay-donga-1113836-2140513.jpg",
    ],
    highlights: [
      "Walk on Mall Road Shimla with colonial architecture",
      "Solang Valley adventure activities and snow point",
      "Kasol cafes and Parvati Valley exploration",
      "Kullu Valley scenic drives and shawl shopping",
      "Visit Hadimba Temple and Vashisht hot springs",
      "Experience the hippie culture of Old Manali",
    ],
    itinerary: [
      {
        day: 1,
        title: "Chandigarh/Delhi to Shimla",
        activities: [
          "Morning pickup from Chandigarh or Delhi",
          "Scenic drive through mountain roads with photo stops",
          "Check into hotel in Shimla",
          "Evening free to explore Mall Road, Ridge, and Christ Church",
          "Experience the colonial charm of this hill station"
        ],
        meals: "Dinner",
        accommodation: "Hotel in Shimla",
      },
      {
        day: 2,
        title: "Shimla Sightseeing",
        activities: [
          "Visit Kufri for snow activities (seasonal)",
          "Explore Green Valley with its lush scenery",
          "Visit Jakhoo Temple for panoramic city views",
          "Walk through the Ridge and Scandal Point",
          "Shop at Lakkar Bazaar for wooden handicrafts",
          "Evening leisure at Mall Road"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Shimla",
      },
      {
        day: 3,
        title: "Shimla to Manali",
        activities: [
          "Drive to Manali via scenic Kullu Valley",
          "Stop at Pandoh Dam for photos",
          "Visit Sundar Nagar Lake",
          "Explore Kullu Shawl Factory",
          "Enjoy beautiful Beas River views",
          "Check into hotel in Manali"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 4,
        title: "Manali Local Sightseeing",
        activities: [
          "Visit Hadimba Devi Temple set in deodar forest",
          "Explore Vashisht Temple with natural hot water springs",
          "Visit Club House for recreational activities",
          "Walk through charming Old Manali lanes",
          "Evening free at Mall Road for shopping and cafes"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 5,
        title: "Solang Valley Excursion",
        activities: [
          "Full day at Solang Valley",
          "Try paragliding for aerial views (at own cost)",
          "Experience zorbing on the slopes",
          "Enjoy snow activities (seasonal, at own cost)",
          "Optional visit to Atal Tunnel",
          "Return to hotel in evening"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 6,
        title: "Manali to Kasol",
        activities: [
          "Check out and drive to Kasol in Parvati Valley",
          "Explore Kasol Market with its unique vibe",
          "Experience riverside cafes and Parvati River views",
          "Optional walk to Chalal Village",
          "Evening bonfire at camp"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Camp/Hotel in Kasol",
      },
      {
        day: 7,
        title: "Kasol to Chandigarh/Delhi - Departure",
        activities: [
          "Morning at leisure by the riverside",
          "Enjoy breakfast with mountain views",
          "Drive back to Chandigarh/Delhi for drop",
          "Tour ends with beautiful memories of Himachal"
        ],
        meals: "Breakfast",
        accommodation: "N/A",
      },
    ],
    inclusions: [
      "6 nights accommodation in hotels/camps",
      "Daily breakfast and dinner",
      "All transfers in private vehicle",
      "Driver allowances, toll, and parking",
      "Bonfire at Kasol camp",
      "All applicable taxes",
      "24/7 travel assistance",
    ],
    exclusions: [
      "Lunch and beverages",
      "Adventure activities in Solang Valley",
      "Entry fees to monuments",
      "Personal expenses and tips",
      "Travel insurance",
      "Anything not mentioned in inclusions",
    ],
    bestTime: "March to June (Spring/Summer) or October to February (Winter/Snow)",
    thingsToCarry: [
      "Warm clothing and jackets",
      "Comfortable shoes for walking",
      "Sunscreen and sunglasses",
      "Personal medications",
      "Camera and chargers",
      "Valid ID proofs",
    ],
  },
  "kasol-kheerganga": {
    name: "Kasol Kheerganga Trek",
    tagline: "Into the Parvati Valley",
    description:
      "A short escape into the magical Parvati Valley featuring the rejuvenating hot springs of Kheerganga and the hippie haven of Kasol with its riverside cafes and mountain vibes.",
    duration: "4 Days",
    nights: "3 Nights",
    groupSize: "2-15 People",
    difficulty: "Moderate",
    price: "₹15,000",
    priceNote: "per person (twin sharing)",
    heroImage: "/images/kasol/pexels-ajay-donga-1113836-2140513.jpg",
    gallery: [
      "/images/himachal/pexels-simarphotos-27775799.jpg",
      "/images/himachal/pexels-vikashkr50-18646435.jpg",
      "/images/himachal/pexels-yogendras31-13979460.jpg",
    ],
    highlights: [
      "Trek to Kheerganga with natural hot springs",
      "Riverside camping in Parvati Valley",
      "Explore Tosh Village and waterfall",
      "Kasol cafe hopping and market shopping",
      "Chalal Village walk through pine forests",
      "Bonfire nights under starry skies",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kasol",
        activities: [
          "Arrival at Kasol - the backpacker's paradise",
          "Check into hotel or riverside camp",
          "Explore Kasol Market with Israeli cafes and hippie shops",
          "Walk along the beautiful Parvati River",
          "Evening at leisure enjoying laid-back mountain vibes"
        ],
        meals: "Dinner",
        accommodation: "Hotel/Camp in Kasol",
      },
      {
        day: 2,
        title: "Kasol to Kheerganga Trek",
        activities: [
          "Early breakfast and drive to Barshaini",
          "Start the 10-12 km trek to Kheerganga",
          "Walk through beautiful forests and waterfalls",
          "Reach camp and settle in",
          "Relax in natural hot water springs",
          "Enjoy stunning mountain views from camp"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Camp in Kheerganga",
      },
      {
        day: 3,
        title: "Kheerganga to Tosh Village",
        activities: [
          "Wake up to stunning morning mountain views",
          "Breakfast at camp",
          "Trek back down to Barshaini",
          "Drive to scenic Tosh Village",
          "Explore the charming village streets",
          "Visit beautiful Tosh Waterfall",
          "Enjoy cafes with spectacular valley views"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Tosh",
      },
      {
        day: 4,
        title: "Tosh to Kasol - Departure",
        activities: [
          "Breakfast with panoramic mountain views",
          "Return to Kasol at leisure",
          "Free time for shopping and souvenirs",
          "Final cafe visits and riverside moments",
          "Depart with memories of magical Parvati Valley"
        ],
        meals: "Breakfast",
        accommodation: "N/A",
      },
    ],
    inclusions: [
      "3 nights accommodation in hotels/camps",
      "Daily breakfast and dinner",
      "Kheerganga trek guide",
      "All transfers in local vehicle",
      "Bonfire (weather permitting)",
      "First aid during trek",
      "24/7 travel assistance",
    ],
    exclusions: [
      "Transportation to/from Kasol",
      "Lunch and beverages",
      "Personal trekking gear",
      "Personal expenses",
      "Travel insurance",
      "Anything not in inclusions",
    ],
    bestTime: "March to June or September to November (Avoid monsoon)",
    thingsToCarry: [
      "Trekking shoes and comfortable clothes",
      "Warm layers and rain jacket",
      "Sunscreen and cap",
      "Water bottle and energy bars",
      "Torch and power bank",
      "Personal medications",
      "Valid ID",
    ],
  },
  "jibhi-tirthan-escape": {
    name: "Jibhi Tirthan Escape",
    tagline: "Hidden Gems of Himachal",
    description:
      "Explore the lesser-known treasures of Himachal - from the fairy-tale village of Jibhi to the pristine Tirthan Valley, with treks through alpine meadows and peaceful riverside stays.",
    duration: "7 Days",
    nights: "6 Nights",
    groupSize: "2-12 People",
    difficulty: "Easy",
    price: "₹32,000",
    priceNote: "per person (twin sharing)",
    heroImage: "/images/himachal/pexels-janikbutz-5366526.jpg",
    gallery: [
      "/images/himachal/pexels-wanderinglenses-15196861.jpg",
      "/images/himachal/pexels-simarphotos-24838509.jpg",
      "/images/manali/pexels-mithulvarshan-3276841.jpg",
    ],
    highlights: [
      "Trek to Serolsar Lake through Jalori Pass",
      "Explore Jibhi Waterfall and mini Thailand",
      "Riverside stay in Tirthan Valley",
      "Visit ancient Chehni Kothi tower",
      "Kasol and Manali sightseeing",
      "Experience offbeat Himachal villages",
    ],
    itinerary: [
      {
        day: 1,
        title: "Chandigarh/Delhi to Jibhi",
        activities: [
          "Drive to Jibhi via scenic Aut Tunnel",
          "Check into cozy homestay or boutique hotel",
          "Evening walk to stunning Jibhi Waterfall",
          "Explore the quaint village lanes",
          "Relax by the riverside with mountain views"
        ],
        meals: "Dinner",
        accommodation: "Homestay in Jibhi",
      },
      {
        day: 2,
        title: "Jalori Pass & Serolsar Lake Trek",
        activities: [
          "Drive to Jalori Pass (10,800 ft)",
          "Trek 5 km to sacred Serolsar Lake",
          "Walk through beautiful deodar forests",
          "Enjoy peaceful atmosphere at the lake",
          "Return trek to Jalori Pass",
          "Evening at leisure in Jibhi"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Homestay in Jibhi",
      },
      {
        day: 3,
        title: "Jibhi to Tirthan Valley",
        activities: [
          "Visit Chehni Kothi - 1500-year-old wooden tower",
          "Marvel at ancient architecture and craftsmanship",
          "Drive to pristine Tirthan Valley",
          "Check into riverside resort",
          "Enjoy trout fishing or peaceful nature walks"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Resort in Tirthan",
      },
      {
        day: 4,
        title: "Tirthan Valley to Kasol",
        activities: [
          "Morning at leisure by the crystal-clear river",
          "Drive to Kasol in Parvati Valley",
          "Explore unique Parvati Valley cafes and markets",
          "Optional walk to tranquil Chalal Village",
          "Evening bonfire and stargazing"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel/Camp in Kasol",
      },
      {
        day: 5,
        title: "Kasol - Tosh Village Visit",
        activities: [
          "Day trip to scenic Tosh Village",
          "Optional trek to Chalal Village",
          "Explore mountain-view cafes with great food",
          "Return to Kasol for evening",
          "Enjoy bonfire and music at camp"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel/Camp in Kasol",
      },
      {
        day: 6,
        title: "Kasol to Manali",
        activities: [
          "Drive to Manali via scenic Kullu Valley",
          "Visit ancient Hadimba Temple in deodar forest",
          "Experience Vashisht Kund hot springs",
          "Explore bohemian Old Manali lanes",
          "Evening shopping at Mall Road"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 7,
        title: "Manali Sightseeing & Departure",
        activities: [
          "Optional morning visit to Solang Valley",
          "Breakfast at hotel",
          "Drive back to Chandigarh/Delhi",
          "Tour ends with memories of offbeat Himachal"
        ],
        meals: "Breakfast",
        accommodation: "N/A",
      },
    ],
    inclusions: [
      "6 nights accommodation",
      "Daily breakfast and dinner",
      "All transfers in private vehicle",
      "Trek guide for Serolsar Lake",
      "Driver allowances and tolls",
      "Bonfire at Kasol",
      "24/7 travel assistance",
    ],
    exclusions: [
      "Lunch and beverages",
      "Adventure activities",
      "Entry fees",
      "Personal expenses",
      "Travel insurance",
      "Anything not in inclusions",
    ],
    bestTime: "April to June or September to November",
    thingsToCarry: [
      "Comfortable walking shoes",
      "Warm clothes and jacket",
      "Sunscreen and sunglasses",
      "Camera and chargers",
      "Personal medications",
      "Valid ID",
    ],
  },
  "dharamshala-dalhousie": {
    name: "Dharamshala Dalhousie",
    tagline: "Spiritual Mountains & Colonial Charm",
    description:
      "From the Tibetan spirituality of McLeodganj to the colonial elegance of Dalhousie, experience the mini Switzerland of Khajjiar and the paragliding paradise of Bir Billing.",
    duration: "6 Days",
    nights: "5 Nights",
    groupSize: "2-15 People",
    difficulty: "Easy",
    price: "₹26,000",
    priceNote: "per person (twin sharing)",
    heroImage: "/images/himachal/pexels-wanderinglenses-15196861.jpg",
    gallery: [
      "/images/himachal/pexels-yogendras31-13979460.jpg",
      "/images/mix/pexels-billingphotography-9605458.jpg",
      "/images/mix/pexels-iamankurkhandelwal-4851376.jpg",
    ],
    highlights: [
      "Visit Dalai Lama Temple and monastery",
      "Explore Khajjiar - Mini Switzerland of India",
      "Bhagsunag Waterfall and Tibetan market",
      "Colonial architecture of Dalhousie",
      "Optional paragliding at Bir Billing",
      "St. John Church and Naddi viewpoint",
    ],
    itinerary: [
      {
        day: 1,
        title: "Amritsar to Dharamshala",
        activities: [
          "Pickup from Amritsar station or airport",
          "Optional visit to iconic Golden Temple",
          "Optional Wagah Border flag ceremony",
          "Scenic drive to Dharamshala",
          "Check into hotel in McLeodganj"
        ],
        meals: "Dinner",
        accommodation: "Hotel in Dharamshala",
      },
      {
        day: 2,
        title: "Dharamshala Sightseeing",
        activities: [
          "Visit sacred Dalai Lama Temple Complex",
          "Explore Bhagsunag Temple",
          "Trek to refreshing Bhagsunag Waterfall",
          "Visit historic St. John Church in the Wilderness",
          "Enjoy panoramic views from Naddi Viewpoint",
          "Shop at colorful Tibetan markets"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Dharamshala",
      },
      {
        day: 3,
        title: "Dharamshala to Dalhousie",
        activities: [
          "Drive to colonial Dalhousie",
          "En route visit scenic Panchpula",
          "Stop at historic Subhash Baoli",
          "Check into hotel",
          "Evening walk on charming Mall Road"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Dalhousie",
      },
      {
        day: 4,
        title: "Khajjiar Excursion",
        activities: [
          "Full day excursion to Khajjiar",
          "Experience the 'Mini Switzerland of India'",
          "Walk around picturesque Khajjiar Lake",
          "Enjoy lush green meadows surrounded by deodar forests",
          "Try adventure activities (at own cost)",
          "Return to Dalhousie in evening"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Dalhousie",
      },
      {
        day: 5,
        title: "Dalhousie to Bir Billing",
        activities: [
          "Drive to Bir Billing - paragliding capital of India",
          "Check into hotel or camp",
          "Explore local Buddhist monasteries",
          "Walk through the peaceful Tibetan colony",
          "Optional bonfire in evening"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel/Camp in Bir",
      },
      {
        day: 6,
        title: "Bir & Departure",
        activities: [
          "Optional tandem paragliding experience (at own cost)",
          "Soar over beautiful Kangra Valley",
          "Breakfast at hotel/camp",
          "Drive to Chandigarh/Amritsar for drop",
          "Tour ends with memorable experiences"
        ],
        meals: "Breakfast",
        accommodation: "N/A",
      },
    ],
    inclusions: [
      "5 nights accommodation",
      "Daily breakfast and dinner",
      "All transfers in private vehicle",
      "Driver allowances and tolls",
      "All hotel taxes",
      "24/7 travel assistance",
    ],
    exclusions: [
      "Lunch and beverages",
      "Paragliding at Bir Billing",
      "Adventure activities at Khajjiar",
      "Entry fees",
      "Personal expenses",
      "Travel insurance",
      "Anything not in inclusions",
    ],
    bestTime: "March to June or September to November",
    thingsToCarry: [
      "Comfortable walking shoes",
      "Light woolen clothes",
      "Sunscreen and sunglasses",
      "Camera",
      "Personal medications",
      "Valid ID",
    ],
  },
  "manali-adventure": {
    name: "Manali Adventure",
    tagline: "Gateway to High Passes",
    description:
      "Experience the thrill of Manali with snow activities in Solang Valley, ancient temples, hot springs, and the engineering marvel of Atal Tunnel opening into Lahaul Valley.",
    duration: "5 Days",
    nights: "4 Nights",
    groupSize: "2-15 People",
    difficulty: "Easy",
    price: "₹22,000",
    priceNote: "per person (twin sharing)",
    heroImage: "/images/manali/pexels-mithulvarshan-3276841.jpg",
    gallery: [
      "/images/himachal/pexels-simarphotos-25753265.jpg",
      "/images/manali/person-7610446_1920.jpg",
      "/images/himachal/tree-3233795_1280.jpg",
    ],
    highlights: [
      "Solang Valley adventure and cable car",
      "Atal Tunnel visit to Sissu waterfall",
      "Hadimba Temple in deodar forest",
      "Vashisht hot water springs",
      "Old Manali cafes and hippie culture",
      "Beas River and Mall Road shopping",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Manali",
        activities: [
          "Arrival and check into hotel",
          "Evening at leisure to explore Mall Road",
          "Visit Tibetan Monastery nearby",
          "Explore local markets for souvenirs",
          "Acclimatize to the refreshing mountain weather"
        ],
        meals: "Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 2,
        title: "Manali Local Sightseeing",
        activities: [
          "Visit ancient Hadimba Devi Temple in deodar forest",
          "Explore Club House for fun activities",
          "Experience Vashisht Temple natural hot water springs",
          "Visit sacred Manu Temple",
          "Walk through bohemian Old Manali cafes and shops"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 3,
        title: "Solang Valley Full Day",
        activities: [
          "Full day adventure at Solang Valley",
          "Enjoy cable car ride with panoramic views",
          "Try paragliding for aerial adventure (at own cost)",
          "Experience zorbing on the slopes (at own cost)",
          "Enjoy skiing in winter season (at own cost)",
          "Optional visit to scenic Snow Point"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 4,
        title: "Atal Tunnel Excursion",
        activities: [
          "Drive through Atal Tunnel - 9.02 km longest highway tunnel",
          "Marvel at this engineering wonder under the mountains",
          "Visit magnificent Sissu Waterfall",
          "Enjoy breathtaking Lahaul Valley views",
          "Photo stops at scenic viewpoints",
          "Return to Manali via same route"
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Hotel in Manali",
      },
      {
        day: 5,
        title: "Departure from Manali",
        activities: [
          "Breakfast at hotel",
          "Check out and final shopping",
          "Drive to Chandigarh/Delhi for drop",
          "En route stop at Kullu for famous shawl shopping",
          "Tour ends with beautiful Manali memories"
        ],
        meals: "Breakfast",
        accommodation: "N/A",
      },
    ],
    inclusions: [
      "4 nights accommodation in hotel",
      "Daily breakfast and dinner",
      "All sightseeing in private vehicle",
      "Driver allowances and tolls",
      "Parking charges",
      "All hotel taxes",
      "24/7 travel assistance",
    ],
    exclusions: [
      "Lunch and beverages",
      "Adventure activities in Solang",
      "Cable car tickets",
      "Entry fees to monuments",
      "Personal expenses",
      "Travel insurance",
      "Anything not in inclusions",
    ],
    bestTime: "March to June (Summer) or December to February (Snow)",
    thingsToCarry: [
      "Warm clothes and jackets",
      "Comfortable shoes",
      "Sunscreen and sunglasses",
      "Camera and chargers",
      "Personal medications",
      "Valid ID proofs",
    ],
  },
};

// Similar tours suggestions
const similarTours = [
  {
    name: "Shimla Manali Kasol",
    slug: "shimla-manali-kasol",
    image: "/images/himachal/pexels-simarphotos-25753265.jpg",
    duration: "7 Days",
    price: "₹28,000",
  },
  {
    name: "Jibhi Tirthan Escape",
    slug: "jibhi-tirthan-escape",
    image: "/images/himachal/pexels-janikbutz-5366526.jpg",
    duration: "7 Days",
    price: "₹32,000",
  },
  {
    name: "Manali Adventure",
    slug: "manali-adventure",
    image: "/images/manali/pexels-mithulvarshan-3276841.jpg",
    duration: "5 Days",
    price: "₹22,000",
  },
];

export default function TourDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const tour = tourData[slug];

  if (!tour) {
    return (
      <div className="min-h-screen bg-off-white flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-medium text-charcoal mb-4">
            Tour Not Found
          </h1>
          <p className="text-stone mb-8">The tour you're looking for doesn't exist.</p>
          <Link
            href="/tours"
            className="inline-flex items-center px-6 py-3 bg-deep-green text-white text-sm font-medium tracking-wide hover:bg-forest transition-colors"
          >
            ← Back to All Tours
          </Link>
        </div>
      </div>
    );
  }

  const heroRef = useRef(null);
  const overviewRef = useRef(null);
  const itineraryRef = useRef(null);
  
  const isHeroInView = useInView(heroRef, { once: true });
  const isOverviewInView = useInView(overviewRef, { once: true, margin: "-100px" });
  const isItineraryInView = useInView(itineraryRef, { once: true, margin: "-100px" });

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-off-white">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden"
      >
        <div className="absolute inset-0">
          <Image
            src={tour.heroImage}
            alt={tour.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white text-xs tracking-wider uppercase mb-4">
              {tour.duration} Journey
            </span>
            <p className="text-white/80 text-sm md:text-base tracking-[0.3em] uppercase mb-3">
              {tour.tagline}
            </p>
            <h1 className="font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white leading-[1.1] mb-5">
              {tour.name}
            </h1>
            <p className="text-white/70 text-base md:text-lg lg:text-xl max-w-3xl mb-8">
              {tour.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>{tour.groupSize}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>{tour.difficulty}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent"
          />
        </motion.div>
      </section>

      {/* Overview Section */}
      <section ref={overviewRef} className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isOverviewInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium text-charcoal mb-6">
                Tour Highlights
              </h2>
              <div className="space-y-3">
                {tour.highlights.map((highlight: string, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isOverviewInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <svg
                      className="w-5 h-5 text-deep-green flex-shrink-0 mt-0.5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-stone text-base">{highlight}</span>
                  </motion.div>
                ))}
              </div>

              {/* Gallery */}
              <div className="mt-10 grid grid-cols-3 gap-4">
                {tour.gallery.map((image: string, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isOverviewInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="relative h-48 md:h-56 lg:h-64 overflow-hidden"
                  >
                    <Image
                      src={image}
                      alt={`${tour.name} ${index + 1}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Booking Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isOverviewInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="bg-cream p-6 md:p-8 sticky top-24">
                <div className="mb-6">
                  <p className="text-stone text-sm mb-2">Starting from</p>
                  <p className="font-[family-name:var(--font-cormorant)] text-4xl font-medium text-charcoal mb-1">
                    {tour.price}
                  </p>
                  <p className="text-stone text-sm">{tour.priceNote}</p>
                </div>

                <div className="space-y-3 mb-6 pb-6 border-b border-stone/20">
                  <div className="flex justify-between text-sm">
                    <span className="text-stone">Duration</span>
                    <span className="text-charcoal font-medium">{tour.nights}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone">Group Size</span>
                    <span className="text-charcoal font-medium">{tour.groupSize}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone">Difficulty</span>
                    <span className="text-charcoal font-medium">{tour.difficulty}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-stone">Best Time</span>
                    <span className="text-charcoal font-medium text-right">{tour.bestTime}</span>
                  </div>
                </div>

                <Link
                  href="/#contact"
                  className="block w-full px-6 py-4 bg-deep-green text-white text-center text-sm font-medium tracking-wide hover:bg-forest transition-colors duration-300 mb-3"
                >
                  Book This Tour
                </Link>
                <a
                  href="tel:+918894491000"
                  className="block w-full px-6 py-4 border border-deep-green text-deep-green text-center text-sm font-medium tracking-wide hover:bg-deep-green hover:text-white transition-colors duration-300"
                >
                  Call Us Now
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Itinerary Section */}
      <section ref={itineraryRef} className="relative py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-deep-green overflow-hidden">
        {/* Decorative Background Elements with Golden Glows - Organic Shapes */}
        <div className="absolute top-0 left-0 w-[32rem] h-[32rem] bg-sand/5 rounded-[30%_70%_80%_20%] blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-forest/10 rounded-[75%_25%_35%_65%] blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-[32rem] h-[32rem] bg-muted-gold/5 rounded-[40%_60%_75%_25%] blur-2xl" />
        <div className="absolute top-20 right-1/4 w-[36rem] h-[36rem] bg-muted-gold/8 rounded-[80%_20%_45%_55%] blur-3xl" />
        <div className="absolute bottom-32 left-1/4 w-[32rem] h-[32rem] bg-muted-gold/6 rounded-[25%_75%_60%_40%] blur-3xl" />
        <div className="absolute top-1/3 right-16 w-[28rem] h-[28rem] bg-sand/8 rounded-[55%_45%_30%_70%] blur-2xl" />
        <div className="absolute bottom-1/4 right-1/3 w-[32rem] h-[32rem] bg-muted-gold/10 rounded-[70%_30%_40%_60%] blur-3xl" />
        <div className="absolute top-2/3 left-20 w-[28rem] h-[28rem] bg-sand/10 rounded-[60%_40%_70%_30%] blur-2xl" />
        
        <div className="relative max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isItineraryInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-sand/80 text-sm tracking-[0.3em] uppercase mb-3">Day by Day</p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl lg:text-5xl font-medium text-white">
              Detailed Itinerary
            </h2>
          </motion.div>

          <div className="space-y-5">
            {tour.itinerary.map((day: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isItineraryInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/95 backdrop-blur-sm p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6">
                  {/* Day Number */}
                  <div className="flex-shrink-0 flex items-center gap-4 md:flex-col md:items-center">
                    <div className="w-16 h-16 bg-deep-green text-white flex flex-col items-center justify-center">
                      <span className="text-xs uppercase tracking-wide opacity-80">Day</span>
                      <span className="font-[family-name:var(--font-cormorant)] text-2xl font-medium -mt-1">
                        {day.day}
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl font-medium text-charcoal mb-4">
                      {day.title}
                    </h3>
                    
                    {/* Activities as Bullet Points */}
                    <ul className="space-y-2 mb-5">
                      {day.activities.map((activity: string, actIndex: number) => (
                        <li key={actIndex} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 bg-deep-green rounded-full mt-2 flex-shrink-0" />
                          <span className="text-stone text-base leading-relaxed">{activity}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Meals & Accommodation Tags */}
                    <div className="flex flex-wrap gap-3 pt-4 border-t border-stone/20">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-cream text-charcoal text-sm">
                        <svg className="w-4 h-4 text-deep-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <span>{day.meals}</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-cream text-charcoal text-sm">
                        <svg className="w-4 h-4 text-deep-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span>{day.accommodation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Inclusions/Exclusions */}
      <section className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-off-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Inclusions */}
            <div>
              <h3 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-charcoal mb-6">
                What&apos;s Included
              </h3>
              <div className="space-y-3">
                {tour.inclusions.map((item: string, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-deep-green flex-shrink-0 mt-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-charcoal/80 text-base leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Exclusions */}
            <div>
              <h3 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-charcoal mb-6">
                What&apos;s Not Included
              </h3>
              <div className="space-y-3">
                {tour.exclusions.map((item: string, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-stone/50 flex-shrink-0 mt-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-charcoal/60 text-base leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Things to Carry */}
          <div className="mt-16 pt-12 border-t border-stone/20">
            <h3 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-semibold text-charcoal mb-8">
              Things to Carry
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
              {tour.thingsToCarry.map((item: string, index: number) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-muted-gold rounded-full flex-shrink-0" />
                  <span className="text-charcoal/70 text-base">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Similar Tours */}
      <section className="py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8 bg-off-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-stone text-sm tracking-[0.3em] uppercase mb-3">Explore More</p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl font-medium text-charcoal">
              Similar Journeys
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {similarTours.map((similarTour, index) => (
              <Link
                key={index}
                href={`/tours/${similarTour.slug}`}
                className="group relative bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={similarTour.image}
                    alt={similarTour.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-sm mb-1">{similarTour.duration}</p>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-medium">
                      {similarTour.name}
                    </h3>
                  </div>
                </div>
                <div className="p-4 flex justify-between items-center">
                  <span className="text-charcoal font-medium">{similarTour.price}</span>
                  <span className="text-deep-green text-sm font-medium group-hover:translate-x-1 transition-transform">
                    View Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  );
}
