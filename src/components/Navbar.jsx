import { useState } from "react";
import { Link } from "react-router-dom";
import AllProducts from "../ProductPage/AllProducts";

function Navbar() {
  const [isOpen,setIsOpen]=useState(false);
  return (
    <>
      <div className="bg-black text-white text-[10px] md:text-xs px-4 py-2 text-center">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
        <span className="font-bold underline cursor-pointer">Shop Now</span>
      </div>

      <nav className="border-b relative">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">
          <h1 className="text-2xl font-bold">Exclusive</h1>

          <div className="hidden md:flex gap-8 ">
            <Link to="/">Home</Link>
            <Link to="/product">Product</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </div>
          <div className="flex items-center gap-4">
            <input
            type="text"
            placeholder="What are you looking for?"
            className="bg-gray-100 px-4 py-2 rounded outline-none hidden md:block"
          />
            <button className="md:hidden" onClick={()=>setIsOpen(!isOpen)}>{isOpen ? "✕" : "☰"}</button>
          </div>
        </div>
        {
          isOpen && (
            <div className="md:hidden flex flex-col items-center gap-4 pb-5 border-b shadow-lg">
            <Link to="/">Home</Link>
            <Link to="/product">Product</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
            </div>
          )
        }
      </nav>
    </>
  );
}

export default Navbar;
