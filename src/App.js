import React, { useState, useCallback } from 'react';
import './App.css';
import Card from './Card';

// --- Data & Helper Functions ---
const SUITS = ['♥', '♦', '♣', '♠']; 
const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

const getRandomCardData = () => {
  const randomSuit = SUITS[Math.floor(Math.random() * SUITS.length)]; 
  const randomRank = RANKS[Math.floor(Math.random() * RANKS.length)];
  return {
    suit: randomSuit,
    rank: randomRank,
    id: Math.random().toString(36).substring(2, 11)
  };
};

const queenOfHeartsData = {
  suit: '♥', 
  rank: 'Q', 
  id: 'baymax-special-card'
};

const initialCardState = {
  data: null, 
  isFlipped: false
};
// ------------------------------

function App() {
  const [magicCard, setMagicCard] = useState(initialCardState);
  const [isSpecialMode, setIsSpecialMode] = useState(false); 
  
  // onSingleClick dari Card.js akan dipanggil saat hitungan 1 atau 3+
  const handleCardRandom = useCallback(() => {
    if (magicCard.isFlipped) return;
    setIsSpecialMode(false); // Mode Acak
  }, [magicCard.isFlipped]);

  // onDoubleClick dari Card.js akan dipanggil saat hitungan tepat 2
  const handleCardSpecialMode = useCallback(() => {
    if (magicCard.isFlipped) return;
    setIsSpecialMode(true); // Mode Queen
  }, [magicCard.isFlipped]);
  
  const handleActionButton = () => {
    if (magicCard.isFlipped) {
      // RESET
      setMagicCard(initialCardState);
      setIsSpecialMode(false); 
    } else {
      // REVEAL
      let cardDataToShow;
      
      if (isSpecialMode) {
        cardDataToShow = queenOfHeartsData; 
      } else {
        cardDataToShow = getRandomCardData(); 
      }

      setMagicCard({
        data: cardDataToShow,
        isFlipped: true
      });
      setIsSpecialMode(false); 
    }
  };
  
  const buttonText = magicCard.isFlipped ? 'Reset Card' : 'Click to Reveal';
  
  const buttonStyle = {
      padding: '12px 25px',
      fontSize: '1.1rem',
      cursor: 'pointer',
      background: 'linear-gradient(135deg, #444444, #000000)', 
      border: 'none',
      borderRadius: '8px',
      fontWeight: '600',
      color: 'white',
      boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
      transition: 'all 0.3s ease',
      letterSpacing: '0.5px',
  };

  return (
    <div className="magic-stage">
      <h1>Baymax Card Magic</h1> 
      
      <Card
        cardData={magicCard.data || { suit: '', rank: '' }} 
        isFlipped={magicCard.isFlipped}
        onSingleClick={handleCardRandom} 
        onDoubleClick={handleCardSpecialMode}
      />

      <div style={{ marginTop: '30px' }}>
        <button 
          onClick={handleActionButton}
          style={buttonStyle}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}

export default App;