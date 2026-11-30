const API_URL = "https://free-food-menus-api-two.vercel.app/burgers";

export async function obtenerHamburguesas() {
  try {
    // fetch realiza la petición HTTP GET al servidor remoto de la API
    const respuesta = await fetch(API_URL);
    
    const datos = await respuesta.json();
    
    return datos;
  } catch (error) {
   
    console.error("Error al consumir la API de hamburguesas:", error);
    return [];
  }
}
