import React, { useState } from 'react'; // <-- Menggunakan useState

const Card = ({ cardData, isFlipped, onSingleClick, onDoubleClick }) => {
  // Melacak hitungan klik secara persisten
  const [clickCount, setClickCount] = useState(0); 

  const handleClick = () => {
    if (isFlipped) return;

    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (newCount === 2) {
      // MODE QUEEN: Hanya jika TEPAT 2 kali klik total, tanpa batasan waktu
      onDoubleClick(); 
    } else if (newCount > 2) {
      // MODE RANDOM: Jika klik 3 kali atau lebih
      setClickCount(1); // Reset hitungan ke 1 untuk memulai siklus acak baru
      onSingleClick();  
    } else {
      // MODE RANDOM: Tepat satu klik
      onSingleClick();
    }
  };

  const suitColor = (cardData.suit === '♥' || cardData.suit === '♦') ? 'red' : 'black';

  return (
    <div
      className={`card-wrapper ${isFlipped ? 'flipped' : ''}`}
      onClick={handleClick} 
    >
      <div className="card-inner">
        {/* Card Front */}
        <div className={`card-face card-front ${suitColor}`}>
          <div>{cardData.rank}</div>
          <div style={{ fontSize: '2.5rem' }}>{cardData.suit}</div>
        </div>

        {/* Card Back (Baymax Image) */}
        <div className="card-face card-back">
          {/* Logo Baymax dari baymax.jpg */}
        </div>
      </div>
    </div>
  );
};

export default Card;