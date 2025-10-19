import React, { useState } from "react";


export default function PhoneTest() {
  const [phoneScreen, setPhoneScreen] = useState("home");
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");

  const checkAnswer = () => {
    if (answer.trim() === "4") {
      setFeedback("✅ Correct!");
    } else {
      setFeedback("❌ Try again.");
    }
  };

  return (
    <div className="phone-test-wrapper">
      <div className="phone-outline">
        <div className="phone-screen">
          {phoneScreen === "home" && (
            <div className="app-grid">
              <div className="app-icon" onClick={() => setPhoneScreen("quiz")}>
                📚 Quiz App
              </div>
            </div>
          )}

          {phoneScreen === "quiz" && (
            <div className="quiz-container">
              <p>What is 2 + 2?</p>
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
              <button onClick={checkAnswer}>Check</button>
              {feedback && <p className="feedback">{feedback}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
