import Game from "./components/Game/Game";
import Image from "next/image";
import boosts from "../templateForBoosts.json";


export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 pb-45 ">
      <Game />

      <hr className="w-[80%] my-5 text-[#747474]" />

      <h1 className="text-3xl md:text-5xl font-oxanium text-center my-10">
        <p className="text-[#d6c345] text-2xl">Train your mind to find success ideas</p>
        <p>Real Life <b>Boosts</b></p>
      </h1>

      <div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 space-y-4 md:space-y-0 text-[1rem] md:text-1xl lg:text-2xl">
        {boosts.map((boost, index) => (
          <div key={index}>
            <Image src="/image.jpg" width={100} height={100} alt="Book" />
            <h2 className="text-lg md:text-xl">{boost.category}</h2>
            <ul>
              {boost.examples.map((example, index) => (
                <li key={index}>
                  <h3 className="text-md">{example.title}</h3>
                  <p className="text-sm">{example.description}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>


      {/* real life boost static with buttons to links affiliates divided in 3 parts (components) */}

    </div>
  );
}

