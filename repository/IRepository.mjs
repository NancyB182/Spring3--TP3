class IRepository {
    obtenerPorId(id) { throw new Error("Método 'obtenerPorId()' no implementado"); }
    obtenerTodos() { throw new Error("Método 'obtenerTodos()' no implementado"); }
    buscarPorAtributo(atributo, valor) { throw new Error("Método 'buscarPorAtributo()' no implementado"); }
    obtenerMayoresDe30() { throw new Error("Método 'obtenerMayoresDe30()' no implementado"); }
    crear(obj) { throw new Error("Método 'crear()' no implementado"); }
    actualizar(id, obj) { throw new Error("Método 'actualizar()' no implementado"); }
    borrar(id) { throw new Error("Método 'borrar()' no implementado"); }
}
export default IRepository;
