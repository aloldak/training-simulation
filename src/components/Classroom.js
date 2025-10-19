import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

export default function Classroom() {
  const navigate = useNavigate();
  return (
    <div className="classroom-wrapper">
      <div className="classroom-container">
        {/* Background */}
        <img
          src="/images/classroom.png"
          alt="Classroom"
          className="background"
        />

        {/* Panel */}
        <div className="asset panel">
          <img src="/images/panel.png" alt="Panel" className="base" />
          <img src="/images/panel_glow.png" alt="Panel Glow" className="glow" />
        </div>

        {/* Lamp */}
        <div className="asset lamp">
          <img src="/images/lamp.png" alt="Lamp" className="base" />
          <img src="/images/lamp_glow.png" alt="Lamp Glow" className="glow" />
        </div>

        {/* Desk */}
        <div className="asset desk">
          <img src="/images/desk.png" alt="Desk" className="base" />
          <img src="/images/desk_glow.png" alt="Desk Glow" className="glow" />
        </div>

        {/* Laptop - clickable */}
        <div className="asset laptop" onClick={() => navigate("/laptop")} style={{ cursor: "pointer" }}>
          <img src="/images/laptop.png" alt="Laptop" className="base" />
          <img src="/images/laptop_glow.png" alt="Laptop Glow" className="glow" />
        </div>

        {/* Cart */}
        <div className="asset cart">
          <img src="/images/cart.png" alt="Cart" className="base" />
          <img src="/images/cart_glow.png" alt="Cart Glow" className="glow" />
        </div>
      </div>
    </div>
  );
}
