 

import React from "react";
import ProductCardC from "./ProductCardC";
import {products} from "../ProductPage/AllProducts"
// const products = [
//   {
//     id: 1,
//     name: "Breed Dry Dog Food",
//     price: "$100",
//     rating: 4,
//     reviews: 35,
//     image: "/images/breedDry.png",
//   },
//   {
//     id: 2,
//     name: "CANON EOS DSLR Camera",
//     price: "$360",
//     rating: 5,
//     reviews: 95,
//     image: "/images/camerak.png",
//   },
//   {
//     id: 3,
//     name: "ASUS FHD Gaming Laptop",
//     price: "$700",
//     rating: 5,
//     reviews: 325,
//     image: "/images/asuslap.png",
//   },
//   {
//     id: 4,
//     name: "Curology Product Set",
//     price: "$500",
//     rating: 4,
//     reviews: 145,
//     image: "/images/curology.png",
//   },
//   {
//     id: 5,
//     name: "Kids Electric Car",
//     price: "$960",
//     rating: 4,
//     reviews: 85,
//     image: "/images/mercedsbenz.png",
//     badge: "NEW",
//   },
//   {
//     id: 6,
//     name: "Jr. Zoom Soccer Cleats",
//     price: "$1160",
//     rating: 4,
//     reviews: 35,
//     image: "images/shoes.png",
//   },
//   {
//     id: 7,
//     name: "GP11 Shooter USB Gamepad",
//     price: "$660",
//     rating: 5,
//     reviews: 55,
//     image: "/images/gameppad.png",
//     badge: "NEW",
//   },
//   {
//     id: 8,
//     name: "Quilted Satin Jacket",
//     price: "$660",
//     rating: 4,
//     reviews: 55,
//     image: "/images/jacketT.png",
//   },
// ];
function Products() {
  const featuredProduct= products.slice(0,8);
  return (
    <section className="max-w-7xl mx-auto py-16">
       <div className="flex items-center gap-2 mb-3 ">
                <div className='w-4 h-8 bg-red-500 rounded'>
                </div>
                    <p className='text-red-500 font-semibold'> Our Products
</p>    
                                
            </div>
      {/* <p className="text-red-500 font-semibold">
      </p> */}

      <h1 className="text-4xl font-bold mb-10">
        Explore Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {featuredProduct.map((product) => (
          <ProductCardC
            key={product.id}
            product={product}
          />
        ))}

      </div>

      <div className="text-center mt-10">
        <button className="bg-red-500 text-white px-8 py-3 rounded">
          View All Products
        </button>
      </div>

    </section>
  );
}

export default Products;