import React, { useState } from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-black border-b border-white z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a href="index.html" className="flex items-center">
            <span className="text-blue-500 text-lg font-extrabold hover:text-white">
              Somali{" "}
              <span className="text-white hover:text-blue-500 text-2xl">
                Youth
              </span>{" "}
              Brain
            </span>
          </a>

          {/* Hamburger Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white md:hidden text-3xl font-bold focus:outline-none"
          >
            {menuOpen ? "✖" : "☰"}
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-4">
            <Link
              to="/"
              className="text-white text-xs font-bold bg-blue-500 hover:bg-white hover:text-black px-4 py-1 rounded"
            >
              Home
            </Link>
            <Link
              to="/courses"
              className="text-white text-xs font-bold bg-blue-500 hover:bg-white hover:text-black px-4 py-1 rounded"
            >
              Courses
            </Link>
            <Link
              to="/addcourse"
              className="text-white text-xs font-bold bg-blue-500 hover:bg-white hover:text-black px-4 py-1 rounded"
            >
              Add Course
            </Link>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden flex flex-col space-y-2 pb-3">
            <Link
              to="/"
              className="text-white text-xs font-bold bg-blue-500 hover:bg-white hover:text-black px-4 py-1 rounded text-center"
            >
              Home
            </Link>
            <Link
             to="/courses"
              className="text-white text-xs font-bold bg-blue-500 hover:bg-white hover:text-black px-4 py-1 rounded text-center"
            >
              Courses
            </Link>
            <Link
           to="addcourse"
              className="text-white text-xs font-bold bg-blue-500 hover:bg-white hover:text-black px-4 py-1 rounded text-center"
            >
              Add Course
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
