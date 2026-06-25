import React from "react";
import {Heart} from "lucide-react";
function ProductCard({product}){
    console.log(product);
      if (!product) {
    return <div></div>;
  }
    return(
        
        <div className="bg-white p-4 rounded shadow relative">
            <span className ="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">-40%</span>
            <Heart className="absolute top-2 right-2" size={18}/>
            <img src={product.image} alt={product.name} className="mx-auto h-40 object-contain "/>
            <button className="w-full py-2  mt-4 bg-black text-white">
                Add to Cart
            </button>
            <h3 className="mt-3 font--semibold">{product.name}</h3>
            <div className="mt-2"> 
                <span className="text-red -500 font-bold">${product.price}</span>
                <span className="line-through text-gray-300 ml-3">${product.oldPrice}</span>

            </div>
        </div>
    )
}
export default ProductCard;