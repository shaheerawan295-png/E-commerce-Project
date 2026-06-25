import React from "react";
// import ProductCard from "./ProductCard";

import ProductCardC from "./ProductCardC";
// import {products} from "../ProductPage/AllProducts"
import {products} from "../ProductPage/AllProducts"
// import chair from "../assets/chair.png";
// import gamepad from "../assets/game.png";
// import keyboard from "../assets/keyboard.png";
// import led from "../assets/led.png";

// const products = [
//   {
//     name: "HAVIT Gamepad",
//     price: 120,
//     oldPrice: 160,
//     image: "/images/game.png",
//   },

//   {
//     name: "RGB Keyboard",
//     price: 960,
//     oldPrice: 1160,
//     image : "/images/keyboard.png",
//   },

//   {
//     name: "Gaming Monitor",
//     price: 370,
//     oldPrice: 400,
//     image: "/images/led.png",
//   },

//   {
//     name: "Chair",
//     price: 375,
//     oldPrice: 400,
//     image: "/images/chair.png",
//   },
// ];
function FlashSales(){
  const saleProduct = products.slice(0,4)
    return(
        <section className="max-w-7xl mx-auto mt-20 px-4">
           <div className="flex items-center gap-2 mb-3 ">
                <div className='w-4 h-8 bg-red-500 rounded'>
                </div>
<p className="text-red-500 font-semibold" >Today's</p>                                
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold ">Flash Sales</h1>
                <div className="text-lg sm:text-xl lg:text-2xl font-bold">
                      03 : 23 : 19 : 56
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {
                    saleProduct.map((item,index) =>(
                        <ProductCardC key={index} product={item}/>   
                    ))
                }
            </div>
          <div className="text-center mt-10">
            <button className="bg-red-500 text-white px-8 py-3 rounded">View All Products</button>
          </div>
        </section>
    )
}
export default FlashSales;