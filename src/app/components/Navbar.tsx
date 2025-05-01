import Link from 'next/link';

function Navbar() {
  return (
    <nav>
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 h-26 md:h-32 shadow-2xl">
        <div className="flex flex-col items-center justify-center h-16 pt-10 md:pt-16">
          <Link href="/">
            <div className="flex-shrink-0 text-2xl text-center sm:text-4xl px-0 md:px-15 font-bold font-oxanium cursor-pointer">
              <span className="bg-gradient-to-r from-[#f6c634] to-[rgb(242,52,52)] bg-clip-text text-transparent dark:bg-gradient-to-r dark:from-[#f6c634] dark:to-[rgb(242,52,52)]">
                StartUp<span className='dark:text-white text-white'> or</span> Flop?
              </span>
            </div>
            <div className='flex items-center gap-2 text-white font-oxanium text-sm sm:text-lg mt-2 px-0 md:px-15 text-center cursor-pointer'>
              Train your mind to spot winning ideas
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

