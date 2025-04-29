"use client"

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from 'react';
import GameCard from "./GameCard"
import Confetti from 'react-confetti'


interface GameData {
  id: number;
  percent: number;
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
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    let timeoutId: number;
    async function fetchData() {
      try {
        setLoading(true);
        setConfetti(false)
        setGameData(null);
        const response = await fetch(`/api/game?id=${id}`); // Use id state in fetch URL
        const data = await response.json();
        setOrderChanged(Math.random() < 0.5)
        if (response.status == 404) { // reset content
          setId(1);
        }
        else {
          setGameData(data);
        }
        setShowAnswers(false)
      } catch (error) {
        console.error(error);
        setGameData(null);
      } finally {
        localStorage.setItem('id', id.toString());
        setLoading(false);
      }
    }
    function delayedFetchData() {
      timeoutId = window.setTimeout(fetchData, 250);
    }
    delayedFetchData();
    return () => clearTimeout(timeoutId);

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
    <div className="flex flex-col items-center h-screen justify-center pb-10">
      <h1 className="text-3xl md:text-5xl font-pacifico text-center my-10">
        Which startup actually worked?
      </h1>
      <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 text-[1rem] md:text-1xl lg:text-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={`card-1-${id}`}
            initial={{ x: -400, rotateZ: 15, opacity: 0 }}
            animate={{ x: 0, rotateZ: 0, opacity: 1 }}
            exit={{ x: -400, rotateZ: -15, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:w-[80%] max-w-[550px] max-h-[550px] h-auto md:h-[320px] md:min-w-[300px]"
          >
            <GameCard
              description={orderChanged ? gameData?.wrongIdea?.description : gameData?.successIdea?.description || "Loading..."}
              answerText={orderChanged ? gameData?.wrongIdea?.answer_text : gameData?.successIdea?.answer_text}
              showAnswer={showAnswers}
              percent={gameData?.percent}
              onClick={() => {
                setShowAnswers(true);
                if (!orderChanged && !loading && !showAnswers) setConfetti(true);
              }}
            />
          </motion.div>
        </AnimatePresence>

        <span className="text-5xl font-bold font-pacifico p-1 md:p-5 m-2 animate-bounce">or</span>

        <AnimatePresence mode="wait">
          <motion.div
            key={`card-2-${id}`}
            initial={{ x: 400, rotateZ: -15, opacity: 0 }}
            animate={{ x: 0, rotateZ: 0, opacity: 1 }}
            exit={{ x: 400, rotateZ: 15, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:w-[80%] max-w-[550px] max-h-[550px] h-auto md:h-[320px] md:min-w-[300px]"
          >
            <GameCard
              description={orderChanged ? gameData?.successIdea?.description : gameData?.wrongIdea?.description || "Loading..."}
              answerText={orderChanged ? gameData?.successIdea?.answer_text : gameData?.wrongIdea?.answer_text}
              showAnswer={showAnswers}
              percent={gameData?.percent}
              onClick={() => {
                setShowAnswers(true)
                if (orderChanged && !loading && !showAnswers) setConfetti(true)
              }}
            />
          </motion.div></AnimatePresence>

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


      {confetti && <Confetti
        gravity={1}
        height={window.innerHeight + 200}
        numberOfPieces={150}
      />}
    </div >
  );
}

export default Game;

