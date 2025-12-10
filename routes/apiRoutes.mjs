import express from 'express';
import {
    obtenerSuperHeroePorIdController,
    obtenerTodosLosSuperHeroesController,
    buscarSuperHeroesPorAtributoController,
    obtenerSuperHeroesMayoresDe30Controller,
    crearSuperHeroeController,
    actualizarSuperHeroeController,
    borrarSuperHeroeController
} from '../controllers/superheroesController.mjs';

const router = express.Router();

// GET todos 
router.get('/heroes', obtenerTodosLosSuperHeroesController);

// GET por ID
router.get('/heroes/:id', obtenerSuperHeroePorIdController);

// Buscamos por atributo
router.get('/heroes/buscar/:atributo/:valor', buscarSuperHeroesPorAtributoController);

// Mayores de 30
router.get('/heroes/mayores-30', obtenerSuperHeroesMayoresDe30Controller);

// Crear
router.post('/heroes', crearSuperHeroeController);

// Actualizar
router.put('/heroes/:id', actualizarSuperHeroeController);

// Borrar
router.delete('/heroes/:id', borrarSuperHeroeController);

export default router;
