import React, { useState } from "react";

const QuizApp = () => {
  const question = "Which planet is known as the Red Planet?";
  // The correct answer is 'Mars'
  const options = ["Venus", "Mars", "Jupiter", "Earth"];

  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  const handleAnswerClick = (answer) => {
    setSelectedAnswer(answer);
    if (answer === "Mars") {
      setIsCorrect(true);
    } else {
      setIsCorrect(false);
    }
  };

  return (
    <div className="quiz-container">
      <h1>Task No 49: Quiz App</h1>
      <div className="question-box">
        <p>{question}</p>
      </div>
      <div className="options-container">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswerClick(option)}
            // Dynamically apply styles based on selection and correctness
            className={`option-button ${
              selectedAnswer === option
                ? isCorrect
                  ? "correct"
                  : "incorrect"
                : ""
            }`}
            disabled={selectedAnswer !== null} // Disable buttons after selection
          >
            {option}
          </button>
        ))}
      </div>
      {selectedAnswer && (
        <div
          className={`feedback ${isCorrect ? "correct-feedback" : "incorrect-feedback"}`}
        >
          {isCorrect
            ? "Correct Answer!"
            : "Wrong Answer. The correct answer is Mars."}
        </div>
      )}
    </div>
  );
};

export default QuizApp;
