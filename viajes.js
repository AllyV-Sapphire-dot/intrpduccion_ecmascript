// Usamos const porque el arreglo en sí no se reasignará
const destinos = [];

// Función de flecha para calcular el costo del viaje
// Es una función auxiliar interna, por lo que no necesita llevar 'export' si solo se usa aquí
const calcularCosto = (destino, transporte) => {
    let costoBase = 0; // Usamos let porque su valor va a cambiar

    // Costo base por destino
    if (destino === "Paris") {
        costoBase = 500;
    } else if (destino === "Londres") {
        costoBase = 400;
    } else if (destino === "New York") {
        costoBase = 600;
    }

    // Costo adicional por tipo de transporte
    if (transporte === "Avión") {
        costoBase += 200;
    } else if (transporte === "Tren") {
        costoBase += 100;
    }

    return costoBase;
};

// Función de flecha para registrar un destino de viaje (la exportamos)
export const registrarDestino = (destino, fecha, transporte) => {
    // Creamos el objeto usando const porque no se reasignará la variable
    const nuevoViaje = {
        destino, // Usamos la propiedad abreviada de ES6 (Shorthand property)
        fecha,
        transporte,
        costo: calcularCosto(destino, transporte)
    };

    destinos.push(nuevoViaje);
};

// Función de flecha para mostrar el itinerario de los viajes registrados (la exportamos)
export const mostrarItinerario = () => {
    // Reemplazamos el bucle for tradicional por un for...of de ES6, que es más limpio
    for (const viaje of destinos) {
        // Usamos Template Literals (comillas invertidas ` `) para una interpolación de cadenas más limpia
        console.log(`Destino: ${viaje.destino}`);
        console.log(`Fecha: ${viaje.fecha}`);
        console.log(`Transporte: ${viaje.transporte}`);
        console.log(`Costo: $${viaje.costo}`);
        console.log("---------------------------");
    }
};
