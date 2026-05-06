let biblioteca = [];

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD") // separa acentos
        .replace(/[\u0300-\u036f]/g, ""); // elimina acentos
}

function agregarLibro(titulo, genero) {
    let libro = {
        titulo: titulo,
        genero: genero
    };

    biblioteca.push(libro);
}

function contarFiccion() {
    let contador = 0;

    for (let i = 0; i < biblioteca.length; i++) {
        let generoNormalizado = normalizarTexto(biblioteca[i].genero);

        if (generoNormalizado === "ficcion") {
            contador++;
        }
    }

    document.getElementById("contadorFiccion").textContent = contador;
}

document.getElementById("btnAgregar").addEventListener("click", function () {
    let titulo = document.getElementById("titulo").value;
    let genero = document.getElementById("genero").value;

    if (titulo === "" || genero === "") {
        alert("Por favor completa todos los campos");
    } else {
        agregarLibro(titulo, genero);
        contarFiccion();

        document.getElementById("titulo").value = "";
        document.getElementById("genero").value = "";
    }
});