import React, { useState, useEffect } from 'react';
import { getBurgers, createBurger } from './services/api';
import { Header } from './components/Header';
import { BurgerCard } from './components/BurgerCard';
import { BurgerForm } from './components/BurgerForm';
import { BurgerModal } from './components/BurgerModal';
import './styles/App.css';

export function App() {
  const [burgers, setBurgers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Estados para filtros
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedZone, setSelectedZone] = useState('Todas');

  // Estado para modal
  const [selectedBurger, setSelectedBurger] = useState(null);

  // 1. Cargar datos al montar el componente (useEffect + fetch)
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const data = await getBurgers();
      setBurgers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 2. Handler para agregar hamburguesa nueva
  const handleAddBurger = async (newBurgerData) => {
    try {
      const created = await createBurger(newBurgerData);
      setBurgers((prev) => [...prev, created]);
    } catch (err) {
      alert('No se pudo guardar la hamburguesa en el servidor');
    }
  };

  // 3. Lógica de filtrado dinámico (JavaScript nativo .filter)
  const filteredBurgers = burgers.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.restaurant.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesZone = selectedZone === 'Todas' || b.zone === selectedZone;

    return matchesSearch && matchesZone;
  });

  return (
    <div className="app">
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedZone={selectedZone}
        setSelectedZone={setSelectedZone}
      />

      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1rem' }}>
        <BurgerForm onAddBurger={handleAddBurger} />

        {loading && <p style={{ textAlign: 'center', margin: '2rem' }}>Cargando catálogo...</p>}
        {error && <p style={{ color: 'red', textAlign: 'center' }}>Error: {error}</p>}

        {!loading && !error && (
          <div className="burger-grid">
            {filteredBurgers.length > 0 ? (
              filteredBurgers.map((burger) => (
                <BurgerCard
                  key={burger.id || burger.name}
                  burger={burger}
                  onSelectBurger={setSelectedBurger}
                />
              ))
            ) : (
              <p>No se encontraron hamburguesas que coincidan con la búsqueda.</p>
            )}
          </div>
        )}
      </main>

      <BurgerModal
        burger={selectedBurger}
        onClose={() => setSelectedBurger(null)}
      />
    </div>
  );
}

export default App;
