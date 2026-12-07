const API_URL = 'https://650000000000000000000000.mockapi.io/api/v1/burgers';

export const getBurgers = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Error al obtener los datos de MockAPI');
  }
  return await response.json();
};

export const createBurger = async (newBurger) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newBurger),
  });
  if (!response.ok) {
    throw new Error('Error al guardar la hamburguesa');
  }
  return await response.json();
};

