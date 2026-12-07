import React, { useState } from 'react';

export const BurgerForm = ({ onAddBurger }) => {
  const [formData, setFormData] = useState({
    name: '',
    restaurant: '',
    zone: 'Sopocachi',
    price: '',
    description: '',
    image: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;
    
    onAddBurger({
      ...formData,
      price: Number(formData.price),
      image: formData.image || 'https://via.placeholder.com/300x200?text=Hamburguesa',
    });

    setFormData({
      name: '',
      restaurant: '',
      zone: 'Sopocachi',
      price: '',
      description: '',
      image: '',
    });
  };

  return (
    <form className="burger-form" onSubmit={handleSubmit}>
      <h3>Registrar Nueva Hamburguesa</h3>
      <input
        type="text"
        name="name"
        placeholder="Nombre de la hamburguesa"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="restaurant"
        placeholder="Restaurante"
        value={formData.restaurant}
        onChange={handleChange}
        required
      />
      <select name="zone" value={formData.zone} onChange={handleChange}>
        <option value="Sopocachi">Sopocachi</option>
        <option value="Calacoto">Calacoto</option>
        <option value="Centro">Centro</option>
        <option value="Miraflores">Miraflores</option>
      </select>
      <input
        type="number"
        name="price"
        placeholder="Precio (Bs.)"
        value={formData.price}
        onChange={handleChange}
        required
      />
      <input
        type="url"
        name="image"
        placeholder="URL de la imagen (opcional)"
        value={formData.image}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Descripción e ingredientes..."
        value={formData.description}
        onChange={handleChange}
      />
      <button type="submit" className="btn-submit">Guardar en MockAPI</button>
    </form>
  );
};

