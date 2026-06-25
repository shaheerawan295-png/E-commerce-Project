import React, { useState } from "react";
import { Heart, Minus, Plus, Truck, RefreshCcw, Star } from "lucide-react";
import { useLocation, Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FlashSales from "./FlashSales";
import { useDispatch, useSelector } from "react-redux";
import { togglewishList } from "../wishlist/wishlist";
function ProductDetailPage() {
  const location = useLocation();
  const product = location.state?.product;
  const [quantity, setQunatity] = useState(2);
  const [selectedSize, setSelectedSize] = useState("M");
  const renderStars = (rating = 5) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={14}
          className={`${i <= Math.round(rating) ? "text-amber-400 fill-amber-400" : "text-gray-200 fill-gray-200"}`}
        />,
      );
    }
    return stars;
  };
  // console.log(product);
  const dispatch = useDispatch();
  const wishlistItems = useSelector(
    (state) => state.wishlist?.wishlistItems || [],
  );
  const isFavorite = wishlistItems.some((item) => item.id === product?.id);

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center text-gray-500">
        <p className="text-lg font-medium mb-4">
          There have some issue Go back and refresh it.
        </p>
        <Link
          to="/"
          className="bg-[#DB4444] text-white px-6 py-2.5 rounded-md inline-block hover:bg-red-600 transition-colors"
        >
          Go Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-sm text-gray-600 mb-6">
          Account/E-Commerce/
          <span className="text-black font-medium">{product.name}</span>
        </div>
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="w-full lg:w-[55%] bg-[#F5F5F5] rounded-md flex items-center justify-center p-12 aspect-square max-h-[500px]">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <div className="w-full lg:w-[45%]">
            <h1 className="text-2xl md:text-3xl font-semibold mb-2 tracking-tight text-gray-900">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-4 text-sm">
              <div className="flex gap-0.5">{renderStars(product.rating)}</div>
              <span className="text-gray-400">({product.review} Reviews)</span>
              <span className="text-gray-300">|</span>
              <span className="text-[#00FF66] font-medium text-xs sm:text-sm">
                In Stock
              </span>
            </div>
            <div className="text-2xl font-normal tracking-wide mb-4 text-black">
              ${product.price}
            </div>
            <div className="text-xs sm:text-sm text-gray-700  mb-4 leading-relaxed pr-2">
              {product.description}
            </div>
            <hr className="mb-6 border-gray-300" />
            <div className="flex items-center gap-4 mb-6">
              <span className="text-lg text-gray-950">Colors:</span>
              <div className="flex gap-2">
                <button className="w-5 h-5 rounded-full bg-[#A0B1C5] border border-black ring-1 ring-black ring-offset-2"></button>
                <button className="w-5 h-5 rounded-full bg-[#E07575] hover:ring-1 ring-black ring-offset-2 transition-all"></button>
              </div>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <span className="text-lg text-gray-950">Size:</span>
              <div className="flex gap-2.5">
                {["XS", "S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-8 h-8 rounded border text-xs font-medium flex items-center justify-center transition-colors ${
                      selectedSize === size
                        ? "bg-[#DB4444] text-white border-[#DB4444]"
                        : "bg-white text-black border-gray-300 hover:border-[#DB4444]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-4 mb-10 h-10">
              <div className="flex items-center border border-gray-400 rounded overflow-hidden w-28 ">
                <button
                  onClick={() => setQunatity(Math.max(1, quantity - 1))}
                  className="w-8 h-full flex items-center justify-center hover:bg-gray-100 border-r border-gray-400 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <input
                  type="text"
                  value={quantity}
                  readOnly
                  className="w-full text-center h-full font-medium focus:outline-none text-sm"
                />
                <button
                  onClick={() => setQunatity(quantity + 1)}
                  className="w-8 h-full flex items-center justify-center bg-[#DB4444] text-white font-bold"
                >
                  <Plus size={14} />
                </button>
              </div>
              <button className="bg-[#DB4444] flex-1 text-white rounded font-medium hover:bg-red-600  transition-colors text-sm ">
                Buy Now
              </button>
              <button
                onClick={() => dispatch(togglewishList(product))}
                className="w-10 h-10 border border-gray-400 rounded flex items-center justify-center hover:bg-gray-50 transition-colors"
              >
                <Heart
                  size={18}
                  className={`transition-colors duration-200 ${isFavorite ? "fill-[#DB4444] text-[#DB4444]" : "text-gray-900"}`}
                />
              </button>
            </div>
            <div className="border border-gray-400 rounded text-xs">
              <div className="flex gap-4 items-center p-4 border-b border-gray-400">
                <Truck size={24} className="text-black" />
                <div>
                  <p className="font-medium text-sm mb-1 text-black ">
                    Free Delivery
                  </p>
                  <a className="underline text-[11px] text-gray-600 ">
                    Enter your postal code for Delivery Availability
                  </a>
                </div>
              </div>
              <div className="flex gap-4 items-center p-4">
                <RefreshCcw size={24} className="text-black" />
                <div>
                  <p className="font-medium text-sm mb-1 text-black">
                    Return Delivery
                  </p>
                  <p className="text-[11px] text-gray-600">
                    Free 30 Days Delivery Returns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <FlashSales />
      <Footer />
    </>
  );
}
export default ProductDetailPage;
