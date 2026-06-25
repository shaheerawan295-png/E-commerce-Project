import React from "react";
import { useSelector } from "react-redux";
import ProductCardC from "../components/ProductCardC";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import FlashSales from "../components/FlashSales";
function Wishlist() {
  const navigate = useNavigate();
  const wishlistItems = useSelector(
    (state) => state.wishlist?.wishlistItems || [],
  );
  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="flex justify-between items-center mb-10 ">
          <h2 className="text-xl md:text-2xl font-medium text-black">
            Wishlist({wishlistItems.length})
          </h2>
          <button
            className="border border-gray-400 hover:bg-black hover:text-white text-black font-medium px-6 py-3 rounded text-m transition-colors duration-300 "
            onClick={() => navigate("/product")}
          >
            Other items
          </button>
        </div>
        {wishlistItems.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-xl text-gray-500 text-lg">
            Your wishlist is empty..
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistItems.map((product) => (
              <ProductCardC
                key={product.id}
                product={product}
                isWishlistPage={true}
              />
            ))}
          </div>
        )}
      </div>
      <FlashSales />
      <Footer />
    </>
  );
}
export default Wishlist;
