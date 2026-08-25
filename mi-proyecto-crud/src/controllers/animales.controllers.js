let animales = [
   //  {id: n, nombre: "", especie: "", edad: , adoptado: false}
    {id: 1, nombre: "Firulais", especie: "Perro", edad: 3, adoptado: false},
    {id: 2, nombre: "Lorito", especie: "Loro", edad: 1, adoptado: false},
    {id: 3, nombre: "Ignacio", especie: "Humano", edad: 20, adoptado: false}
];

const obterneAnimales = (req, res) => {
    res.json(animales);
}

const obterneAnimalesPorId =(req, res) => {
    const id = parseInt(req.params.id);
    const animales=animales.find((b) => b.id === id);
  
    if(!animales){
        return res.status(404).json ({mensaje: "Animal no encontrado"});
    }

    res.json(animales);
};

const ingresarAnimales =(req, res) => {
    const {nombre, especie, edad} = req.body;
    if(!nombre || !especie || !edad) {
        return res.status(400).json({mensaje: "DATOS OBLIGATORIOS"});
    }
    const ingresarAnimales = {
    id:animales.length > 0 ? animales[animales.kength -1].id + 1 : 1,
    nombre,
    especie,
    edad,
    adoptado : false
}
animales.push(NuevosAnimales);
res.status(201).json(NuevosAnimales);
};

const actualizarAnimales =(req, res) => {
    const id =parseInt(req.paraks.id);
    const {nombre, especie, edad, adoptado} = req.body;

    const index = animales.findIndex((b)=> b.id === id);
    if (index === -1){
        return res.status(404).json({mensaje: "ANIMAL NO ENCONTRADO"});
 
    }
    animales[index] = {
        ...animales[index],
        nombre : nombre || animales[index].nombre,
        especie : especie || animales[index].especie,
        edad : edad || animales[index].especie,
        adoptado : adoptado || animales[index].adoptado
    };
    res,json(animales[index]);
};

const eliminarAnimales = (req, res) => {
    const id = parseInt(req.params.id);
    const index = animales.findIndex((b)=>b.id === id);

    if(index === -1) {
        return res.status(404).json({mensaje: "ANIMAL NO ENCONTRADO"});

    }
};

module.exports = {obterneAnimales, obterneAnimalesPorId,ingresarAnimales,actualizarAnimales,eliminarAnimales};
////
module.exports = {obtenerAnimales,obtenerAnimalId,CrearAnimal,ActualizarAnimal,EliminarAnimal};