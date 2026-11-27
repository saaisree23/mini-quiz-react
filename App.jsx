import { useState } from "react";

const QUESTIONS = [
  {
    question: "Which hook adds state to a function component?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: 1,
  },
  {
    question: "What does JSX stand for?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Xtra"],
    answer: 0,
  },
  {
    question: "Which prop helps React track items in a list?",
    options: ["id", "name", "key", "index"],
    answer: 2,
  },
  {
    question: "How do you pass data from parent to child?",
    options: ["State", "Props", "Context only", "Refs"],
    answer: 1,
  },
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUESTIONS[current];

  function choose(index) {
    if (selected !== null) return;
    setSelected(index);
    if (index === q.answer) setScore(score + 1);
  }

  function next() {
    if (current + 1 === QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  }

  function restart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    return (
      <div className="app">
        <h1>Mini Quiz</h1>
        <div className="card">
          <p>Your score</p>
          <div className="score">
            {score} / {QUESTIONS.length}
          </div>
          <button className="next" onClick={restart}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <h1>Mini Quiz</h1>
      <p className="progress">
        Question {current + 1} of {QUESTIONS.length}
      </p>

      <div className="card">
        <h2>{q.question}</h2>
        <div className="options">
          {q.options.map((opt, i) => {
            let cls = "option";
            if (selected !== null) {
              if (i === q.answer) cls += " correct";
              else if (i === selected) cls += " wrong";
            }
            return (
              <button key={opt} className={cls} onClick={() => choose(i)} disabled={selected !== null}>
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <button className="next" onClick={next}>
            {current + 1 === QUESTIONS.length ? "See result" : "Next"}
          </button>
        )}
      </div>
    </div>
  );
}
