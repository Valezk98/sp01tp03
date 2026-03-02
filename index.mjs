import { leerSuperheroes, agregarSuperheroes } from "./utils.mjs";

const archivoOriginal = './superheroes.json';
const archivoNuevo = './agregarSuperheroes.json';

// Agregar nuevos superhéroes

agregarSuperheroes(archivoOriginal, archivoNuevo);

//Leer y mostrar la lista de superhéroes odenada

const superheroes = leerSuperheroes(archivoOriginal);

console.log('Superhéroes ordenados:');
console.log(superheroes);