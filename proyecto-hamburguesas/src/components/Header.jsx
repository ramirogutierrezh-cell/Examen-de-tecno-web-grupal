import React from 'react';

export const Header = ({ searchTerm, setSearchTerm, selectedZone, setSelectedZone }) => {
  return (
    <header className="header">
      <div className="header-container">
        <h1>🍔 Burger Week 2026</h1>
        <p>Catálogo Oficial de Hamburguesas - La Paz</p>

        <div className="filters-container">
          <input
            type="text"
            placeholder="Buscar por hamburguesa o restaurante..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="zone-select"
          >
            <option value="Todas">Todas las Zonas</option>
            <option value="Sopocachi">Sopocachi</option>
            <option value="Calacoto">Calacoto</option>
            <option value="Centro">Centro</option>
            <option value="Miraflores">Miraflores</option>
          </select>
        </div>
      </div>
    </header>
  );
};
