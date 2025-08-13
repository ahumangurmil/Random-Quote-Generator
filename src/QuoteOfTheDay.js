import React from 'react';
import './App.css'; // Use the same CSS for consistent styling

function QuoteOfTheDay() {
  const quoteOfTheDay = {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  };

  return (
    <div className="container">
      <div className="quote-box">
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', color: '#2c3e50', marginBottom: '1rem' }}>Quote of the Day</h2>
        <p className="quote">"{quoteOfTheDay.text}"</p>
        <p className="author">— {quoteOfTheDay.author}</p>
      </div>
    </div>
  );
}

export default QuoteOfTheDay;