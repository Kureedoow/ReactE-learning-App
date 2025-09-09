import React from 'react'

const Navbar = () => {
  return (
    <div>

         {/* <!-- Here is the navbar section --> */}
    <nav className=" navbar border-b-1 border-white bg-black fixed w-full">
   <div className="max-w-140 mx-auto px-2 sm:px-6 lg:px-8">
            <div className="h-10 flex items-center">
            <div className="flex items-center justify-center flex-1 md:item-stretch "> 
              {/* <!-- logo --> */}
       
              <a href="index.html" className="flex items-center">
                {/* <!-- <img className="h-7 w-auto " src="/logo.png" alt=""> --> */}
                <span className=" fixed ml-2 mt-2 text-blue-500 text-[16px] font-extrabold hover:text-white font-extrabold">Somali<span className="text-white hover:text-blue-500 text-3xl">Youth</span>Brain</span>
              </a>
              <div className="ml-auto">
                <div className="space-x-3">
                  <a href="index.html" className="text-white text-[8px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded">Home</a>
                  <a href="courses.html" className="text-white text-[8px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded">Courses</a>
                  <a href="AddCorse.html" className="text-white text-[8px] font-bold bg-blue-500 hover:text-black hover:bg-white px-3 py-1 rounded">Add course</a>
                 
                </div>
              </div>
            </div>
          </div>
   </div>
   </nav>
    </div>
  )
}

export default Navbar