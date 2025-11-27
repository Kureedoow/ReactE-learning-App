import React from 'react'

const NotFoundPage = () => {
  return (
    <div className='mt-14 bg-black w-full min-h-screen'>
      <section className="flex flex-col items-center justify-center min-h-screen">
  <h1 className="text-8xl text-white font-extrabold mb-4">OOPS! S</h1>
  <p className='text-8xl text-white  font-extrabold mb-4'>🙏🏽</p>
  <h2 className=" text-white  text-6xl font-bold mb-12">404 | NotFoundPage</h2>
  <a
  href="/"
  className="text-xl sm:text-2xl md:text-3xl lg:text-5xl border-8 border-yellow-500 bg-yellow-400 text-black mx-auto font-extrabold px-6 sm:px-8 py-3 sm:py-4 rounded text-center"
>
  Go Back Please!
</a>

</section>

    </div>
  )
}

export default NotFoundPage

