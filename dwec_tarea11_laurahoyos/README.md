# Tarea 11: Selección y Modificación del DOM
Ejercicio práctico del módulo DWEC (RA6) para manipular el árbol DOM de una página web mediante JavaScript puro, modificando textos, recorriendo colecciones de nodos y actualizando atributos HTML de forma dinámica.

## 🚀 Resultado Visual
![Resultado en Navegador](capturas/captura1.png)

## 🛠️ Tecnologías utilizadas
- HTML5
- JavaScript (ES6+)
- Visual Studio Code

## 📋 ¿Qué se hizo? (Funcionalidades)
- Preparación de la estructura HTML (`index.html`) cargando el script de forma diferida (`defer`) para asegurar que el árbol DOM esté completamente construido antes de manipularlo.
- Selección individual de elementos mediante `document.querySelector()` para actualizar el título y el estado del panel con `textContent`.
- Selección múltiple de elementos con `document.querySelectorAll()` y recorrido mediante `.forEach()` junto con *template literals* para actualizar dinámicamente los tres ítems de la lista.
- Lectura y modificación de atributos HTML utilizando `getAttribute()` y `setAttribute()` para actualizar tanto el destino (`href`) y texto de un enlace como el origen (`src` mediante SVG embebido en formato Data URI) y texto alternativo (`alt`) de una imagen.
- Verificación de resultados y trazas de control en la consola del navegador (`console.log`).

## ⚙️ Cómo ejecutarlo localmente
1. Clona o descarga este repositorio en tu equipo.
2. Abre el archivo `index.html` directamente en tu navegador web (Chrome, Edge, Firefox, etc.).
3. Abre las herramientas de desarrollador (**F12**) y selecciona la pestaña **Consola** para comprobar los mensajes de verificación.