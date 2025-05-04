import Link from 'next/link';

function Navbar() {
  return (
    <nav>
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 h-26 md:h-32 shadow-2xl">
        <div className="flex flex-col items-center justify-center h-16 pt-10 md:pt-16">
          <Link href="/">
            <div className="flex-shrink-0 text-2xl text-center sm:text-4xl px-0 md:px-15 font-bold font-oxanium cursor-pointer">
              <span className="bg-gradient-to-r from-[#f9cc45] to-[rgb(248,209,69)] bg-clip-text text-transparent dark:bg-gradient-to-r dark:from-[#ffda6c] dark:to-[rgb(248,94,94)]">
                <span className='dark:text-white text-white'>StartUp or</span> Flop?
              </span>
            </div>
            <div className=' text-white font-oxanium text-sm sm:text-lg mt-2 px-0 md:px-16 text-center cursor-pointer'>
              Build your startup instinct skills
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

