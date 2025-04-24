import GameCard from "./GameCard"

function Game() {
  return (
    < div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 space-y-4 md:space-y-0 text-[1rem] md:text-1xl lg:text-2xl" >
      <GameCard />
      <span className="text-5xl font-bold font-pacifico p-1 md:p-5 m-2">or</span>
      <GameCard />
    </div >
  )
}

export default Game