'use client'
import { useState, useEffect } from "react";
import Link from "next/link";
import '../index.css'

const questions = [
  {
    question: "What is the capital of Canada?",
    options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
    correct: "Ottawa"
  },
  {
    question: "How many legs does a spider have?",
    options: ["6", "8", "10", "12"],
    correct: "8"
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Michelangelo", "Leonardo da Vinci", "Pablo Picasso", "Vincent Van Gogh"],
    correct: "Leonardo da Vinci"
  },
  {
    question: "What gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correct: "Carbon Dioxide"
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["Elephant", "Blue whale", "Giraffe", "Hippo"],
    correct: "Blue whale"
  },
  {
    question: "In what country are the Pyramids of Giza located?",
    options: ["Mexico", "Egypt", "India", "Sudan"],
    correct: "Egypt"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct: "Mars"
  },
  {
    question: "What is the boiling point of water in Celsius?",
    options: ["90°C", "100°C", "110°C", "80°C"],
    correct: "100°C"
  },
  {
    question: "Which ocean is the largest?",
    options: ["Atlantic", "Pacific", "Indian", "Arctic"],
    correct: "Pacific"
  },
  {
    question: "What is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correct: "2"
  },
  {
    question: "Who is the author of Harry Potter?",
    options: ["Suzanne Collins", "J.K. Rowling", "J.R.R. Tolkien", "Stephen King"],
    correct: "J.K. Rowling"
  },
  {
    question: "What color do you get when you mix red and blue?",
    options: ["Orange", "Purple", "Green", "Brown"],
    correct: "Purple"
  },
  {
    question: "Which instrument has black and white keys?",
    options: ["Guitar", "Violin", "Piano", "Flute"],
    correct: "Piano"
  },
  {
    question: "Which language has the most native speakers?",
    options: ["English", "Hindi", "Spanish", "Chinese"],
    correct: "Chinese"
  },
  {
    question: "What does “www” stand for in a website browser?",
    options: ["Web World Way", "World Wide Web", "Web Wide World", "World Web Way"],
    correct: "World Wide Web"
  },
];

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showCorrect, setShowCorrect] = useState(false);
  const [finished, setFinished] = useState(false);
  const [verification, setVerification] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Завантажуємо verification та score
    const savedVerification = localStorage.getItem("verification");
    const savedScore = localStorage.getItem("score");
    const savedCurrent = localStorage.getItem("current");
    if (savedVerification === "true") {
      setVerification(true);
      setFinished(true);
      setScore(savedScore ? parseInt(savedScore) : 0);
      setCurrent(savedCurrent ? parseInt(savedCurrent) : 0);
    }
  }, []);

  // Синхронізуємо localStorage зі станом
  useEffect(() => {
    localStorage.setItem("verification", verification ? "true" : "false");
    localStorage.setItem("score", score.toString());
    localStorage.setItem("current", current.toString());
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
              backgroundColor: "gold",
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
        <h2 style={{ color: "goldenrod" }}>Question {current + 1} of {questions.length}</h2>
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
            backgroundColor: "gold",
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
