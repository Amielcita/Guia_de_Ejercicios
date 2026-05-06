window.onload = function() {
    const saludo = document.getElementById("saludo");
    const input = document.getElementById("inputNombre");

    const nombreGuardado = localStorage.getItem("nombre");
    if (nombreGuardado) {
        saludo.textContent = "Hola, " + nombreGuardado;
    }

    function guardarNombre() {
        const nombre = input.value.trim();

        if (nombre !== "") {
            localStorage.setItem("nombre", nombre);
            saludo.textContent = "Hola, " + nombre;
            input.value = "";
        } else {
            alert("Por favor, introduce tu nombre");
        }
    }

    document.getElementById("btnGuardar").addEventListener("click", guardarNombre);
};