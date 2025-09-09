import React from 'react'
import Designcardone from './Designcardone'
const HomeCards = () => {
  return (
    <div>

 <section className="py-5">
      <div className="container mx-auto p-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* <!-- Learners --> */}
         <Designcardone bg="bg-gradient-to-r from-gray-900 via-black to-gray-900">

            <h1 className="text-2xl text-white font-bold">For Learners</h1>
            <p className="text-white text-sm mt-2  mb-2 text-[10px]">Browse our courses and jump to start learning today.</p>
           <a href="courses.html" className="text-center text-[9px] bg-white px-3 py-1 rounded hover:bg-blue-500 hover:text-white">Browse Course</a>
         
         </Designcardone>
        
           {/* <!-- Instructors --> */}
           
           <Designcardone bg="bg-gradient-to-r from-gray-900 via-black to-gray-900">
            <h1 className="text-2xl text-white  shadow-2xl font-bold">For Instructors</h1>
            <p className="text-white text-sm mt-2 mb-2 text-[10px]">Create a course and start quickly learning it.</p>
           <a href="AddCorse.html" className="text-center text-[10px] bg-white px-4 py-1 rounded hover:bg-yellow-500 hover:text-white">Add Course</a>
        
           </Designcardone>

        </div>
      </div>
</section>


    </div>
  )
}

export default HomeCards