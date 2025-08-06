'use client'
import { useState, useEffect } from "react";
import Link from "next/link";
import '../index.css'

const questions = [
  {
    question: "I was so tired I could hardly keep my eyes ___.",
    options: ["shut", "open", "wide", "blinking"],
    correct: "shut"
  },
  {
    question: "He is very good ___ playing the piano.",
    options: ["in", "on", "at", "to"],
    correct: "at"
  },
  {
    question: "She always speaks in a very ___ voice.",
    options: ["loudly", "loud", "quiet", "noise"],
    correct: "loud"
  },
  {
    question: "Can you ___ me a favor?",
    options: ["do", "make", "give", "take"],
    correct: "do"
  },
  {
    question: "The opposite of “increase” is:",
    options: ["develop", "decrease", "expand", "improve"],
    correct: "decrease"
  },
  {
    question: "I can’t find my keys. I must have ___ them.",
    options: ["forgotten", "left", "lost", "dropped"],
    correct: "lost"
  },
  {
    question: "He drove so fast that he nearly ___ into a tree.",
    options: ["hit", "crashed", "bumped", "fell"],
    correct: "hit"
  },
  {
    question: "I’m looking forward to ___ you soon.",
    options: ["seeing", "see", "saw", "have seen"],
    correct: "seeing"
  },
  {
    question: "She speaks English ___ than her brother.",
    options: ["best", "good", "better", "well"],
    correct: "better"
  },
  {
    question: "They ___ already finished their homework.",
    options: ["have", "has", "did", "do"],
    correct: "have"
  },
  {
    question: "The cake tastes really ___.",
    options: ["well", "good", "nicely", "bad"],
    correct: "good"
  },
  {
    question: "Which word doesn’t fit: cat – dog – bird – table",
    options: ["cat", "dog", "bird", "table"],
    correct: "table"
  },
  {
    question: "We stayed at a small hotel ___ the beach.",
    options: ["next", "near", "under", "on"],
    correct: "near"
  },
  {
    question: "I’m not very ___ in sports.",
    options: ["interested", "interesting", "bored", "exciting"],
    correct: "interested"
  },
];

export default function VocabularyQuiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);
  const [showCorrect, setShowCorrect] = useState(false);
  const [finished, setFinished] = useState(false);
  const [verification, setVerification] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Завантажуємо стан із localStorage
    const savedVerification = localStorage.getItem("vocab_verification");
    const savedScore = localStorage.getItem("vocab_score");
    const savedCurrent = localStorage.getItem("vocab_current");
    if (savedVerification === "true") {
      setVerification(true);
      setFinished(true);
      setScore(savedScore ? parseInt(savedScore) : 0);
      setCurrent(savedCurrent ? parseInt(savedCurrent) : 0);
    }
  }, []);

  useEffect(() => {
    // Записуємо стан у localStorage
    localStorage.setItem("vocab_verification", verification ? "true" : "false");
    localStorage.setItem("vocab_score", score.toString());
    localStorage.setItem("vocab_current", current.toString());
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
              backgroundColor: "green",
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
        <h2 style={{ color: "green" }}>Question {current + 1} of {questions.length}</h2>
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
            backgroundColor: "green",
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
