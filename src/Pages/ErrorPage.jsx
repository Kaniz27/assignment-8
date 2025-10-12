import React from "react";
import { Link } from "react-router-dom";
import Header from "../Layout/Header"; // ✅ Navbar visible রাখার জন্য

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center">
      {/* ✅ Navbar visible */}
      <Header />

      {/* ❌ Error content */}
      <div className="flex flex-col items-center justify-center flex-1">
        <h1 className="text-6xl font-bold text-red-600 mb-4">404</h1>
        <p className="text-gray-700 text-lg mb-6">
          Oops! The page you’re looking for doesn’t exist.
        </p>

        {/* 🏠 Redirect Button */}
        <Link
          to="/"
          className="bg-blue-500 text-white px-6 py-3 rounded-3xl hover:bg-blue-600 transition"
        >
          Go Back to Homepage
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
