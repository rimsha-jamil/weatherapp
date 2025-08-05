import './App.css'
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/home';
import Result from './pages/result';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 p-4 text-center">
        <h1 className="text-2xl font-bold mb-6">🌦️ Weather & Country Info App</h1>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;



