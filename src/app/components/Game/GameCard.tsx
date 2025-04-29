
import CountUp from 'react-countup';

interface GameCardProps {
  description: string;
  answerText: string;
  showAnswer: boolean;
  percent: number;
  onClick?: () => void;
}

function GameCard({ description, answerText, showAnswer, onClick, percent }: GameCardProps) {
  return (

      <div
        className="bg-[#29244E] z-50 shadow-lg rounded-lg p-5 md:p-10 w-full h-full text-center font-oxanium hover:scale-105 transition duration-200 ease-in-out cursor-pointer flex items-center justify-center "
        onClick={onClick}
      >
        <div className="text-lg md:text-xl xl:text-2xl ">
          {!showAnswer && <p>{description}</p>}
          {showAnswer && <p>{answerText}</p>}
          {showAnswer && <CountUp end={percent} suffix="%" duration={2} className="text-2xl m-5"/>}
        </div>
      </div>
  );
}
export default GameCard;
