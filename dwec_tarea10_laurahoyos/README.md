# Tarea 10: Formularios y Validación en Cliente
Ejercicio práctico del módulo DWEC (RA5) para crear un formulario de registro en HTML y validar sus datos en el lado del cliente mediante JavaScript puro antes de simular su envío.

## 🚀 Resultado Visual
![Resultado de Validación](capturas/captura5.png)

## 🛠️ Tecnologías utilizadas
- HTML5
- JavaScript (ES6+)
- Visual Studio Code

## 📋 ¿Qué se hizo? (Funcionalidades)
- Creación de la estructura del formulario de registro (`index.html`) con el atributo `novalidate` para delegar todo el control de errores a JavaScript.
- Captura del evento `submit` mediante `addEventListener` y bloqueo de la recarga por defecto usando `e.preventDefault()`.
- Lectura y limpieza de espacios en blanco de los campos de entrada (`nombre`, `correo`, `telefono` y `password`) con `.trim()`.
- Validación secuencial con estructuras condicionales (`if / else if`) y expresiones regulares (`RegExp`):
  - Comprobación de campos obligatorios no vacíos.
  - Verificación de formato válido de correo electrónico.
  - Validación de teléfono de exactamente 9 dígitos numéricos.
  - Control de longitud mínima de contraseña de al menos 8 caracteres.
- Manipulación dinámica del DOM (`textContent` y `style.color`) para mostrar avisos de error en rojo y confirmación personalizada en verde junto con trazas en consola (`console.log`).

## ⚙️ Cómo ejecutarlo localmente
1. Clona o descarga este repositorio en tu equipo.
2. Abre el archivo `index.html` directamente en tu navegador web (Chrome, Edge, Firefox, etc.).
3. Abre las herramientas de desarrollador (**F12**) y selecciona la pestaña **Consola** para visualizar los registros de validación correcta.