'use client'
import { useState, useEffect } from "react";
import Link from "next/link";
import '../index.css'

const questions = [
  {
    question: "In Titanic, who played Jack Dawson?",
    options: ["Brad Pitt", "Leonardo DiCaprio", "Matt Damon", "Johnny Depp"],
    correct: "Leonardo DiCaprio"
  },
  {
    question: "What is the name of Harry Potter’s pet owl?",
    options: ["Snowy", "Owliver", "Hedwig", "Luna"],
    correct: "Hedwig"
  },
  {
    question: "Which superhero is known as “The Dark Knight”?",
    options: ["Iron Man", "Superman", "Batman", "Spider-Man"],
    correct: "Batman"
  },
  {
    question: "In Stranger Things, what is Eleven’s favorite food?",
    options: ["Ice cream", "Waffles", "Pizza", "Burgers"],
    correct: "Waffles"
  },
  {
    question: "Who is the singer of the hit song “Bad Guy”?",
    options: ["Billie Eilish", "Taylor Swift", "Dua Lipa", "Ariana Grande"],
    correct: "Billie Eilish"
  },
  {
    question: "Which movie features the quote: “May the Force be with you”?",
    options: ["Harry Potter", "Star Wars", "Marvel’s Avengers", "The Matrix"],
    correct: "Star Wars"
  },
  {
    question: "What color is the Infinity Stone for Time?",
    options: ["Yellow", "Red", "Green", "Blue"],
    correct: "Green"
  },
  {
    question: "Who directed Inception?",
    options: ["James Cameron", "Christopher Nolan", "Steven Spielberg", "Quentin Tarantino"],
    correct: "Christopher Nolan"
  },
  {
    question: "What’s the name of the kingdom in Frozen?",
    options: ["Arendelle", "Narnia", "Westeros", "Gondor"],
    correct: "Arendelle"
  },
  {
    question: "What TV show features Sheldon Cooper?",
    options: ["The Office", "Friends", "The Big Bang Theory", "Breaking Bad"],
    correct: "The Big Bang Theory"
  },
  {
    question: "In Avengers: Endgame, who says “I am Iron Man”?",
    options: ["Steve Rogers", "Thor", "Tony Stark", "Hulk"],
    correct: "Tony Stark"
  },
  {
    question: "Who played the Joker in The Dark Knight (2008)?",
    options: ["Joaquin Phoenix", "Jared Leto", "Heath Ledger", "Christian Bale"],
    correct: "Heath Ledger"
  },
  {
    question: "What is the name of the coffee shop in Friends?",
    options: ["Java Place", "Coffee Central", "Central Perk", "The Coffee Spot"],
    correct: "Central Perk"
  },
];

export default function MovieQuiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showCorrect, setShowCorrect] = useState(false);
  const [finished, setFinished] = useState(false);
  const [verification, setVerification] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Завантажуємо стан із localStorage
    const savedVerification = localStorage.getItem("movie_verification");
    const savedScore = localStorage.getItem("movie_score");
    const savedCurrent = localStorage.getItem("movie_current");
    if (savedVerification === "true") {
      setVerification(true);
      setFinished(true);
      setScore(savedScore ? parseInt(savedScore) : 0);
      setCurrent(savedCurrent ? parseInt(savedCurrent) : 0);
    }
  }, []);

  useEffect(() => {
    // Записуємо стан у localStorage
    localStorage.setItem("movie_verification", verification ? "true" : "false");
    localStorage.setItem("movie_score", score.toString());
    localStorage.setItem("movie_current", current.toString());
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
      <main>
        <div className="floating-shapes">
          <div className="shape shape1" />
          <div className="shape shape2" />
          <div className="shape shape3" />
          <div className="shape shape4" />
        </div>
        <section style={{ textAlign: "center", padding: "2rem", color: "black" }}>
          <h1>Test Completed!</h1>
          <p>You got <strong>{score}</strong> out of {questions.length} correct.</p>
          <div style={{
            marginTop: "1rem",
            height: "30px",
            width: "100%",
            maxWidth: "400px",
            marginLeft: "auto",
            marginRight: "auto",
            background: "#eee",
            borderRadius: "10px",
            overflow: "hidden"
          }}>
            <div style={{
              width: `${percentage}%`,
              backgroundColor: "red",
              height: "100%",
              textAlign: "center",
              color: "#000",
              fontWeight: "bold",
              transition: "width 0.5s ease"
            }}>
              {percentage}%
            </div>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <Link href="/quiz" className="underline text-blue-500">Go to Quiz</Link>
          </div>
        </section>
      </main>
    );
  }

  const currentQuestion = questions[current];

  return (
    <main>
      <div className="floating-shapes">
        <div className="shape shape1" />
        <div className="shape shape2" />
        <div className="shape shape3" />
        <div className="shape shape4" />
      </div>
      <section style={{ padding: "2rem", color: "black" }}>
        <h2 style={{ color: "red" }}>Question {current + 1} of {questions.length}</h2>
        <h3 style={{ margin: "1rem 0" }}>{currentQuestion.question}</h3>
        <div>
          {currentQuestion.options.map((option, index) => {
            const isCorrect = option === currentQuestion.correct;
            const isSelected = selected === option;
            const show = showCorrect && isCorrect;

            return (
              <label key={index} style={{
                display: "block",
                marginBottom: "0.5rem",
                color: show ? "green" : isSelected ? "blue" : "black",
                fontWeight: show || isSelected ? "bold" : "normal",
                cursor: "pointer"
              }}>
                <input
                  type="radio"
                  name={`question-${current}`}
                  value={option}
                  checked={isSelected}
                  onChange={(e) => setSelected(e.target.value)}
                  style={{ marginRight: "0.5rem", cursor: "pointer" }}
                />
                {option}
              </label>
            );
          })}
        </div>

        {error && <p style={{ color: "red", marginTop: "1rem" }}>{error}</p>}

        <button
          onClick={handleNext}
          style={{
            marginTop: "1rem",
            padding: "0.5rem 1rem",
            backgroundColor: "red",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          {current + 1 === questions.length ? "Finish Test" : "Next"}
        </button>
      </section>
    </main>
  );
}
