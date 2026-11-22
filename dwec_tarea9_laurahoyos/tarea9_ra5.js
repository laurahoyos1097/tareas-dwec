
let tarjeta = document.getElementById("cajaTarjeta");
let textoEstado = document.getElementById("mensajeEstado");
let btnPulsar = document.getElementById("btnPulsar");
let btnColor = document.getElementById("btnColor");
let enlace = document.getElementById("enlaceWeb");
let contadorTeclas = document.getElementById("contadorTeclas");

let clics = 0;
let teclas = 0;

btnPulsar.addEventListener("click", (e) => {
    clics = clics + 1;
    textoEstado.textContent = "Laura - Clics: " + clics;
    console.log("Has pulsado un " + e.target.tagName);
});

tarjeta.addEventListener("mouseenter", () => {
    tarjeta.style.borderColor = "purple";
});

tarjeta.addEventListener("mouseleave", () => {
    tarjeta.style.borderColor = "#ccc";
});

btnColor.addEventListener("click", () => {
    tarjeta.style.backgroundColor = "lightblue";
});

enlace.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("Enlace bloqueado");
});

document.addEventListener("keydown", (e) => {
    teclas = teclas + 1;
    contadorTeclas.textContent = teclas;
    console.log("Tecla: " + e.key);
});

tarjeta.addEventListener("click", () => {
    console.log("Tarjeta pulsada");
});