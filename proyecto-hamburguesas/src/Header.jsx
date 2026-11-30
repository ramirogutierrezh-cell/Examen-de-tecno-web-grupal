import React from 'react';

export default function Header() {
  return (
    <header style={{ 
      textAlign: 'center', 
      padding: '30px 20px', 
      backgroundColor: '#282c34', 
      color: 'white',
      borderRadius: '8px',
      marginBottom: '30px'
    }}>
      <h1 style={{ fontSize: '2.5rem', margin: '0 0 10px 0' }}>
        🍔 Burger Week - Menú Dinámico
      </h1>
      
      <p style={{ fontSize: '1.2rem', color: '#61dafb', margin: 0 }}>
        Proyecto de consumo de API REST con JavaScript y React
      </p>
    </header>
  );
}