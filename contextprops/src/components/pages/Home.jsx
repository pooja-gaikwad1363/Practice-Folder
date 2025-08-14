import React, { useContext } from "react";
import { cartContext } from "../../context/MainContext";

const Home = () => {
  let {cart,setCart}=useContext(cartContext);
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50 px-6 py-12 mb-5">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        Welcome to MyApp
      </h1>
      <p className="text-lg text-gray-600 max-w-xl text-center mb-8">
        Discover the features of our application. 
        Navigate through the menu to learn more about what we offer. 
        Enjoy a seamless experience!
      </p>
       <button onClick={()=> setCart(cart+1)} className="mt-4 bg-blue-500 text-white px-4 py-2 m-5 rounded">
        Add To Cart
      </button>
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
        alt="Welcome"
        className="rounded-lg shadow-lg max-w-full h-auto mt-4"
      />

     
    </main>
  );
};

export default Home;