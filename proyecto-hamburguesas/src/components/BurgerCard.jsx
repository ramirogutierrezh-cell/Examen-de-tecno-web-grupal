import React from 'react';

export const BurgerCard = ({ burger, onSelectBurger }) => {
  return (
    <div className="burger-card">
      <img src={burger.image} alt={burger.name} />
      <div className="burger-card-body">
        <span className="badge">{burger.zone}</span>
        <h3>{burger.name}</h3>
        <p className="restaurant"><strong>Local:</strong> {burger.restaurant}</p>
        <p className="price">{burger.price} Bs.</p>
        <button className="btn-detail" onClick={() => onSelectBurger(burger)}>
          Ver Detalle
        </button>
      </div>
    </div>
  );
};
