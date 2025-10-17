class IRepository {
    obtenerPorId(id){
        throw new Error("Metodo 'obtenerPorId()' no implementado");
    }
    obtenerTodos(){
        throw new Error("Metodo 'obtenerTodos()' no implementado");
    }
    buscarPorAtributo(atributo, valor){
        throw new Error("Metodo 'buscarPorAtributo()' no implementado");
    }
    obtenerMayoresDe30(){
        throw new Error("Metodo 'obtenerMayoresDe30()' no implementado");
    }
}

export default IRepository;

/* Esta interfaz proporciona una abstraccion de lops metodos CRUD que deben ser implementados por cualquier repositorio*/