import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import signupImg from "../assets/signup.png";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <>
      <Navbar />

      <div className="max-w-7xl p-4 mx-auto my-16 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <img src={signupImg} alt="signup" className="w-full h-full object-cover rounded-lg" />
        </div>
        <div className="max-w-md">
          <h1 className="text-4xl font-medium mb-3">Create an account</h1>
          <p className="mb-8">Enter your details below</p>
          <form className="space-y-6">
            <input
              type="text"placeholder="Name"
              className="w-full border-b pb-3 outline-none"
            />
            <input
              type="email"placeholder="Email or Phone Number"  className="w-full border-b pb-3 outline-none"
            />
            <input
              type="password"placeholder="Password"
              className="w-full border-b pb-3 outline-none"
            />
            
            <button className="w-full bg-red-500 text-white py-3 rounded">
              Create Account
            </button>
            <button type="button" className="w-full border py-3 rounded">
              Sign up with Google
            </button>
            <p className="text-center">
              Already have account?{" "}
              <Link to="/login" className="underline cursor-pointer">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Signup;
