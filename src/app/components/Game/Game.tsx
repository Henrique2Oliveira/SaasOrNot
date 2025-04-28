"use client"

import { motion } from "framer-motion";
import { useState, useEffect } from 'react';
import GameCard from "./GameCard"

// const list_names = [
//   "Which one of these ideas became a success?",
//   "Can you guess which idea took off?",
//   "One of these ideas succeeded — which one?",
//   "Which one turned into a real business?",
//   "Which startup made it big?",
//   "Spot the winning idea!",
//   "Guess the success story!",
//   "Which one became a real product?",
//   "Which idea actually worked?",
//   "Only one of these made it — can you find it?",
// ];

interface GameData {
  successIdea: {
    description: string;
    answer_text: string;
  };
  wrongIdea: {
    description: string;
    answer_text: string;
  };
}

function Game() {

  const [gameData, setGameData] = useState<GameData | null>(null);
  const [loading, setLoading] = useState(true);
  const [orderChanged, setOrderChanged] = useState(Math.random() < 0.5);
  const [showAnswers, setShowAnswers] = useState(false);
  const [id, setId] = useState(1); // Initialize id state with 1

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(`/api/game?id=${id}`); // Use id state in fetch URL
        const data = await response.json();
        if (response.status == 404) {
          setId(1);
          setOrderChanged(Math.random() < 0.5)
        }
        else {
          setGameData(data);
        }
        setShowAnswers(false)
      } catch (error) {
        console.error(error);
        setGameData(null);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
    localStorage.setItem('id', id.toString()); // Store id in local storage

  }, [id]); // Add id to dependency array

  useEffect(() => {
    const storedId = localStorage.getItem('id'); // Get stored id from local storage
    if (storedId) {
      setId(parseInt(storedId, 10)); // Update id state with stored value
    }
  }, []);

  if (loading) {
    const textOptions = [
      'Loading a new game',
      'Preparing a fresh idea',
      'Assembling your next big guess',
      'Testing your entrepreneurial radar',
      'Decrypting startup secrets'
    ];
    const randomIndex = Math.floor(Math.random() * textOptions.length);
    const text = textOptions[randomIndex];
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center text-[1rem] md:text-1xl lg:text-2xl animate-pulse">
        <div className="text-center ">
          <div className="mx-auto w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin "></div>
          <span>{text}</span>
        </div>
      </div>
    );
  }
  if (!gameData) {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-[1rem] md:text-1xl lg:text-2xl">
        <div className="text-center">
          <span className="text-2xl font-bold">No data found</span>
          <p className="text-lg">
            Sorry, something went wrong. We&apos;ll try again. <br />
            In the meantime, you can try refreshing the page or coming back later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-screen justify-center p-4 pb-10 ">
      <h1 className="text-3xl md:text-5xl font-pacifico text-center my-10">
        Which one became a real product?
      </h1>
      <div className="flex flex-col md:flex-row items-center justify-center  space-y-4 md:space-y-0 text-[1rem] md:text-1xl lg:text-2xl">

        <motion.div
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -200, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className=" md:w-[80%] max-w-[550px] max-h-[550px] h-auto md:h-[320px] md:min-w-[300px] "
        >
          <GameCard
            description={loading ? "Generating startup ideas..." : orderChanged ? gameData?.wrongIdea?.description : gameData?.successIdea?.description}
            answerText={orderChanged ? gameData?.wrongIdea?.answer_text : gameData?.successIdea?.answer_text}
            // percent={gameData?.percent}
            showAnswer={showAnswers}
            onClick={() => setShowAnswers(true)}
          />
        </motion.div>
        <span className="text-5xl font-bold font-pacifico p-1 md:p-5 m-2 animate-bounce">or</span>
        <motion.div
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -200, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className=" md:w-[80%] max-w-[550px] max-h-[550px] h-auto md:h-[320px]  md:min-w-[300px]"
        >
          <GameCard
            description={loading ? "Generating startup ideas..." : orderChanged ? gameData?.successIdea?.description : gameData?.wrongIdea?.description}
            answerText={orderChanged ? gameData?.successIdea?.answer_text : gameData?.wrongIdea?.answer_text}
            // percent={gameData?.percent}
            showAnswer={showAnswers}
            onClick={() => setShowAnswers(true)}
          />
        </motion.div>

      </div>
      {
        showAnswers &&

        <button
          className="relative inline-flex items-center font-oxanium text-2xl md:text-4xl hover:scale-105 duration-75 justify-center px-8 py-6 my-8 me-2  overflow-hidden font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white cursor-pointer"
          onClick={() => {
            setId(id + 1);
          }}
        >
          Next
        </button>
      }
    </div >
  );
}

export default Game;