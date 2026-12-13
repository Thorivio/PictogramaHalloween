/*
FUNCIONES NECESARIAS
=====================

mostrarPeliculaRandom

examinarRespuesta

quitarVida

mensajeDeError

mostrarPista

juegoPerdido

juegoGanado

guardarTiempo


*/






import {peliculas} from "./peliculas.js";
window.addEventListener('DOMContentLoaded', () =>{


const emojis = document.getElementById("contenedor-emojis");
const nombrePelicula = document.querySelector(".nombre-pelicula")
const botonEnviar = document.getElementsByClassName("boton-enviar")
const vidas = document.getElementsByClassName("contenedor-vidas")

let peliculaSeleccionada;

const mostrarPeliculaRandom = () => {
    const peliculaAleatoria = Math.floor(Math.random() * peliculas.length);
    peliculaSeleccionada = peliculas[peliculaAleatoria];
    emojis.innerText = peliculaSeleccionada.emoji

    console.log(peliculaSeleccionada.emoji)
    console.log(peliculaSeleccionada.nombre)


}
mostrarPeliculaRandom()






const examinarRespuesta = (respuesta, pelicula) => {


    respuesta.nombrePelicula.value === pelicula.nombre? (mostrarPeliculaRandom()):(null)

}
examinarRespuesta()

const quitarVida = (pelicula) =>{
    if(nombrePelicula !== pelicula.nombre){
        //mostrar mensaje de error

    }
}
quitarVida()




})