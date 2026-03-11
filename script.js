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
 
// ejemplo: alerta al hacer clic de un proyecto
 
const todasLasTarjetas = document.querySelectorAll(".proyecto-card");
 
todasLasTarjetas.forEach(tarjeta => {
    tarjeta.addEventListener("click", function() {
        const nombreProyecto = tarjeta.querySelector("h3").innerText;
        alert("Para más informacion sobre el proyecto: " + nombreProyecto + ' contacte a la desarrolladora');
    });
});
 
///variables: let (que puede cambiar)  - const (es fijo que no cambia)
const nombreDev= "Anghely TJ"; // fijo  no cambia
let proyectosCompletados = 4; // puede aumentar o disminuir  o variar en el tiempo  dependiendo del scope
 
// tipos primitivos
let esInstructor = true; // boolean
let edad = 21;  //number
let saludo = "Hola soy Anghely TJ" //string
 
// tipos de datos complejos
let habilidades = ["JavaScript", "HTML", "CSS"];
let experiencia = {
    años: 10,
    empresas: ["Google", "Facebook", "Amazon"]
};
 
const proyectoNuevo = {
    nombre: "Portafolio Personal",
    descripcion: "Un sitio web para mostrar mis proyectos y habilidades.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    completado: false
};