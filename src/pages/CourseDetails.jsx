import React, { useEffect, useState } from "react";
import Footer from '../componenets/Footer'
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
const CourseDetails = () => {
  const [course,setcourse] = useState(null);
  const [loading,setloading] = useState(true)
  const {id} = useParams()
  useEffect(()=>{
    const fetchCourse = async()=>{
      try {
       const response = await fetch(`http://localhost:3000/CoursesData/${id}`) 
       const data = await response.json()
       setcourse(data)
       setloading(false)
      } catch (error) {
       console.log(error);
        
      }
    }
    fetchCourse ()
  },[])
  return (
    <>
   {loading? <h1>Course data loading......</h1>:<div>
     <div className="mt-20 px-2">
      <section className="max-w-6xl mx-auto">

        {/* Back Button */}
        <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white inline-flex items-center px-4 py-2 rounded-lg text-white shadow-lg border border-gray-700 hover:bg-gray-800 mb-8">
  <FaArrowLeft className="mr-2" />
  <Link to="/courses" className="font-semibold hover:text-blue-400">
    Back to Courses
  </Link>
</div>


        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Left Column */}
          <div className="space-y-6">

            {/* Course Header */}
            <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white p-6 rounded-xl border border-gray-700 shadow-lg">
              <div>
                <p className="text-blue-400 text-sm font-medium">{course.type}</p>
                <h1 className="text-white text-2xl font-bold mt-1">{course.title}</h1>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <i className="fa-solid fa-code text-blue-300"></i>
                <p className="text-gray-300 text-sm">{course.technology}</p>
              </div>
            </div>

            {/* Course Description */}
            <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white p-6 rounded-xl border border-gray-700 shadow-lg">
              <h1 className="text-blue-400 text-lg font-bold">Course Description</h1>

              <p className="text-gray-300 text-sm mt-3 leading-relaxed">
               {course.description}
              </p>

              <hr className="border-gray-700 my-4" />

              <div className="flex items-center justify-between text-sm font-semibold">
                <p className="text-blue-400">Duration: {course.duration}</p>
                <p className="text-red-400">Price: ${course.price}</p>
              </div>
            </div>

          </div>

          {/* Right Column - Instructor Info */}
          <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white p-6 rounded-xl border border-gray-700 shadow-lg">
            <h1 className="text-blue-400 text-lg font-bold text-center">
              Instructor Information
            </h1>

            <p className="text-yellow-400 text-center font-semibold mt-2">
             {course?.instructor?.name}
            </p>

            <p className="text-gray-300 text-sm mt-3 leading-relaxed">
              {course?.instructor?.description}
            </p>

            <hr className="border-gray-700 my-4" />

            <div className="space-y-3 text-sm">
              <p className="bg-gray-700 text-white p-2 rounded">Contact Email:</p>
              <p className="bg-blue-600 text-white p-2 rounded"> {course?.instructor?.contactEmail}</p>

              <p className="bg-gray-700 text-white p-2 rounded">Phone Number:</p>
              <p className="bg-blue-600 text-white p-2 rounded">{course?.instructor?.contactPhone}</p>
            </div>
          </div>
        </div>

        {/* Manage Course Section */}
        <div className="bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white p-6 mt-10 rounded-xl border border-gray-700 shadow-lg">
          <h1 className="text-white text-center text-lg font-bold">Manage Course</h1>

          <div className="flex flex-col gap-3 mt-5">

            <a className="bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg font-medium transition">
              <i className="fa-solid fa-pen-to-square mr-2"></i>Edit
            </a>

            <a className="bg-red-600 hover:bg-red-700 text-white text-center py-2 rounded-lg font-medium transition">
              <i className="fa-solid fa-trash mr-2"></i>Delete
            </a>

            <a className="bg-gray-700 hover:bg-gray-800 text-white text-center py-2 rounded-lg font-medium transition">
              <i className="fa-solid fa-gear mr-2"></i>Settings
            </a>

          </div>
        </div>
      </section>
      
    </div>
    </div>}
    <Footer/>
    </>
  );
};

export default CourseDetails;
