"use client"

import GameCard from "./GameCard"

function Game() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 space-y-4 md:space-y-0 text-[1rem] md:text-1xl lg:text-2xl" >
        <GameCard />
        <span className="text-5xl font-bold font-pacifico p-1 md:p-5 m-2">or</span>
        <GameCard />
      </div >

      <button className="relative inline-flex items-center text-2xl justify-center p-0.5 my-4 me-2 overflow-hidden font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white cursor-pointer">
        <span className="relative px-6 py-4 transition-all ease-in duration-75 bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
          Next
        </span>
      </button>

    </div>
  )
}

export default Game
