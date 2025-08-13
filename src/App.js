import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import RandomQuote from "./RandomQuote";
import QuoteOfTheDay from "./QuoteOfTheDay";
import About from "./About";
import Footer from "./Footer"; // <-- Import the Footer component

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<RandomQuote />} />
            <Route path="/quote-of-the-day" element={<QuoteOfTheDay />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
        <Footer /> {/* <-- Add the Footer here */}
      </div>
    </Router>
  );
}