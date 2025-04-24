import Game from "./components/Game/Game";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 pb-45">
      <h1 className="text-2xl md:text-4xl font-bold mb-4 font-oxanium text-center">
        which one of them made success?
      </h1>

      <Game />

      {/* Text bottom saying train your mind to find success ideas */}

      {/* <hr className="w-[80%] my-5 text-[#747474]" /> */}

      {/* real life boost static with buttons to links affiliates divided in 3 parts (components) */}

    </div>
  );
}
