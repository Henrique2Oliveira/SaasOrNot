"use client";

import Link from 'next/link';
import { useRouter } from "next/navigation";

function Navbar() {
  const router = useRouter();

  const handleClick = () => {
    router.replace("/"); // navigate
    router.refresh();    // force reload the page (fetch new data, reset state)
  };

  return (
    <nav>
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 h-26 md:h-32 shadow-2xl">
        <div className="flex flex-col items-center justify-center h-16 pt-10 md:pt-16">
          <Link href="/" onClick={handleClick}>
            <div className="flex-shrink-0 text-white text-2xl text-center sm:text-4xl px-0 md:px-15 font-bold font-pacifico cursor-pointer">
              SaaS <span className='text-[#F29F58]'>or not</span>
            </div>
            <div className='text-white font-oxanium text-sm sm:text-lg mt-2 px-0 md:px-15 text-center cursor-pointer'>
              <div className='flex items-center gap-2'>
                Train your mind to spot winning ideas
              </div>
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
