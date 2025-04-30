import Game from "./components/Game/Game";
import RealLifeBoosterCard from "./components/RealLifeBoosterCard";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 md:pb-45 ">

      <Game />

      <hr className="md:w-[80%] w-[100%] my-5 text-[#747474]" />

      <RealLifeBoosterCard />
      
    </div>
  );
}

