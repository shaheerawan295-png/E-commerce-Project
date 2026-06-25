import React from "react";
import iphone14 from "../assets/hero_endframe__cvklg0xk3w6e_large 2.png";

function HeroSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6 flex flex-col lg:flex-row mt-8 gap-6">
      <div className="w-full lg:w-1/4 border-r pr-4 hidden lg:block">
        <ul className="space-y-4 text-sm">
          <li>Women's Fashion</li>
          <li>Men's Fashion</li>
          <li>Electronics</li>
          <li>Home & Lifestyle</li>
          <li>Medicine</li>
          <li>Sports & Outdoor</li>
          <li>Baby's & Toys</li>
          <li>Groceries & Pets</li>
          <li>Health & Beauty</li>
        </ul>
      </div>

      <div className="w-full lg:w-3/4 relative bg-black text-white rounded-lg overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-10">
          <div className="flex flex-col justify-center">
            <p className="text-sm mb-4">iPhone 14 Series</p>
            <h1 className="text-3xl md:text-5xl leading-tight font-bold mb-6">
              Up to 10%<br />
              off Voucher
            </h1>
            <button className="w-fit px-6 py-2 border-b-2 border-white hover:bg-white hover:text-black transition-colors duration-300">
              Shop Now
            </button>
          </div>

          <img src={iphone14} className="h-64 md:h-72 w-auto" alt="iPhone 14 Series" />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
