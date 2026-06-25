import React from "react";
import ProductCardC from "../components/ProductCardC";
import ProductDetailPage from "../components/ProductDetailPage";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FlashSales from "../components/FlashSales";

export const products = [
  {
    id: 1,
    name: "HAVIT Gamepad",
    price: 120,
    oldPrice: 160,
    image: "/images/game.png",
    badge: "SALE",
  },

  {
    id: 2,
    name: "RGB Keyboard",
    price: 960,
    oldPrice: 1160,
    image: "/images/keyboard.png",
    badge: "HOT",
  },

  {
    id: 3,
    name: "Gaming Monitor",
    price: 370,
    oldPrice: 400,
    image: "/images/led.png",
    badge: "SALE",
  },

  {
    id: 4,
    name: "Chair",
    price: 375,
    oldPrice: 400,
    image: "/images/chair.png",
    badge: "SALE",
  },
  {
    id: 5,
    name: "Breed Dry Dog Food",
    price: 100,
    rating: 4,
    reviews: 35,
    image: "/images/breedDry.png",
  },
  {
    id: 6,
    name: "CANON EOS DSLR Camera",
    price: 360,
    rating: 5,
    reviews: 95,
    image: "/images/camerak.png",
  },
  {
    id: 7,
    name: "ASUS FHD Gaming Laptop",
    price: 700,
    rating: 5,
    reviews: 325,
    image: "/images/asuslap.png",
    badge: "HOT",
  },
  {
    id: 8,
    name: "Curology Product Set",
    price: 500,
    rating: 4,
    reviews: 145,
    image: "/images/curology.png",
  },
  {
    id: 9,
    name: "Kids Electric Car",
    price: 960,
    rating: 4,
    reviews: 85,
    image: "/images/mercedsbenz.png",
    badge: "NEW",
  },
  {
    id: 10,
    name: "Jr. Zoom Soccer Cleats",
    price: 1160,
    rating: 4,
    reviews: 35,
    image: "images/shoes.png",
  },
  {
    id: 11,
    name: "GP11 Shooter USB Gamepad",
    price: 660,
    rating: 5,
    reviews: 55,
    image: "/images/gameppad.png",
    badge: "NEW",
  },
  {
    id: 12,
    name: "Quilted Satin Jacket",
    price: 660,
    rating: 4,
    reviews: 55,
    image: "/images/jacketT.png",
  },
  {
    id: 13,
    name: "The north coat",
    price: 260,
    oldPrice: 360,
    rating: 5,
    reviews: 65,
    image: "/images/jackeT.png",
  },
  {
    id: 14,
    name: "Gucci duffle bag",
    price: 960,
    oldPrice: 1160,
    rating: 4.5,
    reviews: 65,
    image: "/images/bag.png",
  },
  {
    id: 15,
    name: "RGB liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    rating: 5,
    reviews: 65,
    image: "/images/bar.png",
    badge: "HOT",
  },
  {
    id: 16,
    name: "Small BookSelf",
    price: 399,
    rating: 4,
    reviews: 39,
    image: "/images/desk.png",
  },
];

function AllProducts() {
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-16 bg-white">
        <div className="mb-10">
          <h2 className="text-3xl font-bold border-l-8 border-red-500 pl-4 tracking-wide">
            Explore Our Products
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            return <ProductCardC key={product.id} product={product} />;
          })}
        </div>
      </div>
      <FlashSales />
      <Footer />
    </>
  );
}
export default AllProducts;
