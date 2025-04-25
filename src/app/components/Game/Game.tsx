"use client"

import { useState, useEffect } from 'react';
import GameCard from "./GameCard"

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
  const [showAnswers, setShowAnswers] = useState(false);
  const [id, setId] = useState(1); // Initialize id state with 1

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(`/api?id=${id}`); // Use id state in fetch URL
        const data = await response.json();
        setGameData(data);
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
    return <div role="status">
      <p className="animate-pulse">Generating startup ideas...</p>
    </div>;
  }

  if (!gameData) {
    return <div>No data found</div>;
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 space-y-4 md:space-y-0 text-[1rem] md:text-1xl lg:text-2xl">

        <GameCard
          description={gameData?.successIdea?.description}
          answerText={gameData?.successIdea?.answer_text}
          showAnswer={showAnswers}
          onClick={() => setShowAnswers(true)}
        />

        <span className="text-5xl font-bold font-pacifico p-1 md:p-5 m-2 animate-bounce">or</span>

        <GameCard
          description={gameData?.wrongIdea?.description}
          answerText={gameData?.wrongIdea?.answer_text}
          showAnswer={showAnswers}
          onClick={() => setShowAnswers(true)}
        />


      </div>
      {showAnswers &&

        <button
          className="relative inline-flex items-center font-oxanium text-2xl md:text-3xl hover:scale-105 duration-75 justify-center px-4 py-2 my-4 me-2  overflow-hidden font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white cursor-pointer"
          onClick={() => {
            setId(id + 1);
          }}
        >
          Next
        </button>
      }
    </div>
  );
}

export default Game;