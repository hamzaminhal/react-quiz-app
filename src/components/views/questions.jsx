// const questions = [
//   {
//     question: "What does HTML stand for?",
//     options: [
//       "Hyper Text Markup Language",
//       "Home Tool Markup Language",
//       "Hyperlinks and Text Markup Language",
//       "Hyper Text Makeup Language",
//     ],
//     answer: 0,
//   },
//   {
//     question: "What is the correct syntax for a JavaScript arrow function?",
//     options: [
//       "function => myFunc()",
//       "() => {}",
//       "=> function()",
//       "{} => ()",
//     ],
//     answer: 1,
//   },
//   {
//     question: "Which company developed React?",
//     options: ["Google", "Facebook", "Microsoft", "Amazon"],
//     answer: 1,
//   },
// ];
import { useState } from "react";

const [questions, setQuestions] = useState([]);
async function questionsData() {
  const response = await fetch("https://the-trivia-api.com/v2/questions");
  const data = await response.json();
  setQuestions(data);
  console.log(data);
}

export default questions;
