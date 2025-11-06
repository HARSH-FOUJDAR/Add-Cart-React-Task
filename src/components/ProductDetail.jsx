import React, { useState } from "react";
import { useParams, useNavigate, NavLink } from "react-router-dom";
import Productlist from "./data";
import { useCart } from "./CartContext";
import { FaPlus, FaMinus } from "react-icons/fa6";
import CustomerReviews from "./CustomerReviews";
import Footer from "./Footer";
import "bootstrap/dist/css/bootstrap.css";
import { ToastContainer, toast } from "react-toastify";

const ProductDetail = () => {
  const [count, setCount] = useState(1);
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = Productlist.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2 className="text-center mt-10 text-red-500">Product Not Found</h2>;
  }

  const increment = () => setCount(count + 1);

  const decrement = () => {
    setCount((prev) => {
      if (prev > 1) return prev - 1;
      toast.warning("Minimum 1 product compulsory");
      return prev;
    });
  };

  const handleAddToCart = () => {
    addToCart({ ...product, quantity: count });
    toast.success("Product added to cart!");
    navigate("/cart");
  };

  return (
    <>
      <div className="px-6 py-16 bg-gray-800 mx-auto max-w-8xl text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-80 object-contain rounded-2xl border-1"
          />

          <div>
            <h2 className="text-2xl font-bold mb-3">{product.title}</h2>
            <p className="text-white mb-4">{product.description}</p>
            <p className="text-3xl font-bold text-orange-500 mb-6">
              ₹{product.price}
            </p>

            <div className="gap-4 flex">
              <button
                onClick={handleAddToCart}
                className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
              >
                Add to Cart
              </button>
              <NavLink to="/BuyNow">
                <button className="bg-orange-600 text-white px-5 py-2 rounded hover:bg-orange-700 transition rounded-2xl outline-none">
                  Buy Now
                </button>
              </NavLink>
            </div>

            <div className="flex gap-2 relative top-5">
              <button onClick={decrement} type="button" className="btn btn-success rounded-2xl">
                <FaMinus />
              </button>
              <h5>{count}</h5>
              <button onClick={increment} type="button" className="btn btn-success">
                <FaPlus />
              </button>
              <ToastContainer position="top-center" autoClose={2000} theme="light" />
            </div>
          </div>
        </div>
        <CustomerReviews />
      </div>
      <Footer />
    </>
  );
};

export default ProductDetail;
