let form = document.forms["formRegistro"];
let mensaje = document.getElementById("mensaje");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let nombre = form.elements["nombre"].value.trim();
    let correo = form.elements["correo"].value.trim();
    let telefono = form.elements["telefono"].value.trim();
    let password = form.elements["password"].value;

    let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let regexTelefono = /^[0-9]{9}$/;

    if (nombre === "" || correo === "" || telefono === "" || password === "") {
        mensaje.textContent = "Debes rellenar todos los campos.";
        mensaje.style.color = "red";

    } else if (!regexCorreo.test(correo)) {
        mensaje.textContent = "El correo no tiene un formato correcto.";
        mensaje.style.color = "red";

    } else if (!regexTelefono.test(telefono)) {
        mensaje.textContent = "Debes introducir exactamente 9 cifras en el teléfono.";
        mensaje.style.color = "red";

    } else if (password.length < 8) {
        mensaje.textContent = "La contraseña debe tener al menos 8 caracteres.";
        mensaje.style.color = "red";

    } else {
        mensaje.textContent = "Bienvenido/a, " + nombre + ". Registro correcto.";
        mensaje.style.color = "green";
        console.log("Validación superada con éxito para el usuario:", nombre);
    }
});