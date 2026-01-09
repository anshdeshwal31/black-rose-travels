import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TourPackages from "./components/TourPackages";
import CarRentals from "./components/CarRentals";
import Reviews from "./components/Reviews";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-off-white">
      <Navbar />
      <Hero />
      <TourPackages />
      <CarRentals />
      <Reviews />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}