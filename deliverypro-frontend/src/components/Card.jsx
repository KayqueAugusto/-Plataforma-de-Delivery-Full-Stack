import React from 'react';
import '../styles/Card.css';

function Card({ titulo, valor, corFundo }) {
  return (
    <div className="card" style={{ backgroundColor: corFundo }}>
      <h3>{titulo}</h3>
      <p>{valor}</p>
    </div>
  );
}

export default Card;
