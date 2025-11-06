import React from "react";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
    const navigate = useNavigate();
  return (
    
    <nav className="bg-gray-900 text-white shadow-md">
      {/* 🔹 Main Navbar */}
      <div className="flex items-center justify-between px-6 py-3 max-w-7xl mx-auto">
        {/* Left: Home Icon + Logo */}
        <div className="flex items-center space-x-3">
          <NavLink to="/home">
            <AiFillHome className="text-3xl text-white hover:text-yellow-400 transition" />
          </NavLink>

          <div className="flex items-baseline space-x-1 cursor-pointer">
            <NavLink
              to="/Home"
              className="italic text-[#FFE500] font-semibold text-3xl hidden sm:block"
            >
              Explore
            </NavLink>
            <span className="text-white font-bold text-3xl italic">Plus</span>
          </div>
        </div>

        {/* Center: Search Bar */}
        <div className="flex flex-grow max-w-md mx-4">
          <input
            type="text"
            placeholder="Search for Products, Brands and More"
            className="w-full px-3 py-2 rounded-l-md text-black text-sm focus:outline-none border-1 border-white text-white"
          />
          <button className="bg-[#FFE500] px-4 py-2 flex items-center justify-center hover:bg-yellow-400 transition">
            <FaSearch className="text-[#2874F0] text-lg" />
          </button>
        </div>

        {/* Right: Menu Items */}
        <div className="flex items-center space-x-6 text-sm font-medium">
          <span className="cursor-pointer hover:text-[#FFE500] transition-colors">
            Become a Seller
          </span>
          <span className="cursor-pointer hover:text-[#FFE500] transition-colors">
            More ▾
          </span>

            <div
        onClick={() => navigate("/cart")}
        className="flex items-center cursor-pointer hover:text-[#FFE500] transition-colors"
      >
        <FaShoppingCart className="mr-2 text-xl" />
        <span>Cart</span>
      </div>


          <NavLink to="/Login-form">
            <button className="bg-gray-700 px-4 py-1 rounded-lg hover:bg-gray-600 transition">
              Login
            </button>
          </NavLink>
          <NavLink to="/Settings">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="User profile"
              className="w-8 h-8 rounded-full object-cover border-2 border-gray-400"
            /></NavLink>
        </div>
      </div>

      {/* 🔹 Bottom Category Bar */}
      <div className="bg-[#1A5CC0] text-sm text-white flex items-center space-x-8 px-6 py-2 overflow-x-auto">
        {[
          "Electronics",
          "TVs & Appliances",
          "Men",
          "Women",
          "Baby & Kids",
          "Home & Furniture",
          "Sports, Books & More",
          "Flights",
          "Offer Zone",
        ].map((category) => (
          <span
            key={category}
            className="cursor-pointer whitespace-nowrap hover:text-[#FFE500] transition-colors"
          >
            {category}
          </span>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
