// Ejercicio 6.3 - Galería optimizada

const modal = document.getElementById("modal-galeria");
const marcoImagen = document.getElementById("imagen-modal");
const tituloModal = document.getElementById("titulo-modal");
const botonCerrar = document.querySelector(".cerrar-modal");

const enlaces = document.querySelectorAll(".galeria figure > a");


// Creo una fuente para cada formato y tamaño de pantalla.

function crearFuente(tipo, ruta, media) {

    const fuente = document.createElement("source");

    fuente.type = tipo;
    fuente.srcset = ruta;

    if (media) {
        fuente.media = media;
    }

    return fuente;

}


// Solo preparo la imagen ampliada cuando se abre el modal.

function mostrarImagen(enlace) {

    const nombre = enlace.dataset.imagen;
    const ruta = "img-optimizada/" + nombre;
    const pantallaGrande = "(min-width: 48rem)";

    const miniatura = enlace.querySelector("img");
    const figura = enlace.closest("figure");

    const picture = document.createElement("picture");

    // WebP tiene prioridad, primero para pantallas grandes.

    picture.appendChild(
        crearFuente("image/webp", ruta + "-grande.webp", pantallaGrande)
    );

    picture.appendChild(
        crearFuente("image/webp", ruta + "-movil.webp")
    );

    // Si WebP no es compatible, utilizo el formato JPG.

    picture.appendChild(
        crearFuente("image/jpeg", ruta + "-grande.jpg", pantallaGrande)
    );

    const imagen = document.createElement("img");

    imagen.alt = miniatura.alt;
    imagen.decoding = "async";

    picture.appendChild(imagen);
    marcoImagen.replaceChildren(picture);

    // Esta es la alternativa JPG para pantallas pequeñas.

    imagen.src = ruta + "-movil.jpg";

    tituloModal.textContent =
        figura.querySelector("figcaption").textContent.trim();

    modal.showModal();

}


// Abro el modal al seleccionar una miniatura.

enlaces.forEach(function (enlace) {

    enlace.addEventListener("click", function (evento) {

        if (typeof modal.showModal !== "function") {
            return;
        }

        evento.preventDefault();

        mostrarImagen(enlace);

    });

});


// Cierro el modal con el botón o pulsando fuera de la imagen.

botonCerrar.addEventListener("click", function () {

    modal.close();

});


modal.addEventListener("click", function (evento) {

    if (evento.target === modal) {

        modal.close();

    }

});


// Retiro la imagen cuando se cierra, también con Escape.

modal.addEventListener("close", function () {

    marcoImagen.replaceChildren();

    tituloModal.textContent = "";

});
