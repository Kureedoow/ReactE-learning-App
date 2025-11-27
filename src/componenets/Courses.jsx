import React, { useEffect, useState } from 'react';
import CourseCard from './CourseCard';
// import CoursesData from '../CoursesData.json'

const Courses = ({isHome}) => {
  // console.log(CoursesData);
  const [CoursesData,setCoursesData] = useState([]);
  useEffect(()=>{
const fetchCoursesData = async()=>{
  const ApiURL = isHome?"http://localhost:3000/CoursesData?_limit=3"
  :"http://localhost:3000/CoursesData"
  try {
  const response = await fetch(ApiURL)
  const data = await response.json()
  setCoursesData(data)
  } catch (error) {
   console.log(error);
    
  }
}
fetchCoursesData();
  },[])
  return (
    <>
      {/* Here is the courses section page */}
      <section className="bg-black">
        <div className="container mx-auto p-6">
          <h1 className="text-center text-white font-extrabold text-3xl mb-8">
             {isHome? "Recent Courses":"All Ccourses"}
            </h1>
          <div className="course-cards grid grid-cols-1 sm:grid-cols-3 gap-4">
            {
             CoursesData.map((course)=>(
             <CourseCard course={course}/>
             ))
            }

            {/* <CourseCard
           course = {{
            type: "Front-End",
            title: "HTML AND css",
            description: "This complete course will guide you to become an expert in HTML and CSS by building stunning responsive projects.",
            duration: "2Month",
            price:"$20",
            technology: "Html and Css"
           }}
            /> */}

            
            
          </div>
        </div>
      </section>
    </>
  );
};

export default Courses;
