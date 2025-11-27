import React from 'react'

const Hero = ({title,subtitle}) => {
  return (
    <div>

         {/* <!-- Here is the hero section --> */}
   <section className="  bg-gradient-to-r from-gray-900 via-black to-gray-900 py-16 mb-6">
  <div className="max-w-8xl mx-auto px-6 text-center text-white">
    
    {/* Title */}
    <h1 className=" mt-24 font-extrabold text-3xl md:text-5xl lg:text-6xl mb-4">
      {title}
    </h1>

    {/* Accent underline */}
    <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6 rounded"></div>

    {/* Subtitle */}
    <p className="text-gray-300 text-base md:text-lg leading-relaxed">
      {subtitle}
    </p>
  </div>
</section>

    </div>
  )
}

export default Hero