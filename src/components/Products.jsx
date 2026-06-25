import React from "react";
import ProductCardC from "./ProductCardC";
import { products } from "../ProductPage/AllProducts";
import { useNavigate } from "react-router-dom";
function Products() {
  const featuredProduct = products.slice(0, 8);
  const navigate = useNavigate();
  return (
    <section className="max-w-7xl mx-auto py-16">
      <div className="flex items-center gap-2 mb-3 ">
        <div className="w-4 h-8 bg-red-500 rounded"></div>
        <p className="text-red-500 font-semibold"> Our Products</p>
      </div>

      <h1 className="text-4xl font-bold mb-10">Explore Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {featuredProduct.map((product) => (
          <ProductCardC key={product.id} product={product} />
        ))}
      </div>

      <div className="text-center mt-10">
        <button
          className="bg-red-500 text-white px-8 py-3 rounded"
          onClick={() => navigate("/product")}
        >
          View All Products
        </button>
      </div>
    </section>
  );
}

export default Products;
