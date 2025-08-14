import React, { useContext } from "react";
import { Link } from "react-router";
import { cartContext } from "../../context/MainContext";

const Header = () => {
  // let myGlobeData =useContext(cartContext) .......//calling here data
  let {cart}= useContext(cartContext); // Destructuring cart from context
  return (
    <header className="bg-gray-800 text-white px-8 py-4 flex items-center justify-between">
      <div className="font-bold text-2xl">MyApp</div>
      <nav className="space-x-8">
        <Link to="/" className="hover:text-gray-300 transition">Home</Link>
        <Link to="/about" className="hover:text-gray-300 transition">About</Link>
        <Link to="/contact" className="hover:text-gray-300 transition">Contact</Link>
        <Link to="/cart" className="hover:text-gray-300 transition">Cart ({cart})</Link>
      
      </nav>
    </header>
  );
};
export default Header;
