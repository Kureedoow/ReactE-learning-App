import React from 'react'
import { FaCode } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const CourseCard = ({course}) => {
  return (
    <>
     {/* Course Card 1 */}
            <div className="bg-white rounded hover:bg-green-500 transition duration-1000 hover:translate-y-2 ease-in-out">
              <div className="p-2">
                <div className="mb-1"> 
                  <span className="text-[10px] text-gray-500">{course.type}</span>
                  <h2 className="text-[10px] font-bold">{course.title}</h2>
                </div>
                <p className="text-[10px] line-clamp-3">
                 {course.description} v  
                </p>
                <div className="text-[10px] flex justify-between mt-2 mb-2">
                  <h1 className="text-yellow-700">Duration: {course.duration}</h1>
                  <h2 className="text-red-500">Price: {course.price}</h2>
                </div>
                <hr className="text-indigo-100 shadow-2xl" />
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-[9px] text-blue-500 font-semibold mx-2 flex gap-1 items-center">
                  <FaCode className='mt-[3px]'/>{course.technology}
                </span>
                <Link
                  to={`/courses/${course.id}`}
                  className="text-[7px] text-white font-extrabold rounded-sm bg-black mx-2 px-1 py-1"
                >
                  Read More
                </Link>
              </div>
            </div>
    
    </>
  )
}

export default CourseCard
