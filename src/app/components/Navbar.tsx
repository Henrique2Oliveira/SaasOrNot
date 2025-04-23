import React from 'react'

function Navbar() {

  return (
    <nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center h-16 pt-12">
          <div className="flex-shrink-0 text-white text-4xl font-bold font-pacifico">
            SaaS <span className='text-[#F29F58]'>or not</span>
          </div>
          <div className='text-white font-oxanium text-lg mt-2'>  
            Train your mind to find success ideas
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar