"use client";

interface GameCardProps {
  description: string;
  answerText: string;
  showAnswer: boolean;
  onClick?: () => void;
}

function GameCard({ description, answerText, showAnswer, onClick }: GameCardProps) {
  return (
    <div
      className="bg-[#29244E] shadow-lg rounded-lg p-5 md:p-[5%] w-full md:w-[30%] h-[30%] max-h-full shrink-1 m-2 text-center font-oxanium hover:scale-105 transition duration-200 ease-in-out cursor-pointer"
      onClick={onClick}
    >
      <div className="text-lg md:text-2xl xl:text-3xl">
        {!showAnswer && <p>{description}</p>}
        {showAnswer && <p>{answerText}</p>}
      </div>
    </div>
  );
}
export default GameCard;