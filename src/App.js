
import React from "react";
import { Routes, Route } from "react-router-dom";
import IntroScreen from "./components/IntroScreen.js";
import Classroom from "./components/Classroom.js";
import LaptopScreen from "./components/LaptopScreen.js";
import Inventory from "./components/Inventory.js";
import "./App.css";
import PhoneTest from "./components/PhoneTest";



function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<IntroScreen />} />
        <Route path="/classroom" element={<Classroom />} />
        <Route path="/laptop" element={<LaptopScreen />} />
        <Route path="/inventory" element={<Inventory />} />
      </Routes>
    </div>
  );
}

export default App;
