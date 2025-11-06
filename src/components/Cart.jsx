import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const Cart = () => {
  const { cartItems } = useContext(CartContext);

  if (cartItems.length === 0) {
    return <h2 className="text-center mt-10">Your cart is empty</h2>;
  }

  return (
    <div className="px-10 py-20 text-center">
      <h1 className="text-3xl font-bold mb-6">🛒 Your Cart</h1>
      {cartItems.map((item) => (
        <div key={item.id} className="border-b py-4">
          <img src={item.image} alt={item.title} className="w-40 h-40 mx-auto rounded-xl mb-2" />
          <h2 className="text-2xl">{item.title}</h2>
          <p>₹{item.price}</p>
          <p>Quantity: {item.quantity}</p>
        </div>
      ))}
    </div>
  );
};

export default Cart;
