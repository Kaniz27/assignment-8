import React from 'react';
import logo from "../assets/logo.png"; 
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <>
           <nav className="flex items-center justify-between p-4 py-6 container mx-auto px-16">
      
      {/* Logo */}
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="h-10 w-auto" />
        <p className='pl-2'>Phudu</p>
      </div>

      {/* Nav Links */}
      <div className="flex space-x-6">
        <NavLink to="/" className="text-gray-700 hover:text-blue-500">Home</NavLink>
        <NavLink to="/about" className="text-gray-700 hover:text-blue-500">About</NavLink>
        <NavLink to="/services" className="text-gray-700 hover:text-blue-500">Services</NavLink>
        <NavLink to="/contact" className="text-gray-700 hover:text-blue-500">Contact</NavLink>
      </div>

      {/* Button */}
      <div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Emergency
        </button>
      </div>

    </nav>
        </>
    );
};

export default Header;