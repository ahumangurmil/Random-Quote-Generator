import React from 'react';
import './App.css'; // Use the same CSS file for styling

function About() {
  return (
    <div className="container">
      <div className="quote-box">
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', color: '#2c3e50', marginBottom: '1rem' }}>About Minimal Words</h2>
        <p className="quote" style={{ fontSize: '1.2rem', fontStyle: 'normal' }}>
          Minimal Words is a simple web application designed to inspire you with motivational quotes from great minds throughout history.
        </p>
        <p className="quote" style={{ fontSize: '1.2rem', fontStyle: 'normal' }}>
          Our goal is to provide a user-friendly and aesthetic experience, allowing you to easily browse quotes, share them with friends, and save them as images.
        </p>
        <p className="author">
          Happy quoting!
        </p>
      </div>
    </div>
  );
}

export default About;