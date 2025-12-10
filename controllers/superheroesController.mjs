//Aquí preparamos la lógica de HTTP y controladores para los superhéroes//

import { 
    obtenerSuperHeroePorId,
    obtenerTodosLosSuperHeroes,
    buscarSuperHeroesPorAtributo,
    obtenerSuperHeroesMayoresDe30,
    crearSuperHeroe,
    actualizarSuperHeroe,
    borrarSuperHeroe
} from '../service/superheroesService.mjs';

import { renderizarSuperheroe, renderizarListaSuperheroes } from '../view/responseView.mjs';

function parsePoderes(input) {
    if (!input) return [];
    if (Array.isArray(input)) return input.map(p => p.trim()).filter(Boolean);
    return input.split(',').map(p => p.trim()).filter(Boolean);
}

function parseLista(input) {
    if (!input) return [];
    if (Array.isArray(input)) return input.map(s => s.trim()).filter(Boolean);
    return input.split(',').map(s => s.trim()).filter(Boolean);
}

export async function obtenerSuperHeroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperHeroePorId(id);
        if (!superheroe) return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        res.status(200).json(renderizarSuperheroe(superheroe));
    } catch (error) { res.status(500).send({ mensaje: 'Error al obtener el superhéroe', error: error.message }); }
}

export async function obtenerTodosLosSuperHeroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperHeroes();


        if (req.originalUrl && req.originalUrl.startsWith('/ui/')) {
            return res.render('dashboard', { superheroes });
        }
        res.status(200).json(renderizarListaSuperheroes(superheroes));
    } catch (error) { res.status(500).send({ mensaje: 'Error al obtener los superhéroes', error: error.message }); }
}

export async function buscarSuperHeroesPorAtributoController(req, res) {
    try {
        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperHeroesPorAtributo(atributo, valor);
        if (superheroes.length === 0) return res.status(404).send({ mensaje: 'No se encontraron superhéroes con el atributo y valor especificados' });
        res.status(200).json(renderizarListaSuperheroes(superheroes));
    } catch (error) { res.status(500).send({ mensaje: 'Error al buscar superhéroes', error: error.message }); }
}

export async function obtenerSuperHeroesMayoresDe30Controller(req, res) {
    try {
        const superheroes = await obtenerSuperHeroesMayoresDe30();
        if (superheroes.length === 0) return res.status(404).send({ mensaje: 'No se encontraron superhéroes mayores de 30 años' });
        res.status(200).json(renderizarListaSuperheroes(superheroes));
    } catch (error) { res.status(500).send({ mensaje: 'Error al obtener superhéroes mayores de 30 años', error: error.message }); }
}

export async function crearSuperHeroeController(req, res) {
    try {
        const body = { ...req.body, poderes: parsePoderes(req.body.poderes), aliados: parseLista(req.body.aliados), enemigos: parseLista(req.body.enemigos) };
        const nuevoSuper = await crearSuperHeroe(body);
        

        if (req.originalUrl && req.originalUrl.startsWith('/ui/')) {
            return res.redirect('/ui/dashboard');
        }
        res.status(201).json(renderizarSuperheroe(nuevoSuper));
    } catch (error) {
        const status = error.name === 'ValidationError' ? 400 : 500;
        res.status(status).send({ mensaje: 'Error al crear superhéroe', error: error.message });
    }
}

export async function actualizarSuperHeroeController(req, res) {
    try {
        const { id } = req.params;
        const updateBody = { ...req.body };
        if (req.body.poderes) updateBody.poderes = parsePoderes(req.body.poderes);
        if (req.body.aliados) updateBody.aliados = parseLista(req.body.aliados);
        if (req.body.enemigos) updateBody.enemigos = parseLista(req.body.enemigos);
        const actualizado = await actualizarSuperHeroe(id, updateBody);
        if (!actualizado) return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        if (req.originalUrl && req.originalUrl.startsWith('/ui/')) {
            return res.redirect('/ui/dashboard');
        }
        res.status(200).json(renderizarSuperheroe(actualizado));
    } catch (error) {
        const status = error.name === 'ValidationError' ? 400 : 500;
        res.status(status).send({ mensaje: 'Error al actualizar superhéroe', error: error.message });
    }
}

export async function borrarSuperHeroeController(req, res) {
    try {
        const { id } = req.params;
        const eliminado = await borrarSuperHeroe(id);
        if (!eliminado) return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        if (req.originalUrl && req.originalUrl.startsWith('/ui/')) {
            return res.redirect('/ui/dashboard');
        }
        res.status(200).json(renderizarSuperheroe(eliminado));
    } catch (error) { res.status(500).send({ mensaje: 'Error al borrar superhéroe', error: error.message }); }
}


export async function mostrarFormularioAgregarController(req, res) {
    try {
        res.render('addSuperhero', { errors: null, old: {} });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al mostrar formulario', error: error.message });
    }
}


export async function agregarSuperheroeDesdeFormularioController(req, res) {
    try {
        const body = {
            ...req.body,
            poderes: parsePoderes(req.body.poderes),
            aliados: parseLista(req.body.aliados),
            enemigos: parseLista(req.body.enemigos)
        };
        await crearSuperHeroe(body);
        res.redirect('/ui/dashboard');
    } catch (error) {
        const errors = error.errors ? Object.values(error.errors).map(e => e.message) : [error.message];
        res.status(400).render('addSuperhero', { errors, old: req.body });
    }
}

export async function mostrarFormularioEditarController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperHeroePorId(id);
        if (!superheroe) return res.status(404).send('Superhéroe no encontrado');
        res.render('editSuperhero', { errors: null, hero: superheroe });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al mostrar formulario de edición', error: error.message });
    }
}

export async function editarSuperheroeDesdeFormularioController(req, res) {
    try {
        const { id } = req.params;
        const body = { ...req.body };
        if (req.body.poderes) body.poderes = parsePoderes(req.body.poderes);
        if (req.body.aliados) body.aliados = parseLista(req.body.aliados);
        if (req.body.enemigos) body.enemigos = parseLista(req.body.enemigos);
        await actualizarSuperHeroe(id, body);
        res.redirect('/ui/dashboard');
    } catch (error) {
        const errors = error.errors ? Object.values(error.errors).map(e => e.message) : [error.message];
        const hero = { _id: req.params.id, ...req.body };
        res.status(400).render('editSuperhero', { errors, hero });
    }
}

export async function eliminarSuperheroeDesdeFormularioController(req, res) {
    try {
        const { id } = req.params;
        await borrarSuperHeroe(id);
        res.redirect('/ui/dashboard');
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar superhéroe', error: error.message });
    }
}

export async function obtenerDashboardController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperHeroes();
        res.render('dashboard', { superheroes });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al cargar dashboard', error: error.message });
    }
}
