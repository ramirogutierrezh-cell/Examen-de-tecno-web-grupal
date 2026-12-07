import React from 'react';

export const BurgerModal = ({ burger, onClose }) => {
  if (!burger) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{burger.name}</h2>
        <p><strong>Restaurante:</strong> {burger.restaurant}</p>
        <p><strong>Zona:</strong> {burger.zone}</p>
        <p className="price"><strong>Precio:</strong> {burger.price} Bs.</p>
        <hr style={{ margin: '1rem 0' }} />
        <p><strong>Descripción:</strong></p>
        <p>{burger.description || 'Sin descripción disponible.'}</p>
        <button 
          className="btn-submit" 
          style={{ marginTop: '1.5rem', width: '100%' }} 
          onClick={onClose}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};
