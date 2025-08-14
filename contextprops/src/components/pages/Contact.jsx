import React from "react";

const Contact = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] bg-white px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Contact Us
      </h1>
      <p className="text-lg text-gray-600 max-w-xl text-center mb-8">
        Have questions or feedback? Fill out the form below and we'll get back to you soon!
      </p>
      <form className="bg-gray-100 rounded-lg p-8 shadow-md max-w-md w-full flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 resize-none"
        />
        <button
          type="submit"
          className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
        >
          Send Message
        </button>
      </form>
    </main>
  );
};

export default Contact;