import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="border-b border-white bg-black fixed w-full z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <a href="index.html" className="flex items-center">
            <span className="ml-2 text-blue-500 text-[16px] font-extrabold hover:text-white">
              Somali
              <span className="text-white hover:text-blue-500 text-3xl">
                Youth
              </span>
              Brain
            </span>
          </a>

          {/* Hamburger Button (mobile) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white md:hidden focus:outline-none"
          >
            {menuOpen ? (
              <span className="text-2xl font-bold">✖</span>
            ) : (
              <span className="text-2xl font-bold">☰</span>
            )}
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-3">
            <a
              href="index.html"
              className="text-white text-[10px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded"
            >
              Home
            </a>
            <a
              href="courses.html"
              className="text-white text-[10px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded"
            >
              Courses
            </a>
            <a
              href="AddCorse.html"
              className="text-white text-[10px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded"
            >
              Add Course
            </a>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden flex flex-col space-y-2 pb-3">
            <a
              href="index.html"
              className="text-white text-[10px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded text-center"
            >
              Home
            </a>
            <a
              href="courses.html"
              className="text-white text-[10px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded text-center"
            >
              Courses
            </a>
            <a
              href="AddCorse.html"
              className="text-white text-[10px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded text-center"
            >
              Add Course
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
