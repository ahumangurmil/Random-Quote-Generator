import React, { useState, useEffect, useRef } from "react";
import html2canvas from "html2canvas";
import "./App.css";

const shuffleArray = (array) => {
  let newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function RandomQuote() {
  const [shuffledQuotes, setShuffledQuotes] = useState([]);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const quoteRef = useRef();

  // Load and filter quotes on initial render
  useEffect(() => {
    fetch("/quotes.json")
      .then((res) => res.json())
      .then((data) => {
        // Filter out duplicate quotes based on their text
        const seenQuotes = new Set();
        const uniqueQuotes = data.filter(quote => {
          if (quote.text && !seenQuotes.has(quote.text)) {
            seenQuotes.add(quote.text);
            return true;
          }
          return false;
        });
        
        setShuffledQuotes(shuffleArray(uniqueQuotes));
      })
      .catch((err) => console.error("Error loading quotes:", err));
  }, []);

  const currentQuote = shuffledQuotes[quoteIndex];

  const getNextQuote = () => {
    if (shuffledQuotes.length === 0) return;

    if (quoteIndex >= shuffledQuotes.length - 1) {
      setShuffledQuotes(shuffleArray(shuffledQuotes));
      setQuoteIndex(0);
    } else {
      setQuoteIndex(quoteIndex + 1);
    }
  };

  const shareText = (platform) => {
    if (!currentQuote) return;
    const textToShare = `"${currentQuote.text}" — ${currentQuote.author || "Unknown"}`;
    if (platform === "whatsapp") {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(textToShare)}`, "_blank");
    }
    if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(textToShare)}`, "_blank");
    }
  };

  const generateImage = () => {
    if (!quoteRef.current) return;
    html2canvas(quoteRef.current, { backgroundColor: "#000" }).then((canvas) => {
      const imageUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = imageUrl;
      link.download = "quote.png";
      link.click();
    });
  };

  return (
    <div className="container">
      <div className="quote-box" ref={quoteRef}>
        {currentQuote && (
          <>
            <p className="quote">"{currentQuote.text}"</p>
            <p className="author">— {currentQuote.author || "Unknown"}</p>
          </>
        )}
      </div>
      <div className="buttons">
        <button onClick={getNextQuote}>New Quote</button>
        <button onClick={() => shareText("whatsapp")}>Share to WhatsApp</button>
        <button onClick={() => shareText("twitter")}>Share to Twitter</button>
        <button onClick={generateImage}>Download as Image</button>
      </div>
    </div>
  );
}