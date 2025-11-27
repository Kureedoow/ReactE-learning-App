import React from 'react'

import Footer from '../componenets/Footer'
import Courses from '../componenets/Courses'

const CoursePage = () => {
  return (
    <div className='mt-14'>
       <section className="bg-black py-12 mb-2">
      <div className="text-white max-w-140 mx-auto px-4 sm:px-6 lg:8">
        <div className="text-center">
         
            <p className="text-center text-justify mt-2 font-normal text-xl">Master FrontEnd and Backend with this comprehensive course designed for all skill levels.
                Learn essential concepts and practical skills 
                through engaging lessons and hands-on activities, guided by expert instructors.!</p>
        </div>
      </div>

    </section>
      <Courses/>
      <Footer/>
    </div>
  )
}

export default CoursePage
