"use client"

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from 'react';
import GameCard from "./GameCard"
import Image from "next/image";
import Link from "next/link";
import { sendGAEvent } from '@next/third-parties/google'

enum PlayerLevel {
  INTERN = "Intern 🧑‍💼",
  PRODUCT_MANAGER = "Product Manager 📊",
  VP = "VP of Product 🧠",
  CTO = "CTO 💻",
  CEO = "CEO 👑"
}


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
  const [id, setId] = useState(1);
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState<PlayerLevel>(PlayerLevel.INTERN);
  const [fetchCount, setFetchCount] = useState(0);
  const [showBanner, setShowBanner] = useState(false);
  const maxValueDB = 50; // Maximum points

  // Initialize points and level from localStorage after mount
  useEffect(() => {
    const savedPoints = localStorage.getItem('points');
    const savedLevel = localStorage.getItem('level');
    if (savedPoints) {
      setPoints(parseInt(savedPoints, 10));
    }
    if (savedLevel) {
      setLevel(savedLevel as PlayerLevel);
    }
  }, []);

  const getNextLevel = (currentPoints: number): PlayerLevel => {
    if (currentPoints >= 40) return PlayerLevel.CEO;
    if (currentPoints >= 30) return PlayerLevel.CTO;
    if (currentPoints >= 20) return PlayerLevel.VP;
    if (currentPoints >= 10) return PlayerLevel.PRODUCT_MANAGER;
    return PlayerLevel.INTERN;
  };

  const handleCorrectAnswer = () => {
    const newPoints = points + 1;
    setPoints(newPoints);
    if (typeof window !== 'undefined') {
      localStorage.setItem('points', newPoints.toString());
    }

    const newLevel = getNextLevel(newPoints);
    if (newLevel !== level) {
      setLevel(newLevel);
      if (typeof window !== 'undefined') {
        localStorage.setItem('level', newLevel);
      }
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check this out!',
          text: 'I found something interesting.',
          url: window.location.href,
        });
        console.log('Shared successfully');
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      alert('Sharing not supported in this browser.');
    }
  };

  useEffect(() => {
    let timeoutId: number;
    async function fetchData() {
      try {
        setLoading(true);
        setGameData(null);
        const response = await fetch(`/api/game?id=${id}`);
        const data = await response.json();
        setOrderChanged(Math.random() < 0.5);

        if (response.status === 404) {
          setId(1);
        } else {
          setGameData(data);
          const newFetchCount = fetchCount + 1; // Increment fetch count
          setFetchCount(newFetchCount);

          if (newFetchCount % 5 === 0) {
            setShowBanner(true); //show ad banner every 5 fetches
          }
        }
        setShowAnswers(false);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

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
        <div className="text-center">
          <div className="mx-auto my-5 w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin "></div>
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

  if (points >= maxValueDB) { // change if new data is added to db increase number of points above 50
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center md:px-16">
        <h1 className="text-2xl md:text-6xl font-bold mb-8 inline">🎉 Congratulations! 🎉</h1>
        <p className="text-[1rem] md:text-2xl mb-4">You&apos;ve reached the highest level: {PlayerLevel.CEO}</p>
        <p className="text-lg mb-8">You&apos;re a true startup visionary!</p>
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-8">
          <button
            className="px-6 py-3 bg-[#2fba17] text-white rounded-lg font-bold cursor-pointer hover:bg-[#3eda40] transition-all duration-200"
            onClick={() => {
              setPoints(0);
              setLevel(PlayerLevel.INTERN);
              localStorage.setItem('points', '0');
              localStorage.setItem('level', PlayerLevel.INTERN);
              setId(1);
            }}
          >
            Start Over
          </button>
          <p className="text-lg md:text-2xl">Share your achievement with friends!</p>
          <button onClick={handleShare} className="p-2 font-oxanium rounded cursor-pointer bg-blue-600 text-white hover:bg-blue-700">
            Share
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center h-fit min-h-screen justify-center pb-20">
      <div className="w-full max-w-4xl mx-auto px-4 py-2 bg-[#29244E] rounded-lg mb-4 flex justify-between items-center font-oxanium">
        <div className="text-sm md:text-base">
          <span className="font-bold">Level:</span> {level}
        </div>
        <div className="text-sm md:text-base text-[rgba(255,255,255,0.75)]">
          <span className="font-bold">Points:</span> <span className="text-[rgba(255,255,255,0.46)]">{points}/{maxValueDB}</span>
        </div>
        <button onClick={handleShare} className="p-1 px-2 rounded cursor-pointer bg-blue-600 text-white hover:bg-blue-700">
          Share
        </button>
      </div>


      <h1 className="text-2xl md:text-5xl font-pacifico text-center my-12">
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
            className="md:w-[80%] max-w-[550px] max-h-[550px] h-auto md:min-w-[300px]"

          >
            <GameCard
              description={orderChanged ? gameData?.wrongIdea?.description : gameData?.successIdea?.description || "Loading..."}
              answerText={orderChanged ? gameData?.wrongIdea?.answer_text : gameData?.successIdea?.answer_text}
              showAnswer={showAnswers}
              percent={orderChanged ? gameData?.percent : 100 - gameData?.percent}
              onClick={() => {
                sendGAEvent({ event: 'buttonClicked', value: gameData })
                if (!showAnswers && !orderChanged) {  // Only award points for correct answer (success story)
                  handleCorrectAnswer();
                }
                setShowAnswers(true);
              }}
            />
          </motion.div>
        </AnimatePresence>

        <span className="text-4xl md:text-5xl font-bold font-pacifico p-1 md:p-5 m-2 animate-bounce">or</span>

        <AnimatePresence mode="wait">
          <motion.div
            key={`card-2-${id}`}
            initial={{ x: 400, rotateZ: -15, opacity: 0 }}
            animate={{ x: 0, rotateZ: 0, opacity: 1 }}
            exit={{ x: 400, rotateZ: 15, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:w-[80%] max-w-[550px] max-h-[550px] h-auto md:min-w-[300px]"

          >
            <GameCard
              description={orderChanged ? gameData?.successIdea?.description : gameData?.wrongIdea?.description || "Loading..."}
              answerText={orderChanged ? gameData?.successIdea?.answer_text : gameData?.wrongIdea?.answer_text}
              showAnswer={showAnswers}
              percent={orderChanged ? 100 - gameData?.percent : gameData?.percent}
              onClick={() => {
                sendGAEvent({ event: 'buttonClicked', value: gameData })
                if (!showAnswers && orderChanged) {  // Only award points for correct answer (success story)
                  handleCorrectAnswer();
                }
                setShowAnswers(true);
              }}
            />
          </motion.div>
        </AnimatePresence>

      </div>
      {
        showAnswers &&

        <button
          className="relative inline-flex items-center font-oxanium text-2xl md:text-4xl hover:scale-105 duration-75 justify-center px-8 py-6 my-8 me-2  overflow-hidden font-medium rounded-lg group bg-gradient-to-br from-[#dfbf70] to-[#9e902b] text-white dark:text-white  cursor-pointer"
          onClick={() => {
            setId(id + 1);
            setShowAnswers(false)
          }}
        >
          Next
        </button>
      }
      {showBanner && (
        <AnimatePresence>
          <motion.div
            className="fixed inset-0 bg-[#0000005b] bg-opacity-20 flex items-center justify-center z-50 transition-all font-oxanium duration-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white text-black rounded-xl shadow-lg max-w-md w-full p-6 text-center relative m-2"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h2 className="text-xl font-bold mb-2">Enjoying the game?</h2>
              <Image
                width={120}
                height={120}
                src="/codefast.png"
                alt="Promo Banner"
                className="object-cover mx-auto rounded-md mb-4"
              />
              <p className="mb-4">🔥 Build Faster. Launch Smarter.</p>
              <p className="mb-4 text-lg text-gray-800">
                Codefast helps devs ship projects 10x faster. Templates, tools, and startup kits — all in one place.
              </p>
              <p className="mb-6 text-sm text-gray-600 italic">Used by 5,000+ indie hackers and founders. Why not you?</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  href="https://codefa.st/?via=startuporflop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all duration-200 shadow-md"
                >
                  🚀 Start Building Now
                </Link>
                <button
                  className="px-6 py-3 bg-gray-200 text-black rounded-lg hover:bg-gray-300 transition-all duration-200"
                  onClick={() => setShowBanner(false)}
                >
                  Maybe Later
                </button>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      )}
    </div >
  );
}

export default Game;


