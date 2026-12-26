// Ejercicio 6.1 - Mapa de misión

const lienzo = document.getElementById("mapaMision");
const contexto = lienzo.getContext("2d");
const estadoMapa = document.getElementById("estadoMapa");

const radio = 32;


// Elementos del mapa y sus colores

const elementos = [

    {
        ruta: "img-mapa/nave.svg",
        color: "#68c7ff"
    },

    {
        ruta: "img-mapa/planeta.svg",
        color: "#ffb84d"
    },

    {
        ruta: "img-mapa/estacion.svg",
        color: "#e9eef8"
    }

];


// Cargo las imágenes antes de dibujarlas

function cargarImagen(ruta) {

    return new Promise((resolve, reject) => {

        const imagen = new Image();

        imagen.onload = () => resolve(imagen);

        imagen.onerror = () => reject(
            new Error("No se pudo cargar " + ruta)
        );

        imagen.src = ruta;

    });

}


// Genero posiciones distintas para cada elemento

function generarPosiciones() {

    const centros = [76, 200, 324];

    const celdas = [];

    const posiciones = [];


    // Divido el mapa en nueve zonas

    for (const x of centros) {

        for (const y of centros) {

            celdas.push({ x, y });

        }

    }


    // Selecciono tres zonas distintas

    for (let i = 0; i < elementos.length; i++) {

        const indice = Math.floor(
            Math.random() * celdas.length
        );

        const celda = celdas.splice(indice, 1)[0];


        // Desplazo un poco el centro de cada elemento

        const x = celda.x + Math.floor(Math.random() * 41) - 20;

        const y = celda.y + Math.floor(Math.random() * 41) - 20;


        posiciones.push({ x, y });

    }

    return posiciones;

}


// Dibujo una cuadrícula sobre la imagen de fondo

function dibujarCuadricula() {

    contexto.save();

    contexto.strokeStyle = "rgba(104, 199, 255, 0.12)";

    contexto.lineWidth = 1;


    for (let i = 40; i < 400; i += 40) {

        contexto.beginPath();

        contexto.moveTo(i, 0);

        contexto.lineTo(i, 400);

        contexto.moveTo(0, i);

        contexto.lineTo(400, i);

        contexto.stroke();

    }

    contexto.restore();

}


// Dibujo cada elemento dentro de un círculo

function dibujarElemento(imagen, posicion, color) {

    contexto.beginPath();

    contexto.arc(
        posicion.x,
        posicion.y,
        radio,
        0,
        Math.PI * 2
    );


    // Relleno con una opacidad de 0.8

    contexto.fillStyle = "rgba(7, 17, 31, 0.8)";

    contexto.fill();


    // Borde del círculo

    contexto.strokeStyle = color;

    contexto.lineWidth = 2;

    contexto.stroke();


    // Coloco el SVG en el centro

    contexto.drawImage(
        imagen,
        posicion.x - 18,
        posicion.y - 18,
        36,
        36
    );

}


// Construyo el mapa completo

async function crearMapa() {

    if (!contexto) {

        estadoMapa.textContent =
            "Canvas no disponible en este navegador.";

        return;

    }


    try {

        // Espero a que todas las imágenes estén cargadas

        const imagenes = await Promise.all([

            cargarImagen("img-mapa/fondo-mapa.webp"),

            ...elementos.map(
                elemento => cargarImagen(elemento.ruta)
            )

        ]);


        // Limpio el canvas

        contexto.clearRect(
            0,
            0,
            lienzo.width,
            lienzo.height
        );


        // Dibujo el fondo

        contexto.drawImage(
            imagenes[0],
            0,
            0,
            lienzo.width,
            lienzo.height
        );


        dibujarCuadricula();


        // Obtengo las posiciones de los elementos

        const posiciones = generarPosiciones();


        // Dibujo los tres elementos del mapa

        elementos.forEach((elemento, i) => {

            dibujarElemento(
                imagenes[i + 1],
                posiciones[i],
                elemento.color
            );

        });


        estadoMapa.textContent =
            "Mapa actualizado. Recarga para cambiar las posiciones.";


    } catch (error) {

        estadoMapa.textContent =
            "No se pudo cargar el mapa. Revisa las imágenes.";

        console.error(error);

    }

}


// Ejecuto el mapa al cargar la página

crearMapa();
