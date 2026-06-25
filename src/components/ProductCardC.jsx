import React from "react";
import { Heart, Eye, Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { togglewishList } from "../wishlist/wishlist";
function ProductCardC({ product, isWishlistPage = false }) {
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
  const dispatch = useDispatch();
  const wishListItems = useSelector(
    (state) => state.wishlist?.wishlistItems || [],
  );
  const isFavorite = wishListItems.some((item) => item.id === product.id);
  return (
    <div className="group flex flex-col justify-between bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:translate-y-1 transition-all duration-300 border border-gray-100 p-3 sm:p-4">
      <div className="bg-[#F5F5F5] relative aspect-square flex items-center justify-center overflow-hidden rounded-lg">
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-3 py-1 text-xs text-white rounded
        ${product.badge === "NEW" || product.badge === "SALE" ? "bg-green-500" : "bg-red-500"}`}
          >
            {product.badge}
          </span>
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 lg:opacity-0 lg:translate-x-2 lg:group-hover:opacity-100 lg:group-hover:translate-x-0 transition-all duration-300">
          <button
            className="bg-white p-2 rounded-full text-gray-700 hover:bg-[#DB4444] hover:text-white shadow-sm transition-colors duration-200"
            aria-label="Add to Wishlist"
            onClick={() => dispatch(togglewishList(product))}
          >
            {isWishlistPage ? (
              <Trash2 size={16} />
            ) : (
              <Heart
                size={16}
                className={`${isFavorite ? "fill-[#DB4444]" : "text-gray-700 group-hover:text-inherit"}`}
              />
            )}
          </button>
          <button
            className="bg-white p-2 rounded-full text-gray-700 hover:bg-[#DB4444] hover:text-white shadow-sm transition-colors duration-200"
            aria-label="Quick view"
          >
            <Eye size={16} />
          </button>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="w-full h-full p-6 flex items-center justify-center z-0"
          state={{ product: product }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="max-w-full max-h-[160px] object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
        </Link>

        <button className="absolute bottom-0 left-0 w-full bg-black text-white text-sm font-medium translate-y-full py-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out md:block hidden">
          Add To Cart
        </button>
      </div>

      <div className="mt-4 flex flex-grow flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-800 text-sm sm:text-base tracking-tight hover:text-[#DB4444] line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem]">
            {product.name}
          </h3>
          <div className="flex items-center gap-2.5 mt-1.5">
            <span className="text-[#DB4444] font-bold text-base sm:text-lg">
              ${product.price}
            </span>

            {product.oldPrice && (
              <span className="text-gray-400 line-through text-xs sm:text-sm">
                ${product.oldPrice}
              </span>
            )}
          </div>
        </div>

        <div className="mt-3.5 pt-2.5 border-t border-gray-50 flex flex-col gap-3 ">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {renderStars(product.rating)}
            </div>
            {product.reviews !== undefined && (
              <span className="text-gray-400 text-xs font-semibold ">
                ({product.reviews})
              </span>
            )}
          </div>
          <button className="md:hidden w-full bg-black text-white text-xs font-medium py-2.5 rounded-md active:bg-gray-800 transition-colors">
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCardC;
