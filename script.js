// Cambiar tema
const botonTema = document.getElementById("btn-tema");
const cuerpoPagina = document.body; //seleccciona tod el body
function alternarTema() {
    if(cuerpoPagina.style.backgroundColor === "black") { // cuando son 3= es una comparacion estricta
        cuerpoPagina.style.backgroundColor = "white"; //caudo solo es 1 = es una asignacion
        cuerpoPagina.style.color = "black"; //cambio del texto a negro
    }else{
        //si NO ES negro, lo cambiamos a tema negro
        cuerpoPagina.style.backgroundColor = "black";
        cuerpoPagina.style.color = "white"; //cambio del texto a blanco
    }
   
}
botonTema.addEventListener("click", alternarTema);
 

// mensaje al enviar formulario de contacto
const formularioContacto = document.querySelector(".formulario-contacto");

formularioContacto.addEventListener("submit", function (event) {
    event.preventDefault(); // evita que la página se recargue
    alert("Gracias por tu mensaje. Me pondré en contacto contigo pronto.");
});


// Abrir foto en pantalla completa al hacer clic
const fotoPerfil = document.querySelector(".hero-foto img");

fotoPerfil.addEventListener("click", function () {
    if (fotoPerfil.requestFullscreen) {
        fotoPerfil.requestFullscreen();}
    else {alert("No se puede abrir la fotografia.");}
});