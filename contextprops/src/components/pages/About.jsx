import React, { useContext } from "react";
import { cartContext } from "../../context/MainContext";

const About = () => {
  let {cart}=useContext(cartContext);
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] bg-white px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        About MyApp ({cart})
      </h1>
      <p className="text-lg text-gray-600 max-w-xl text-center mb-6">
        MyApp is a modern web application designed to help users manage their tasks efficiently and intuitively.
        Our mission is to provide a seamless experience with a clean and user-friendly interface.
      </p>
      <div className="bg-gray-100 rounded-lg p-6 shadow-md max-w-md">
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Our Values</h2>
        <ul className="list-disc list-inside text-gray-600">
          <li>Efficiency</li>
          <li>Reliability</li>
          <li>User-Centric Design</li>
        </ul>
      </div>
    </main>
  );
};

export default About;