import React, { useState, useEffect } from "react";
import bagImg from "../assets/image.png";
import bagImg2 from "../assets/af_pc_2x._CB792409181_.jpg";
import bagImg3 from "../assets/30003._CB542120021_.jpg";
import Productlist from "./data";
import { useNavigate } from "react-router-dom";
import { GrPrevious, GrNext } from "react-icons/gr";
import Footer from "./Footer";

const Home = () => {
  const navigate = useNavigate();

  // Banner slider
  const banners = [bagImg, bagImg2, bagImg3, bagImg]; // Replace with actual images
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 1 second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 1000);

    return () => clearInterval(interval); // cleanup
  }, [banners.length]);

  // Manual controls
  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % banners.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);

  return (
    <>
      {/* Banner Section */}
      <div className="w-full relative">
        <img
          src={banners[currentIndex]}
          alt="banner"
          className="h-[40vh] w-full object-fill  shadow-lg cursor-pointer transition-all duration-500"
        />


        {/* Buttons */}
        <div className="flex justify-between absolute top-1/2 left-0 right-0 px-4 transform -translate-y-1/2 text-4xl text-white">
          <button onClick={handlePrev} className="bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-70">
            <GrPrevious />
          </button>
          <button onClick={handleNext} className="bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-70">
            <GrNext />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-2 gap-2 absolute bottom-4 left-1/2 transform -translate-x-1/2">
          {banners.map((_, idx) => (
            <span
              key={idx}
              className={`w-3 h-3 rounded-full cursor-pointer ${idx === currentIndex ? "bg-orange-500" : "bg-gray-300"
                }`}
              onClick={() => setCurrentIndex(idx)}
            ></span>
          ))}
        </div>
      </div>

      {/* Product Section */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {Productlist?.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg p-4 shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 cursor-pointer"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="relative overflow-hidden rounded-md">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-contain transition-transform duration-300 ease-in-out group-hover:scale-105"
                />
              </div>

              <div className="mt-3">
                <h3 className="text-sm font-semibold text-gray-800 truncate">
                  {product.title}
                </h3>
                <p className="text-xs text-gray-500">{product.category}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-lg font-bold text-orange-500">
                    ₹{product.price}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
