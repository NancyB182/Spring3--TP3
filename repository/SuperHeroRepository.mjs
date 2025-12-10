import SuperHero from '../models/SuperHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) { return await SuperHero.findById(id); }
    async obtenerTodos() { return await SuperHero.find({}); }
    async buscarPorAtributo(atributo, valor) { return await SuperHero.find({ [atributo]: valor }); }
    async obtenerMayoresDe30() { return await SuperHero.find({ edad: { $gt: 30 } }); }
    async crear(obj) { return await SuperHero.create(obj); }
    async actualizar(id, obj) { return await SuperHero.findByIdAndUpdate(id, obj, { new: true }); }
    async borrar(id) { return await SuperHero.findByIdAndDelete(id); }
}
export default new SuperHeroRepository();
