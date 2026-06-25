import scan from "../assets/scan.png";

function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-xl font-bold mb-4">Exclusive</h2>
          <p>Subscribe</p>
          <p className="mt-2">Get 10% off your first order</p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-bold text-lg">Support</h2>
          <p className="text-gray-400 text-sm">Decimal Sol Islamabad</p>
          <p className="text-gray-400 text-sm">shaheerawan295@gmail.com</p>
          <p className="text-gray-400 text-sm">+92 314-1480015</p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-semibold mb-4">Account</h2>
          <p className="text-gray-400 text-sm hover:text-white cursor-pointer transition">
            My Account
          </p>
          <p className="text-gray-400 text-sm hover:text-white cursor-pointer transition">
            Login / Register
          </p>
          <p className="text-gray-400 text-sm hover:text-white cursor-pointer transition">
            Cart
          </p>
          <p className="text-gray-400 text-sm hover:text-white cursor-pointer transition">
            Wishlist
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-semibold mb-4">Quick Link</h2>
          <p className="text-gray-400 text-sm">Privacy Policy</p>
          <p className="text-gray-400 text-sm">Terms Of Use</p>
          <p className="text-gray-400 text-sm">FAQ</p>
          <p className="text-gray-400 text-sm">Contact</p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-semibold mb-4">Download App</h2>
          <p className="text-sm">Save $3 with App New User Only</p>
          <div className="bg-white p-2 w-28 h-28 rounded flex items-center justify-center mt-4">
            <img
              src={scan}
              alt="Scan"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
