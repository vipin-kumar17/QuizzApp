import axios from 'axios';
import React, { useState } from 'react';

const App = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null); 
  const [isCorrectAnswer, setIsCorrectAnswer] = useState(null); 

  const handleButtonClicked = async () => {
    try {
      const response = await axios.get(import.meta.env.VITE_API_KEY);
      const formattedQuestions = response.data.results.map((q) => {
        const answers = [
          { text: q.correct_answer, isCorrect: true },
          ...q.incorrect_answers.map((ans) => ({
            text: ans,
            isCorrect: false,
          })),
        ];
        answers.sort(() => Math.random() - 0.5);

        return {
          question: q.question,
          answers,
        };
      });

      setQuestions(formattedQuestions);
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setIsCorrectAnswer(null);
    } catch (err) {
      console.log("Error fetching question", err);
    }
  };

  const handleAnswerClick = (isCorrect, index) => {
    setSelectedAnswer(index);
    setIsCorrectAnswer(isCorrect);
  };

  const handleNextQuestion = () => {
    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
      setSelectedAnswer(null);
      setIsCorrectAnswer(null);
    } else {
      alert("Quiz Finished!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white p-4">
      <h1 className="text-3xl font-bold mb-6">🎯 Quiz App</h1>
      <button
        onClick={handleButtonClicked}
        className="mb-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white"
      >
        Start Quiz
      </button>

      {questions.length > 0 && (
        <div className="bg-gray-800 p-6 rounded-lg w-full max-w-xl shadow-lg">
          <h2
            className="text-xl font-semibold mb-4"
            dangerouslySetInnerHTML={{
              __html: questions[currentQuestion].question,
            }}
          />

          <div className="space-y-3">
            {questions[currentQuestion].answers.map((answer, index) => {
              let buttonStyle =
                "w-full px-4 py-2 mb-2 rounded-lg text-left transition ";
              if (selectedAnswer !== null) {
                if (index === selectedAnswer) {
                  buttonStyle += isCorrectAnswer
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white";
                } else {
                  buttonStyle += "bg-gray-700";
                }
              } else {
                buttonStyle += "bg-gray-700 hover:bg-gray-600";
              }

              return (
                <button
                  key={index}
                  className={buttonStyle}
                  onClick={() =>
                    handleAnswerClick(answer.isCorrect, index)
                  }
                  disabled={selectedAnswer !== null} 
                  dangerouslySetInnerHTML={{ __html: answer.text }}
                />
              );
            })}
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleNextQuestion}
              disabled={selectedAnswer === null}
              className={`px-5 py-2 rounded-lg font-medium ${
                selectedAnswer === null
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              }`}
            >
              Next ➡
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
