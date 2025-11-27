import React from 'react'
import Designcardone from './Designcardone'
import { Link } from 'react-router-dom'
const HomeCards = () => {
  return (
    <div>

 <section className="py-5">
      <div className="container mx-auto p-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* <!-- Learners --> */}
         <Designcardone bg="bg-gradient-to-r from-gray-900 via-black to-gray-900">

            <h1 className="text-3xl text-white font-bold">For Learners</h1>
            <p className="text-white text-sm mt-2  mb-2 text-[20px]">Browse our courses and jump to start learning today.</p>
           <Link to="/courses" className="text-center text-[15px] bg-white px-3 py-1 rounded hover:bg-blue-500 hover:text-white">Browse Course</Link>
         
         </Designcardone>
        
           {/* <!-- Instructors --> */}
           
           <Designcardone bg="bg-gradient-to-r from-gray-900 via-black to-gray-900">
            <h1 className="text-3xl text-white  shadow-2xl font-bold">For Instructors</h1>
            <p className="text-white text-sm mt-2 mb-2 text-[20px]">Create a course and start quickly learning it.</p>
           <Link to="/addcourse" className="text-center text-[15px] bg-white px-4 py-1 rounded hover:bg-yellow-500 hover:text-white">Add Course</Link>
        
           </Designcardone>

        </div>
      </div>
</section>


    </div>
  )
}

export default HomeCards