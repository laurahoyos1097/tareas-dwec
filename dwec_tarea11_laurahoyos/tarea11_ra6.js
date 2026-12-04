let titulo = document.querySelector("#tituloTarjeta");
let mensaje = document.querySelector("#mensajeEstado");

if (titulo && mensaje) {
    titulo.textContent = "Panel de Control de Usuario";
    mensaje.textContent = "Estado: sistema activo";
}

let elementos = document.querySelectorAll(".item-lista");
console.log("Elementos encontrados:", elementos.length);

elementos.forEach((item, indice) => {
    item.textContent = `Módulo ${indice + 1} completado`;
});

let enlace = document.querySelector("#enlaceInfo");

if (enlace) {
    console.log("Enlace anterior:", enlace.getAttribute("href"));
    enlace.setAttribute("href", "https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model");
    enlace.textContent = "Consultar documentación del DOM";
}

let imagen = document.querySelector("#imagenEstado");

if (imagen) {
    imagen.setAttribute(
        "src",
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='80'%3E%3Crect width='180' height='80' fill='lightblue'/%3E%3Ctext x='35' y='45' font-size='17'%3EDOM activo%3C/text%3E%3C/svg%3E"
    );
    imagen.setAttribute("alt", "Imagen de estado DOM activo");
    console.log("Texto alternativo:", imagen.getAttribute("alt"));
}