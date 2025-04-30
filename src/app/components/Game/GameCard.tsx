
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
      className="flex flex-col items-center justify-center bg-[#29244E] z-50 shadow-lg rounded-lg p-5 md:p-10 w-full md:h-[400px] md:min-w-[300px] text-center font-oxanium hover:scale-105 transition duration-200 ease-in-out cursor-pointer "
      onClick={onClick}
    >
      <div className="text-lg md:text-xl xl:text-2xl">
        {!showAnswer && <p>{description}</p>}
        {showAnswer && <p>{answerText}</p>}
      </div>
      {showAnswer && (
        <div className="flex items-center justify-center mt-2">
          <p className="text-sm md:text-base xl:text-lg">
            <CountUp end={percent} suffix="%" duration={1.8} />
          </p>
        </div>
      )}
    </div>
  );
}
export default GameCard;
