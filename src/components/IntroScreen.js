
import React from "react";
import "../App.css";
import { useNavigate, Link } from "react-router-dom";

export default function IntroScreen() {
  const navigate = useNavigate();
  return (
    <div className="slide">
      <div className="slide-box">
        <img src="/images/start_screen.png" alt="Intro" className="intro-image" />
      </div>
      <div className="start-button-container">
        <img
          src="/images/start_screen.png"
          alt="Next"
          className="start-button-img"
          onClick={() => navigate("/classroom")}
        />
        <img
          src="/images/start_button.png"
          alt="Start Button Glow"
          className="start-button-glow"
        />
      </div>
    </div>
  );
}
