import fs from 'fs';

//Clase para representar un Superhéroe

class Superheroe {
    constructor (id, nombreSuperheroe, nombreReal, nombreSociedad, edad, planetaOrigen, debilidad, poder, habilidadEspecial, aliado, enemigo) {
        this.id = id;
        this.nombreSuperheroe = nombreSuperheroe;
        this.nombreReal = nombreReal;
        this.nombreSociedad = nombreSociedad;
        this.edad = edad;
        this.planetaOrigen = planetaOrigen;
        this.debilidad = debilidad;
        this.poder = poder;
        this.habilidadEspecial = habilidadEspecial;
        this.aliado = aliado;
        this.enemigo = enemigo;
    }
}

// Función para leer y ordenar los superhéroes

export function leerSuperheroes(ruta){
    const datos = fs.readFileSync(ruta, 'utf-8');
    const superheroesArray = JSON.parse(datos);

    //convertir a instancias de Superhéroe

    const superheroes = superheroesArray.map(hero => new Superheroe(hero.id, hero.nombreSuperheroe, hero.nombreReal, hero.nombreSociedad, hero.edad, hero.planetaOrigen, hero.debilidad, hero.poder, hero.habilidadEspecial, hero.aliado, hero.enemigo));

    // Ordenar por nombre de superhéroe

    superheroes.sort((a, b) => a.nombreSuperheroe.localeCompare(b.nombreSuperheroe));

    return superheroes;
}

// Nueva funcion para agregar superhéroes

export function agregarSuperheroes(rutaOriginal, rutaNueva){
    const datosOriginales = fs.readFileSync(rutaOriginal, 'utf-8');
    const datosNuevos = fs.readFileSync(rutaNueva, 'utf-8');

    const superheroesOriginales = JSON.parse(datosOriginales);
    const nuevosSuperheroes = JSON.parse(datosNuevos);

    // Convertir los nuevos superéroes a instancias de Superéroe

    const instanciasNuevas = nuevosSuperheroes.map(hero => new Superheroe(hero.id, hero.nombreSuperheroe, hero.nombreReal, hero.nombreSociedad, hero.edad, hero.planetaOrigen, hero.debilidad, hero.poder, hero.habilidadEspecial, hero.aliado, hero.enemigo));

    //Combinar las listas

    const listaActualizada = [...superheroesOriginales, ...instanciasNuevas];

    //Guardar la lista actualizada en un nuevo archivo

    fs.writeFileSync(rutaOriginal, JSON.stringify(listaActualizada, null, 2), 'utf-8');

    console.log('Lista de superhéroes actualizada con éxito');
}