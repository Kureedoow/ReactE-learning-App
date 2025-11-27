import React from 'react'
import Navbar from '../componenets/Navbar'
import Hero from '../componenets/Hero'
import HomeCards from '../componenets/HomeCards'
import Courses from '../componenets/Courses'
import ViewAllCourses from '../componenets/ViewAllCourses'
import Footer from '../componenets/Footer'

const HomePage = () => {
  return (
    <>
 <Navbar/>
     <Hero title=" Become An Expert Mern Stack Developer" subtitle=" Become An Expert Mern Stack Developer"/>
         {/* -- Here is the instructors and learners section */}
       <HomeCards/>
     
         
     {/* Here is the courses section page */}
     <Courses isHome={true}/>
     {/* <!-- Here is the all course view section --> */}
     <ViewAllCourses/>
     <Footer/>
    
     
     
     
     
      
    </>
  )
}

export default HomePage
