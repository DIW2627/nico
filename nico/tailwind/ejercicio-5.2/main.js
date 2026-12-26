// Menú de navegación en móvil

const botonMenu = document.querySelector("#botonMenu");
const menu = document.querySelector("#menuPrincipal");

function mostrarMenu(abierto) {

    menu.classList.toggle("hidden", !abierto);

    botonMenu.setAttribute("aria-expanded", String(abierto));

}

botonMenu.addEventListener("click", () => {

    mostrarMenu(botonMenu.getAttribute("aria-expanded") !== "true");

});


// Cerramos el menú al seleccionar un enlace

menu.addEventListener("click", () => mostrarMenu(false));


// Cerramos el menú con la tecla Escape

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape" &&
        botonMenu.getAttribute("aria-expanded") === "true") {

        mostrarMenu(false);

        botonMenu.focus();

    }

});


// Restablecemos el menú al cambiar el tamaño de pantalla

const pantallaGrande = window.matchMedia("(min-width: 48rem)");

pantallaGrande.addEventListener("change", () => mostrarMenu(false));


// Carrusel de libros destacados

const grupos = document.querySelectorAll("#carruselDestacados .grupo");

const estado = document.querySelector("#estado");

let actual = 0;


// Mostramos el grupo anterior o siguiente

function moverCarrusel(paso) {

    grupos[actual].hidden = true;

    actual = (actual + paso + grupos.length) % grupos.length;

    grupos[actual].hidden = false;

    estado.textContent = "Grupo " + (actual + 1) + " de " + grupos.length;

}


// Botón anterior

document.querySelector("#anterior").addEventListener("click", () => {

    moverCarrusel(-1);

});


// Botón siguiente

document.querySelector("#siguiente").addEventListener("click", () => {

    moverCarrusel(1);

});


// Formulario de suscripción

const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    document.querySelector("#resultado").textContent =
        "El correo tiene un formato válido. Esta demostración no guarda datos.";

});