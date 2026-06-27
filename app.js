// app.js

// Importamos las funciones necesarias desde nuestro módulo viajes
import { registrarDestino, mostrarItinerario } from './viajes.js';

// Función de flecha para iniciar la aplicación
const iniciarApp = () => {
    // Ejemplo de cómo registrar destinos
    registrarDestino("Paris", "2024-06-15", "Avión");
    registrarDestino("Londres", "2024-07-01", "Tren");
    registrarDestino("New York", "2024-08-10", "Avión"); // Agregamos New York para probar

    // Mostrar el itinerario de los viajes
    mostrarItinerario();
};

// Ejecutar la aplicación
iniciarApp();