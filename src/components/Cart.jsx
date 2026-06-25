import React from "react";
import Navbar from "./Navbar";
function Cart() {
  return (
    <>
      <Navbar />
      <div className="text-center py-20 bg-gray-50 rounded-xl text-gray-500 text-lg">
        Your Cart is empty..
      </div>
    </>
  );
}
export default Cart;
