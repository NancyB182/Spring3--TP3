//Aqui está la capa intermedia que llama al repositorio//

import superHeroRepository from '../repository/SuperHeroRepository.mjs';

export async function obtenerSuperHeroePorId(id) { return await superHeroRepository.obtenerPorId(id); }
export async function obtenerTodosLosSuperHeroes() { return await superHeroRepository.obtenerTodos(); }
export async function buscarSuperHeroesPorAtributo(atributo, valor) { return await superHeroRepository.buscarPorAtributo(atributo, valor); }
export async function obtenerSuperHeroesMayoresDe30() { return await superHeroRepository.obtenerMayoresDe30(); }
export async function crearSuperHeroe(obj) { return await superHeroRepository.crear(obj); }
export async function actualizarSuperHeroe(id, obj) { return await superHeroRepository.actualizar(id, obj); }
export async function borrarSuperHeroe(id) { return await superHeroRepository.borrar(id); }
