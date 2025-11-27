import React from "react";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <>
      <footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white py-10 mt-10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h2 className="text-xl font-bold mb-3">About Us</h2>
            <p className="text-sm leading-relaxed text-gray-300">
              Somali Youth Brain is dedicated to empowering the next generation
              of developers through accessible and engaging online courses. We
              provide top-quality resources to help individuals grow in their
              tech careers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-xl font-bold mb-3">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-yellow-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/courses"
                  className="hover:text-yellow-400 transition"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/addcourse"
                  className="hover:text-yellow-400 transition"
                >
                  Add Course
                </Link>
              </li>
              <li>
                <Link
                  to="contact.html"
                  className="hover:text-yellow-400 transition"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Social + Newsletter */}
          <div>
            <h2 className="text-xl font-bold mb-3">Connect with Us</h2>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-yellow-400">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="hover:text-yellow-400">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="hover:text-yellow-400">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="hover:text-yellow-400">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
            {/* Newsletter */}
            <form className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 text-sm rounded-l bg-gray-800 border border-gray-700 focus:outline-none"
              />
              <button className="px-4 py-2 bg-yellow-500 text-black text-sm font-semibold rounded-r hover:bg-yellow-600 transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <hr className="my-6 border-gray-700" />
        <div className="text-center text-gray-400 text-xs">
          <p>© 2025 Somali Youth Brain. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
