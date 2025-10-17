import { useEffect, useState } from "react";

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [start, setStart] = useState(false);
  const [msg, setMsg] = useState(undefined);

  // Fetch questions once
  useEffect(() => {
    async function fetchQuestions() {
      const response = await fetch(
        "https://the-trivia-api.com/v2/questions?limit=5"
      );
      const data = await response.json();
      console.log(data);
      const formatted = data.map((q) => ({
        ...q,
        options: [...q.incorrectAnswers, q.correctAnswer].sort(
          () => Math.random() - 0.5
        ),
      }));

      setQuestions(formatted);
      setStart(true);
    }

    fetchQuestions();
  }, []);

  const handleNext = () => {
    if (selected === questions[current].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent((prev) => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
      if (score > 3) {
        setMsg("Nice job!”, “Keep practicing!");
      } else {
        setMsg("Please retake Quiz");
      }
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (!start) {
    return <p className="text-center mt-10">Loading questions...</p>;
  }

  if (finished) {
    return (
      <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg text-center">
        <h2 className="text-2xl font-semibold mb-4">Quiz Completed </h2>
        <p className="text-gray-600 mb-6">
          Your score: <span className="font-bold">{score}</span> /{" "}
          {questions.length}
        </p>
        <p>{msg}</p>
        <button
          onClick={restartQuiz}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  const question = questions[current];

  return (
    <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-xl font-semibold mb-4 text-center">
        {question.question.text}
      </h2>

      <div className="space-y-3">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => setSelected(opt)}
            className={`w-full py-2 px-3 border rounded-xl transition ${
              selected === opt
                ? "bg-blue-500 text-white"
                : "hover:bg-blue-50 border-gray-300"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center mt-6">
        <p className="text-sm text-gray-500">
          Question {current + 1} / {questions.length}
        </p>
        <button
          onClick={handleNext}
          disabled={selected === null}
          className={`px-4 py-2 rounded-lg text-white transition ${
            selected === null
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {current + 1 === questions.length ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
