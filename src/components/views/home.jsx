import "./home.css";
import React, { useEffect } from "react";
import { useState } from "react";

// https://opentdb.com/api_config.php
// https://opentdb.com/api.php?amount=10&category=21&difficulty=easy&type=multiple
function QuizApp() {
  const [questions, setQuestions] = useState([]);
  let [currQuestion, setCurrQuestion] = useState(0);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const response = await fetch("https://the-trivia-api.com/v2/questions");
        const data = await response.json();
        console.log(data);
        setQuestions(data); // Save questions to state
      } catch (error) {
        console.error("Error fetching quiz data:", error);
      }
    }

    fetchQuestions();
    console.log(questions);
  }, []);
  return (
    <>
      <div className="container">
        {questions.length == 0 ? (
          <p>Loading...</p>
        ) : (
          questions.map((quest, idx) => {
            return <h3 key={idx}>{quest.question.text}</h3>;
          })
        )}
        {}
      </div>
    </>
  );
}

export default QuizApp;
