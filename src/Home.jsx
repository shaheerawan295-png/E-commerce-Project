import React from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Categories from "./components/Categories";
import FlashSales from "./components/FlashSales";
import Enhance from "./components/Enhance";
import Products from "./components/Products";
import NewArrival from "./components/NewArrival";
import Testimonial from "./Testimonial";
import Footer from "./components/Footer";
function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <HeroSection />
      <FlashSales />
      <Categories />
      <Enhance />
      <Products />
      <NewArrival />
      <Testimonial />
      <Footer />
    </div>
  );
}
export default Home;
