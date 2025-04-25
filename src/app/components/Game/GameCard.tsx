import { motion } from "framer-motion";
import CountUp from 'react-countup';

interface GameCardProps {
  description: string;
  answerText: string;
  showAnswer: boolean;
  // percent: number;
  onClick?: () => void;
}

function GameCard({ description, answerText, showAnswer, onClick }: GameCardProps) {
  return (
    <motion.div
      initial={{ x: 200, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -200, opacity: 0 }}
      transition={{ duration: 0.25 }}
      className=" md:w-[80%] max-w-[550px] max-h-[550px] h-auto md:h-[320px]"
    >
      <div
        className="bg-[#29244E] shadow-lg rounded-lg p-5 md:p-10 w-full h-full text-center font-oxanium hover:scale-105 transition duration-200 ease-in-out cursor-pointer flex items-center justify-center"
        onClick={onClick}
      >
        <div className="text-lg md:text-xl xl:text-2xl">
          {!showAnswer && <p>{description}</p>}
          {showAnswer && <p>{answerText}</p>}
          {showAnswer && <CountUp end={22} suffix="%" duration={2} className="text-2xl m-5"/>}
        </div>
      </div>
    </motion.div>
  );
}
export default GameCard;
