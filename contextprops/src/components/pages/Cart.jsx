import React from "react";

const Cart = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50 px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Your Cart
      </h1>
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full flex flex-col items-center">
        <p className="text-gray-600 text-lg mb-4 text-center">
          Your cart is currently empty.
        </p>
        <button className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition">
          Continue Shopping
        </button>
      </div>
    </main>
  );
};

export default Cart;