const inputTarea = document.querySelector("#inputTarea");
const btnAgregar = document.querySelector("#btnAgregar");
const listaContenedor = document.querySelector("#listaContenedor");

if (inputTarea && btnAgregar && listaContenedor) {
    btnAgregar.addEventListener("click", () => {
        agregarNuevoElemento(inputTarea.value);
        inputTarea.value = "";
    });
} else {
    console.warn("No se encontraron los elementos necesarios");
}

function agregarNuevoElemento(texto) {
    const textoLimpio = texto.trim();

    if (textoLimpio === "") {
        console.warn("La tarea no puede estar vacía");
        return;
    }

    const nuevoItem = document.createElement("div");
    nuevoItem.classList.add("item-tarea");

    const textoSpan = document.createElement("span");
    textoSpan.textContent = textoLimpio;

    const btnBorrar = document.createElement("button");
    btnBorrar.textContent = "Borrar tarea";
    btnBorrar.classList.add("btn-eliminar");

    textoSpan.addEventListener("click", () => {
        nuevoItem.classList.toggle("completada");
        console.log("Estado modificado: " + textoLimpio);
    });

    btnBorrar.addEventListener("click", () => {
        nuevoItem.remove();
        console.log("Tarea eliminada: " + textoLimpio);
    });

    nuevoItem.appendChild(textoSpan);
    nuevoItem.appendChild(btnBorrar);
    listaContenedor.appendChild(nuevoItem);

    console.log("Tarea creada correctamente: " + textoLimpio);
}