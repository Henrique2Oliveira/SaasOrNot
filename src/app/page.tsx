
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
       {/* Text top saying which one of them made success? */}
      <h1 className="text-4xl font-bold mb-4 font-oxanium">
        which one of them made success?
      </h1>

      {/* the game with 2 cards and or in the middle, row in computador and col in mobile  (component)*/}
      <div className="flex flex-col md:flex-row items-center justify-center space-x-4">
        <div className="bg-[#29244E] shadow-lg rounded-lg p-25 max-w-[25%] m-2 text-center font-oxanium hover:scale-105 transition duration-300 ease-in-out cursor-pointer">
          {/* Card 1 */}
  
          <p>A social network exclusively for food photography, where users share dishes they have just prepared or are eating, and can rate each other.</p>
        </div>
        <span className="text-3xl font-bold font-pacifico p-5">or</span>
        <div className="bg-[#29244E] shadow-lg rounded-lg p-25 max-w-[25%] m-2 text-center font-oxanium hover:scale-105 transition duration-300 ease-in-out cursor-pointer">
          {/* Card 2 */}

          <p>An online platform for selling frozen pizzas where people can build their own pizza and receive it at home frozen, to bake whenever they want.</p>
        </div>
      </div>

      
      {/* Text bottom saying train your mind to find success ideas */}
      <hr/>
      {/* real life boost static with buttons to links affiliates divided in 3 parts (components)*/}
    </div>
  );
}
