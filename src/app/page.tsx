"use client";
import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <h1 className="text-2xl font-bold text-center">📱 Online Mobiles Store</h1>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-12 px-6">
        <h2 className="text-3xl font-semibold mb-4 text-gray-800">
          Find Your Dream Mobile
        </h2>
        <p className="text-gray-600 text-center max-w-xl">
          Browse the latest smartphones with amazing features at unbeatable
          prices. Shop now and get fast delivery at your doorstep!
        </p>
      </section>

      {/* Products Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 pb-12">
        {/* Product Card */}
        {[
          { name: "iPhone 15 Pro", price: "$1200", img: "/ip.jpg" },
          { name: "Samsung Galaxy S24", price: "$1100", img: "/sm.jpg" },
          { name: "Google Pixel 9", price: "$999", img: "go.jpg" },
        ].map((mobile, idx) => (
          <div
            key={idx}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={mobile.img}
              alt={mobile.name}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-lg font-bold text-gray-800">{mobile.name}</h3>
            <p className="text-blue-600 font-semibold">{mobile.price}</p>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Buy Now
            </button>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white text-center p-4">
        <p>© {new Date().getFullYear()} Online Mobiles Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
