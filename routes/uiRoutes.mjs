import express from 'express';
import {
    mostrarFormularioAgregarController,
    agregarSuperheroeDesdeFormularioController,
    mostrarFormularioEditarController,
    editarSuperheroeDesdeFormularioController,
    eliminarSuperheroeDesdeFormularioController,
    obtenerDashboardController
} from '../controllers/superheroesController.mjs';

const router = express.Router();

// Dashboard
router.get('/dashboard', obtenerDashboardController);

// Agregar
router.get('/heroes/agregar', mostrarFormularioAgregarController);
router.post('/heroes/agregar', agregarSuperheroeDesdeFormularioController);

// Editar
router.get('/heroes/:id/editar', mostrarFormularioEditarController);
router.post('/heroes/:id/editar', editarSuperheroeDesdeFormularioController);

// Eliminar
router.post('/heroes/:id/eliminar', eliminarSuperheroeDesdeFormularioController);

export default router;

