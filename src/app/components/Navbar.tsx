
import { HiOutlineLightBulb } from 'react-icons/hi';

function Navbar() {
  return (
    <nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center h-16 pt-10 md:pt-16">
          <div className="flex-shrink-0 text-white text-2xl sm:text-4xl font-bold font-pacifico">
            SaaS <span className='text-[#F29F58]'>or not</span>
          </div>
          <div className='text-white font-oxanium text-sm sm:text-lg mt-2 text-center'>
            <div className='flex items-center gap-2 m-1'>
              Train your mind to find success ideas
              <HiOutlineLightBulb className='w-5 h-5' />
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar