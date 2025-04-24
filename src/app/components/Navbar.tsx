
function Navbar() {
  return (
    <nav>
      <div className=" w-full mx-auto px-4 sm:px-6 lg:px-8 h-26 md:h-32 shadow-2xl">
        <div className="flex flex-col items-center justify-center h-16 pt-10 md:pt-16">
          <div className="flex-shrink-0 text-white text-2xl sm:text-4xl px-0 md:px-15 font-bold font-pacifico">
            SaaS <span className='text-[#F29F58]'>or not</span>
          </div>
          <div className='text-white font-oxanium text-sm sm:text-lg mt-2 px-0 md:px-15 text-center'>
            <div className='flex items-center gap-2 '>
              Train your mind to find success ideas
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar