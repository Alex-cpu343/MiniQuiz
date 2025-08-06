'use client'
import { useState, useEffect } from "react";
import Link from "next/link";
import '../index.css'; // твій CSS, де є .floating-shapes

const questions = [
  {
    question: "What comes next? 2, 4, 8, 16, ?",
    options: ["18", "20", "32", "24"],
    correct: "32",
  },
  {
    question: "If all Bloops are Razzies, and all Razzies are Lazzies, are all Bloops definitely Lazzies?",
    options: ["Yes", "No", "Maybe", "I don’t know"],
    correct: "Yes",
  },
  {
    question: "Which word is the odd one out?",
    options: ["Apple", "Banana", "Carrot", "Mango"],
    correct: "Carrot",
  },
  {
    question: "Mary’s father has five daughters: Nana, Nene, Nini, Nono. What is the fifth daughter’s name?",
    options: ["Nunu", "Mary", "Nene", "Nena"],
    correct: "Mary",
  },
  {
    question: "What is half of a quarter of 100?",
    options: ["5", "10", "12.5", "25"],
    correct: "12.5",
  },
  {
    question: "Which weighs more: a pound of feathers or a pound of bricks?",
    options: ["Feathers", "Bricks", "Same", "Depends on air"],
    correct: "Same",
  },
  {
    question: "Which number is missing? 1, 1, 2, 3, 5, 8, ?",
    options: ["11", "12", "13", "10"],
    correct: "13",
  },
  {
    question: "If it takes 3 people 3 hours to build 3 tables, how long does it take 6 people to build 6 tables?",
    options: ["3 hours", "6 hours", "1.5 hours", "9 hours"],
    correct: "3 hours",
  },
  {
    question: "What can travel around the world while staying in the same corner?",
    options: ["A stamp", "A plane", "A globe", "A shadow"],
    correct: "A stamp",
  },
  {
    question: "If a doctor gives you 3 pills and tells you to take one every 30 minutes, how long will they last?",
    options: ["1 hour", "1.5 hours", "2 hours", "30 minutes"],
    correct: "1 hour",
  },
  {
    question: "Which day comes after Monday but before Wednesday?",
    options: ["Sunday", "Tuesday", "Thursday", "Friday"],
    correct: "Tuesday",
  },
  {
    question: "A bat and a ball cost $1.10. The bat costs $1 more than the ball. How much does the ball cost?",
    options: ["5¢", "10¢", "15¢", "20¢"],
    correct: "5¢",
  },
];

export default function LogicTestPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showCorrect, setShowCorrect] = useState(false);
  const [finished, setFinished] = useState(false);
  const [verification, setVerification] = useState(false);
  const [error, setError] = useState("");

  // Завантаження стану з localStorage
  useEffect(() => {
    const savedVerification = localStorage.getItem("logicTestVerification");
    const savedScore = localStorage.getItem("logicTestScore");
    const savedCurrent = localStorage.getItem("logicTestCurrent");

    if (savedVerification === "true") {
      setVerification(true);
      setFinished(true);
      setScore(savedScore ? parseInt(savedScore, 10) : 0);
      setCurrent(savedCurrent ? parseInt(savedCurrent, 10) : 0);
    }
  }, []);

  // Збереження стану в localStorage
  useEffect(() => {
    localStorage.setItem("logicTestVerification", verification ? "true" : "false");
    localStorage.setItem("logicTestScore", score.toString());
    localStorage.setItem("logicTestCurrent", current.toString());
  }, [verification, score, current]);

  const handleNext = () => {
    if (!selected) {
      setError("Please select an answer");
      setTimeout(() => setError(""), 3000);
      return;
    }

    if (selected === questions[current].correct) {
      setScore((prev) => prev + 1);
    }

    setShowCorrect(true);
    setTimeout(() => {
      setSelected("");
      setShowCorrect(false);

      if (current + 1 < questions.length) {
        setCurrent((prev) => prev + 1);
      } else {
        setFinished(true);
        setVerification(true);
      }
    }, 1000);
  };

  const percentage = Math.round((score / questions.length) * 100);

  if (finished) {
    return (
      <main className="bg-blue-100 min-h-screen p-8 relative text-blue-900">
        <div className="floating-shapes">
          <div className="shape shape1" />
          <div className="shape shape2" />
          <div className="shape shape3" />
          <div className="shape shape4" />
        </div>
        <section className="max-w-xl mx-auto text-center mt-20">
          <h1 className="text-4xl font-bold mb-6">Test Completed!</h1>
          <p className="text-xl mb-4">
            You scored <strong>{score}</strong> out of {questions.length} correct.
          </p>
          <div className="w-full bg-blue-300 rounded-full h-8 max-w-md mx-auto overflow-hidden">
            <div
              style={{ width: `${percentage}%` }}
              className="h-full bg-blue-600 text-white font-bold flex items-center justify-center transition-all duration-500"
            >
              {percentage}%
            </div>
          </div>
          <div className="mt-8">
            <Link
              href="/quiz"
              className="text-blue-800 underline font-semibold hover:text-blue-900"
            >
              Go to Quiz
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const currentQuestion = questions[current];

  return (
    <main className="bg-blue-100 min-h-screen p-8 relative text-blue-900">
      <div className="floating-shapes">
        <div className="shape shape1" />
        <div className="shape shape2" />
        <div className="shape shape3" />
        <div className="shape shape4" />
      </div>
      <section className="max-w-xl mx-auto mt-20">
        <h2 className="text-2xl font-semibold mb-4 text-blue-700">
          Question {current + 1} of {questions.length}
        </h2>
        <h3 className="text-xl font-semibold mb-6">{currentQuestion.question}</h3>
        <div>
          {currentQuestion.options.map((option, idx) => {
            const isCorrect = option === currentQuestion.correct;
            const isSelected = selected === option;
            const show = showCorrect && isCorrect;
            return (
              <label
                key={idx}
                className={`block mb-3 cursor-pointer rounded px-2 py-1 transition-colors
                  ${
                    show
                      ? "bg-green-300 text-green-900 font-bold"
                      : isSelected
                      ? "bg-blue-300 text-blue-900 font-semibold"
                      : "bg-blue-100 text-blue-900"
                  }
                  hover:bg-blue-200
                `}
              >
                <input
                  type="radio"
                  name={`question-${current}`}
                  value={option}
                  checked={isSelected}
                  onChange={(e) => setSelected(e.target.value)}
                  className="mr-3 cursor-pointer"
                />
                {option}
              </label>
            );
          })}
        </div>

        {error && <p className="text-red-600 mt-3">{error}</p>}

        <button
          onClick={handleNext}
          className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          {current + 1 === questions.length ? "Finish Test" : "Next"}
        </button>
      </section>
    </main>
  );
}
