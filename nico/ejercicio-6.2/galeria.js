
/* =========================================
   EJERCICIO 4.13
   MODAL DE LA GALERIA
   ========================================= */

// Seleccionamos los elementos del modal
const modal = document.getElementById("modal-galeria");
const imagenModal = document.getElementById("imagen-modal");
const tituloModal = document.getElementById("titulo-modal");
const botonCerrar = document.querySelector(".cerrar-modal");

// Buscamos los enlaces de las cuatro imágenes
const enlaces = document.querySelectorAll(".galeria figure > a");

// Recorremos cada enlace de la galería
enlaces.forEach(function(enlace) {

    enlace.addEventListener("click", function(evento) {

        // Evitamos abrir la imagen en otra página
        evento.preventDefault();

        // Obtenemos la imagen seleccionada
        const imagen = enlace.querySelector("img");

        // Mostramos la imagen dentro del modal
        imagenModal.src = enlace.href;
        imagenModal.alt = imagen.alt;

        // Mostramos el nombre debajo de la imagen
        const figura = enlace.closest("figure");
        const titulo = figura.querySelector("figcaption");

        tituloModal.textContent = titulo.textContent.trim();

        // Abrimos el modal
        modal.showModal();

    });

});

// Cerramos el modal al pulsar el botón
botonCerrar.addEventListener("click", function() {
    modal.close();
});

// Cerramos también al hacer clic fuera de la imagen
modal.addEventListener("click", function(evento) {

    if (evento.target === modal) {
        modal.close();
    }

});
