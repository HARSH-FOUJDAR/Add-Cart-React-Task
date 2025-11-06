import React from "react";
import { useCart } from "./CartContext";
import { ToastContainer, toast } from "react-toastify";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
const Cart = () => {
  const { cartItems, removeFromCart, clearCart, addToCart } = useCart();

  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const increment = (item) => {
    addToCart({ ...item, quantity: 1 });
  };

  const decrement = (item) => {
    if (item.quantity > 1) {
      addToCart({ ...item, quantity: -1 });
    } else {
      removeFromCart(item.id);
      toast.error("Item removed!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-3xl font-bold mb-8 text-center">Shopping Cart 🛒</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500">Your cart is empty </p>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* ===== Left: Product List ===== */}
          <div className="lg:col-span-2 bg-white shadow rounded-2xl p-6 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-24 object-contain rounded"
                  />
                  <div>
                    <h2 className="font-semibold text-lg">{item.title}</h2>
                    <p className="text-gray-600">₹{item.price}</p>
                    <div className="flex items-center mt-2 gap-2">
                      <button
                        onClick={() => decrement(item)}
                        className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                      >
                        <FaMinus />
                      </button>
                      <span className="px-2">{item.quantity}</span>
                      <button
                        onClick={() => increment(item)}
                        className="bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    removeFromCart(item.id);
                    toast.error("Item removed!");
                  }}
                  className="text-red-600 hover:text-red-800"
                >
                  <FaTrash />
                </button>
              </div>
            ))}

            <button
              onClick={() => {
                clearCart();
                toast.info("Cart cleared!");
              }}
              className="mt-4 bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
            >
              Clear Cart
            </button>
          </div>

          {/* ===== Right: Summary ===== */}
          <div className="bg-white shadow rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Order Summary</h2>
              <p className="flex justify-between">
                <span>Subtotal:</span> <span>₹{total.toFixed(2)}</span>
              </p>
              <p className="text-sm text-gray-500">
                Shipping and taxes calculated at checkout.
              </p>
            </div>
            <NavLink to="/buynow">
              <button className="mt-6 bg-yellow-500 text-black px-6 py-3 rounded font-semibold hover:bg-yellow-400 transition">
                Proceed to Checkout
              </button>
            </NavLink>

          </div>
        </div>
      )}

      <ToastContainer position="top-center" autoClose={2000} theme="light" />
    </div>
  );
};

export default Cart;
