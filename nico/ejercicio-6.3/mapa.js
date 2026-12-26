const lienzo = document.getElementById("mapaMision");
const contexto = lienzo.getContext("2d");
const estadoMapa = document.getElementById("estadoMapa");


const elementos = [
    { ruta: "img-mapa/nave.svg", color: "#68c7ff" },
    { ruta: "img-mapa/planeta.svg", color: "#ffb84d" },
    { ruta: "img-mapa/estacion.svg", color: "#e9eef8" }
];


let imagenes = [];


// Cargo las imágenes una sola vez.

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


// Divido el mapa en nueve zonas y elijo tres distintas.

function generarPosiciones() {

    const celdas = [];
    const posiciones = [];

    for (let fila = 0; fila < 3; fila++) {

        for (let columna = 0; columna < 3; columna++) {

            celdas.push({ fila, columna });

        }

    }


    for (let i = 0; i < elementos.length; i++) {

        const indice = Math.floor(
            Math.random() * celdas.length
        );

        const celda = celdas.splice(indice, 1)[0];

        posiciones.push({

            fila: celda.fila,

            columna: celda.columna,

            desplazamientoX: (Math.random() - 0.5) * 0.4,

            desplazamientoY: (Math.random() - 0.5) * 0.4

        });

    }

    return posiciones;

}


// Mantengo las mismas zonas al cambiar el tamaño de la ventana.

const posiciones = generarPosiciones();


// Calculo el recorte de la imagen para cubrir todo el canvas.

function dibujarFondo(imagen, ancho, alto) {

    const escala = Math.max(

        ancho / imagen.naturalWidth,

        alto / imagen.naturalHeight

    );


    const anchoRecorte = ancho / escala;

    const altoRecorte = alto / escala;


    const origenX =
        (imagen.naturalWidth - anchoRecorte) / 2;

    const origenY =
        (imagen.naturalHeight - altoRecorte) / 2;


    contexto.drawImage(

        imagen,

        origenX,

        origenY,

        anchoRecorte,

        altoRecorte,

        0,

        0,

        ancho,

        alto

    );

}


// La cuadrícula se adapta al tamaño disponible.

function dibujarCuadricula(ancho, alto) {

    contexto.save();

    contexto.strokeStyle = "rgba(104, 199, 255, 0.12)";

    contexto.lineWidth = 1;

    contexto.beginPath();


    for (let x = 40; x < ancho; x += 40) {

        contexto.moveTo(x, 0);

        contexto.lineTo(x, alto);

    }


    for (let y = 40; y < alto; y += 40) {

        contexto.moveTo(0, y);

        contexto.lineTo(ancho, y);

    }


    contexto.stroke();

    contexto.restore();

}


// Calculo la posición y el radio según el tamaño de cada zona.

function calcularPosicion(posicion, ancho, alto) {

    const anchoCelda = ancho / 3;

    const altoCelda = alto / 3;


    const x = (
        posicion.columna + 0.5 + posicion.desplazamientoX
    ) * anchoCelda;


    const y = (
        posicion.fila + 0.5 + posicion.desplazamientoY
    ) * altoCelda;


    const radio = Math.min(

        32,

        anchoCelda * 0.25,

        altoCelda * 0.25

    );


    return { x, y, radio };

}


// Dibujo el círculo y centro el SVG sin estirarlo.

function dibujarElemento(imagen, posicion, color) {

    const { x, y, radio } = posicion;


    contexto.beginPath();

    contexto.arc(

        x,

        y,

        radio,

        0,

        Math.PI * 2

    );


    contexto.fillStyle = "rgba(7, 17, 31, 0.8)";

    contexto.fill();


    contexto.strokeStyle = color;

    contexto.lineWidth = 2;

    contexto.stroke();


    const lado = radio * 1.125;


    contexto.drawImage(

        imagen,

        x - lado / 2,

        y - lado / 2,

        lado,

        lado

    );

}


// Ajusto el tamaño interno del canvas al que se ve en pantalla.

function dibujarMapa() {

    const ancho = lienzo.clientWidth;

    const alto = lienzo.clientHeight;


    if (

        ancho === 0 ||

        alto === 0 ||

        imagenes.length === 0

    ) {

        return;

    }


    // También tengo en cuenta las pantallas Retina.

    const dpr = window.devicePixelRatio || 1;


    const anchoReal = Math.round(ancho * dpr);

    const altoReal = Math.round(alto * dpr);


    if (lienzo.width !== anchoReal) {

        lienzo.width = anchoReal;

    }


    if (lienzo.height !== altoReal) {

        lienzo.height = altoReal;

    }


    contexto.setTransform(

        lienzo.width / ancho, 0,

        0, lienzo.height / alto,

        0, 0

    );


    contexto.clearRect(0, 0, ancho, alto);


    dibujarFondo(imagenes[0], ancho, alto);


    dibujarCuadricula(ancho, alto);


    elementos.forEach((elemento, i) => {

        const posicion = calcularPosicion(

            posiciones[i],

            ancho,

            alto

        );


        dibujarElemento(

            imagenes[i + 1],

            posicion,

            elemento.color

        );

    });

}


// Cargo los recursos y escucho los cambios de tamaño.

async function crearMapa() {

    if (!contexto) {

        estadoMapa.textContent =
            "Canvas no disponible en este navegador.";

        return;

    }


    try {

        imagenes = await Promise.all([

            cargarImagen("img-mapa/fondo-mapa.webp"),

            ...elementos.map(
                elemento => cargarImagen(elemento.ruta)
            )

        ]);


        dibujarMapa();


        if ("ResizeObserver" in window) {

            const observador = new ResizeObserver(
                dibujarMapa
            );

            observador.observe(lienzo);

        }


        window.addEventListener(

            "resize",

            dibujarMapa

        );


        estadoMapa.textContent =
            "Mapa adaptable. Recarga para cambiar las posiciones.";


    } catch (error) {

        estadoMapa.textContent =
            "No se pudo cargar el mapa. Revisa las imágenes.";

        console.error(error);

    }

}


crearMapa();