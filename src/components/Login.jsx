import signupImg from "../assets/signup.png";
import Footer from "../components/Footer";
import React, { useState } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logged in as: ${email}`);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center px-4 md:px-6 lg:px-8 py-12 bg-white">
        <div className="flex flex-col lg:flex-row max-w-6xl w-full gap-12 lg:gap-24 items-center">
          <div className="w-full lg:w-1/2 flex justify-center items-center bg-[#CBE4E8] rounded-r-lg overflow-hidden">
            <img
              src={signupImg}
              alt="Shopping"
              className="w-full max-w-md h-auto object-contain pt-10"
            />
          </div>
          <div className="w-full lg:w-1/2 max-w-md flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-medium tracking-wide mb-4">Log in to Exclusive</h2>
            <p className="text-gray-900 mb-10">Enter your details below</p>
            <form onSubmit={handleLogin} className="space-y-8">
              <div className="relative">
                <input
                type="text" placeholder="Email or Phone Number"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full py-2 border-b border-gray-300 focus:border-red-500 transition-colors bg-transparent placeholder:text-gray-400 outline-none"
              />
             
              </div>
              <div className="relative">
                 <input
                type="password"
                placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)}
               className="w-full py-2 border-b border-gray-300 focus:border-red-500 transition-colors bg-transparent placeholder:text-gray-400 outline-none"
              />
              </div>
             <div className="flex flex-col sm:flex-row gap-6 justify-between items-center pt-4">
              <button type="submit" className="w-full sm:w-auto px-10 py-3.5 bg-red-500 text-white font-medium rounded hover:bg-red-600 transition-all duration-300 shadow-sm">Log In</button>
              <button className="text-red-500 hover:text-red-600 transition-colors font-medium" type="submit">Forgot Password?</button>
             </div>
            </form>
            
            <p className="mt-8 text-center sm:text-left text-gray-600">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-red-500 hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Login;
