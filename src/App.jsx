import React from 'react'
import Navbar from './componenets/Navbar'
import Hero from './componenets/Hero'
import HomeCards from './componenets/HomeCards'

const App = () => {
  return (
  <>
  
   <Navbar/>
   <Hero title=" Become An Expert Mern Stack Developer" subtitle=" Become An Expert Mern Stack Developer"/>
  <HomeCards/>
    {/* <!-- Here is the instructors and learners section --> */}
 
{/* <!-- Here is the courses section page --> */}
<section className="bg-black">
  <div className="container mx-auto p-2">
    <h1 className="text-center text-white font-bold text-2xl mb-8">Recent Courses</h1>
    <div className="course-cards grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* <!--Coursr information starts here  --> */}
      <div className="bg-white rounded hover:bg-green-500 trasition: duration-1000 hover:translate-y-2 duration-300 ">
      <div className="p-2">
        {/* <!-- course category --> */}
        <div className="mb-1"> 
          <span className="text-[10px] text-gray-500">Fron-End</span>
          <h2 className="text-[10px] font-bold">HTML AND CSS</h2>
        </div>
        <p className="text-[7px]">This course will guide become expert html and css with real bulding stunning resposive projects...</p>
        <div className="text-[10px] flex justify-between mt-2 mb-2">
          <h1 className="text-yellow-700">duratiion: 2moth</h1>
          <h2 className="text-red-500">Price:$10</h2>
       </div>
        <hr className="text-indigo-100 shadow-2xl"/>
      </div>
         <div className="flex justify-between mb-2">
          <span className="text-[10px] font-bold mx-2">
            <i className="fa-solid fa-code"></i>
            Html, Css
          </span>
          <a href="course.html" className="text-[7px] text-white font-extrabold rounded-sm bg-black mx-2 px-1 py-1">Read More</a>
         </div>
         </div>
    {/* <!-- card-2 --> */}
    <div className="bg-white rounded hover:bg-green-500 trasition: duration-1000 hover:translate-y-2 duration-300 ease-in-out">
      <div className="p-2">
        {/* <!-- course category --> */}
        <div className="mb-1"> 
          <span className="text-[10px] text-gray-500">Fron-End</span>
          <h2 className="text-[10px] font-bold">Javascript</h2>
        </div>
        <p className="text-[7px]">This course will guide become expert Javascript by dealing with real world projects...</p>
        <div className="text-[10px] flex justify-between mt-2 mb-2">
          <h1 className="text-yellow-700">duratiion: 2moth</h1>
          <h2 className="text-red-500">Price:$13</h2>
       </div>
        <hr className="text-indigo-100 shadow-2xl"/>
      </div>
         <div className="flex justify-between mb-2">
          <span className="text-[10px] font-bold mx-2">
            <i className="fa-solid fa-code"></i>
            Javascript
          </span>
          <a href="index.html" className="text-[7px] text-black bg-yellow-500 font-extrabold rounded-sm bg-black mx-2 px-1 py-1">Read More</a>
         </div>
         </div>
         {/* <!-- card-3 --> */}
         <div className="bg-white rounded hover:bg-green-500 trasition: duration-1000 hover:translate-y-2 duration-300 ease-in-out">
          <div className="p-2">
            {/* <!-- course category --> */}
            <div className="mb-1"> 
              <span className="text-[10px] text-gray-500">Fron-End</span>
              <h2 className="text-[10px] font-bold">React-js</h2>
            </div>
            <p className="text-[7px]">This course will guide become expert React-js Developer...</p>
            <div className="text-[10px] flex justify-between mt-2 mb-2">
              <h1 className="text-yellow-700">duratiion: 4moth</h1>
              <h2 className="text-red-500">Price:$10</h2>
           </div>
            <hr className="text-indigo-100 shadow-2xl"/>
          </div>
             <div className="flex justify-between mb-2">
              <span className="text-[10px] font-bold mx-2">
                <i className="fa-solid fa-code"></i>
                React-js
              </span>
              <a href="index.html" className="text-[7px] text-black bg-blue-500 rounded-sm bg-black mx-2 px-1 py-1">Read More</a>
             </div>
             </div>
            

    </div>
</div>
</section>
{/* <!-- Here is the all course view section --> */}
<section className="bg-black py-6">
  <div className="container mx-auto p-2 text-center">
    <a href="courses.html" className="text-white font-extrabold text-[10px] px-8 py-1 bg-yellow-500  rounded-sm hover:bg-white hover:text-black">View All Courses</a>
  </div>
</section>

<footer className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white py-10 mt-10">
  <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
    
    {/* About Section */}
    <div>
      <h2 className="text-xl font-bold mb-3">About Us</h2>
      <p className="text-sm leading-relaxed text-gray-300">
        Somali Youth Brain is dedicated to empowering the next generation of developers through 
        accessible and engaging online courses. We provide top-quality resources to help 
        individuals grow in their tech careers.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h2 className="text-xl font-bold mb-3">Quick Links</h2>
      <ul className="space-y-2 text-sm">
        <li><a href="index.html" className="hover:text-yellow-400 transition">Home</a></li>
        <li><a href="courses.html" className="hover:text-yellow-400 transition">Courses</a></li>
        <li><a href="AddCourse.html" className="hover:text-yellow-400 transition">Add Course</a></li>
        <li><a href="contact.html" className="hover:text-yellow-400 transition">Contact Us</a></li>
      </ul>
    </div>

    {/* Social + Newsletter */}
    <div>
      <h2 className="text-xl font-bold mb-3">Connect with Us</h2>
      <div className="flex space-x-4 mb-4">
        <a href="#" className="hover:text-yellow-400"><i className="fab fa-facebook-f"></i></a>
        <a href="#" className="hover:text-yellow-400"><i className="fab fa-twitter"></i></a>
        <a href="#" className="hover:text-yellow-400"><i className="fab fa-instagram"></i></a>
        <a href="#" className="hover:text-yellow-400"><i className="fab fa-linkedin-in"></i></a>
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
  <hr className="my-6 border-gray-700"/>
  <div className="text-center text-gray-400 text-xs">
    <p>© 2025 Somali Youth Brain. All rights reserved.</p>
  </div>
</footer>


  
  </>
  )
}

export default App