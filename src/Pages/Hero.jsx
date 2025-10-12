import React, { useState } from "react";
import heroImage from "../assets/banner-img-1.png";

const Hero = ({ handleSearch }) => {
  const [searchText, setSearchText] = useState("");

  return (
    <div>
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center px-16 rounded-3xl lg:px-20 bg-white">
        {/* Text Section */}
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
          <h1 className="text-4xl font-bold text-gray-800 text-center py-5hear">
           Dependable Care, Backed by Trusted <br /> Professionals.
          </h1>
          <p className="text-gray-600 text-center">
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's <br /> a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
          </p>

          {/* Search */}
          <form
            onSubmit={(e) => {
              handleSearch(e, searchText);
              setSearchText("");
            }}
          >
            <div className="flex space-x-2 mt-4">
              <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                type="text"
                placeholder="Search doctors..."
                className="px-4 py-2 border w-80 rounded-full focus:outline-none"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600"
              >
                Search Now
              </button>
            </div>
          </form>

          {/* Banner Images */}
          <div className="flex flex-col md:flex-row gap-8 justify-between items-center py-10 container mx-auto px-16">
            <img src={heroImage} alt="Hero" className="w-120 rounded-lg shadow-lg" />
            <img src={heroImage} alt="Hero" className="w-120 rounded-lg shadow-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
