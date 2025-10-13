import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react"; // install lucide-react if not already: npm i lucide-react

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // for mobile menu toggle

  return (
    <div className="w-full bg-purple-700 text-white shadow-md">
      {/* ===== TOP BAR ===== */}
      <div className="flex flex-wrap items-center justify-between px-4 md:px-6 py-3 ">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.webp" alt="logo" className="w-30 h-20 object-contain " />
        </Link>

        {/* Search Input (hidden on very small screens) */}
        <div className="flex-1 hidden sm:flex items-center mx-4">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full px-4 py-2 bg-white rounded-md text-black focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        {/* Right side buttons */}
        <div className="hidden md:flex items-center gap-6">
          <span className="text-sm cursor-pointer hover:underline">
            CyberLunes Hasta 55% OFF
          </span>
          <span className="text-sm cursor-pointer hover:underline">Profile</span>
          <Link to="/login" className="text-sm cursor-pointer hover:underline">
            Login
          </Link>
        </div>

        {/* Mobile menu toggle button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* ===== BOTTOM NAVBAR ===== */}
      <div className="bg-white text-black">
        <div className="hidden md:flex items-center justify-start gap-8 px-6 py-2">
          <span className="cursor-pointer font-medium border-b-2 border-purple-700 pb-1">
            Home
          </span>
          <Link to="/review" className="hover:text-purple-700">Supermarket</Link>
          <Link to="/accordion" className="hover:text-purple-700">Combo</Link>
          <Link to="/products" className="hover:text-purple-700">Shop</Link>
          <Link to="/about" className="hover:text-purple-700">Store</Link>
          <Link to="/store" className="hover:text-purple-700">Sell</Link>
        </div>
      </div>

      {/* ===== MOBILE DROPDOWN MENU ===== */}
      {isOpen && (
        <div className="md:hidden bg-purple-600 text-white flex flex-col gap-3 px-4 py-3">
          {/* Search Input for Mobile */}
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full px-4 py-2 bg-white rounded-md text-black focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <Link to="/review" className="hover:text-gray-200">Supermarket</Link>
          <Link to="/accordion" className="hover:text-gray-200">Combo</Link>
          <Link to="/products" className="hover:text-gray-200">Shop</Link>
          <Link to="/about" className="hover:text-gray-200">Store</Link>
          <Link to="/store" className="hover:text-gray-200">Sell</Link>
          <Link to="/login" className="hover:text-gray-200">Login</Link>
          <span className="text-sm cursor-pointer hover:underline">
            CyberLunes Hasta 55% OFF
          </span>
          <span className="text-sm cursor-pointer hover:underline">Profile</span>
        </div>
      )}
    </div>
  );
};

export default Navbar;
