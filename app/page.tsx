import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TourPackages from "./components/TourPackages";
import TrekPackages from "./components/TrekPackages";
import CarRentals from "./components/CarRentals";
import BikeRentals from "./components/BikeRentals";
import Reviews from "./components/Reviews";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-off-white">
      <Navbar />
      <Hero />
      <TourPackages />
      <TrekPackages />
      <CarRentals />
      <BikeRentals />
      <Reviews />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}