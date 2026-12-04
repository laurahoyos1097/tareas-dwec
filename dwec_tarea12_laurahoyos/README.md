# Tarea 12: Manipulación Dinámica del DOM
Ejercicio práctico del módulo DWEC (RA6) para desarrollar una lista interactiva de tareas mediante JavaScript puro, creando, modificando y eliminando nodos HTML en tiempo real.

## 🚀 Resultado Visual
![Lista de Tareas Interactiva](capturas/captura2.png)

## 🛠️ Tecnologías utilizadas
- HTML5
- CSS3
- JavaScript (ES6+)
- Visual Studio Code

## 📋 ¿Qué se hizo? (Funcionalidades)
- Creación de la interfaz base (`index.html`) y hoja de estilos (`estilos.css`) con diseño flexible (`flexbox`) y clases visuales diferenciadas para el estado de las tareas.
- Validación previa de la existencia de los elementos del DOM (`inputTarea`, `btnAgregar` y `listaContenedor`) antes de asociar eventos.
- Control de entradas mediante `.trim()` para impedir el registro de tareas vacías o compuestas únicamente por espacios en blanco, mostrando avisos con `console.warn()`.
- Creación dinámica de elementos HTML con `document.createElement()` (`div`, `span` y `button`), asignación de clases con `classList.add()` e inserción en el contenedor mediante `appendChild()`.
- Gestión de eventos individuales en cada tarea:
  - Alternancia del estado completado (`lightgreen` y texto tachado) pulsando sobre la tarea mediante `classList.toggle("completada")`.
  - Eliminación individual del nodo del DOM mediante el método `.remove()`.
- Registro personalizado en consola (`console.log`) de todas las operaciones realizadas (creación, cambio de estado y borrado).

## ⚙️ Cómo ejecutarlo localmente
1. Clona o descarga este repositorio en tu equipo.
2. Abre el archivo `index.html` directamente en tu navegador web (Chrome, Edge, Firefox, etc.).
3. Abre las herramientas de desarrollador (**F12**) y selecciona la pestaña **Consola** para visualizar los registros y advertencias en tiempo real.