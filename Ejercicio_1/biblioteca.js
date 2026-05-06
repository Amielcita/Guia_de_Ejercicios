const biblioteca = [];
const boton = document.getElementById("btnAgregar");


function crearLibro(titulo, genero) {
const libro = {
    titulo: "",
    genero: "",
}
    libro.titulo = titulo;
    libro.genero = genero;
    return libro;
}
function agregarLibro(libro) {
    biblioteca.push(libro);
}
function contarLibrosFiccion(coleccionLibros){
let contadorFiccion = 0;
for (let i = 0; i < coleccionLibros.length; i++) {
    if (coleccionLibros[i].genero.toLowerCase() === "ficcion" || coleccionLibros[i].genero.toLowerCase() === "ficción") {
        contadorFiccion++;
    }
}
return contadorFiccion;
}
function mostrarContadorFiccion() {

let cantidadLibrosFiccion = contarLibrosFiccion(biblioteca);
    document.getElementById("contadorFiccion").textContent = cantidadLibrosFiccion; 
}
boton.addEventListener("click",function(){

    const titulo = document.getElementById("titulo").value;
    const genero = document.getElementById("genero").value;
    const libro = crearLibro(titulo, genero);
    agregarLibro(libro)
    mostrarContadorFiccion();
    /*console.log(contarLibrosFiccion(biblioteca))
    console.log(biblioteca); */
});