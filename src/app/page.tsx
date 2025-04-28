import Game from "./components/Game/Game";
import Image from "next/image";
import boosts from "../templateForBoosts.json";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 pb-45 ">
      <Game />

      <hr className="w-[80%] my-5 text-[#747474]" />

      {/* separte component */}
      <div className="text-center my-6">
        <h1 className="text-3xl md:text-5xl font-oxanium mb-4">Real Life <b className="underline">Boosts</b></h1>
        <p className="text-[#e4e4e4] text-1xl md:text-2xl font-oxanium pb-4">Train your mind to find success ideas</p>
      </div>

      <div className="flex flex-col md:flex-col justify-center md:space-x-4 space-y-4 md:space-y-0 text-[1rem] md:text-1xl lg:text-2xl md:w-[80%] font-oxanium">
        {boosts.map((boost, index) => (
          <>
            <h2 className="text-3xl md:text-5xl  my-7 text-center font-pacifico">{boost.category}</h2>
            <div key={index} >
              <ul className=" justify-center flex flex-wrap p-2 gap-4">
                {boost.examples.map((example, index) => (
                  <li key={index} className="mx-7 my-5 text-center inline-block max-w-[450px]">
                    <div className="bg-[#0000001a] shadow-lg rounded-lg p-8 md:p-10 hover:scale-104 hover:rotate-2 transition duration-100 ease-in-out">
                      <Link href={example.link} target="blank"  className="items-center justify-center flex flex-col text-center">
                        <Image src={example.img} className="shrink-1 " width={200} height={200} alt={`Book cover - ${example.title}`} />
                        <h3 className="text-md m-3">{example.title}</h3>
                        <p className="text-sm max-w-fit">{example.description}</p>
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ))}
      </div>

      {/* real life boost static with buttons to links affiliates divided in 3 parts (components) */}

    </div>
  );
}

