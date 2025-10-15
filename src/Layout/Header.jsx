
import React from 'react';
import logo from "../assets/logo.png"; 
import { NavLink } from 'react-router-dom';


const Header = () => {
    return (
        <>
           <nav className="flex items-center justify-between py-4 sm:py-5 md:py-6 container mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-16

">
      
      {/* Logo */}
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="h-10 w-auto" />
        <p className='pl-2'>Phudu</p>
      </div>

      {/* Nav Links */}
      <div className="flex space-x-6">
        <NavLink to="/" className="text-gray-700 hover:text-blue-500">Home</NavLink>
        <NavLink to="/booking" className="text-gray-700 hover:text-blue-500">My Bookings</NavLink>
        <NavLink to="/blogspage" className="text-gray-700 hover:text-blue-500">Blogs</NavLink>
        <NavLink to="/contact" className="text-gray-700 hover:text-blue-500">Contact Us</NavLink>
      </div>

      {/* Button */}
      <div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded-3xl hover:bg-blue-600">
          Emergency
        </button>
      </div>

    </nav>
        </>
    );
};

export default Header;
