document.getElementById("btnsaludo").addEventListener("click", function() {
    document.getElementById("mensaje").textContent = "¡Hola! Gracias por visitarnos.";
    window.open("http://www.youtube.com", "_blank");
});


const botonmodo = document.getElementById("diaNoche");

botonmodo.addEventListener("click", function () {
    document.body.classList.toggle("oscuro");

    // Cambiar icono según el modo
    if (document.body.classList.contains("oscuro")) {
        botonmodo.textContent = "🌛"; // modo oscuro
    } else {
        botonmodo.textContent = "🌞"; // modo claro
    }
});
