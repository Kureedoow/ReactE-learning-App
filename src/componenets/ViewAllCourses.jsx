import React from 'react'
import { Link } from 'react-router-dom'

const ViewAllCourses = () => {
  return (
    <div>
      <div className="container mx-auto p-4 flex justify-center">
  <Link
    to="/courses"
    className="px-16 py-2 text-2xl font-bold rounded-md
               bg-gradient-to-r from-yellow-400 to-yellow-500
               text-black shadow-md hover:shadow-xl transition-all duration-300
               hover:from-yellow-500 hover:to-yellow-600 
               hover:scale-105"
  >
    View All Courses
  </Link>
</div>

    </div>
  )
}

export default ViewAllCourses
