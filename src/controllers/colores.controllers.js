import Color from "../models/color.js";

export const test = (req, res) => {
  res.status(200);
  res.send("Primera prueba desde el backend");
};

export const leerColores = async (req, res) => {
  try {
    //1- Buscar todos los productos en la base de datos
    const listaColores = await Color.find();
    //2- enviar la respuesta al front
    res.status(200).json(listaColores);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al leer los colores" });
  }
};

//agregar funcion para crear Color
export const crearColor = async (req, res) => {
  try {
    //1- recibir el objeto que tengo que agregar a la BD
    //2- validar los datos del objeto
    //3- guardar el objeto en la base de datos
    const nuevoColor = new Color(req.body);
    await nuevoColor.save();
    //4- enviar respuesta
    res.status(201).json({ mensaje: "El color fue creado exitosamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al crear el color" });
  }
};

export const leerColoresPorId = async (req, res) => {
  try {
    //1- obtener el parametro del request
    console.log(req.params)
    console.log(req.params.id)
    //2- pedir a mongoose que encuentre el color con tal id
    const colorBuscado = await Color.findById(req.params.id)
    if(!colorBuscado){
      return res.status(404).json({ mensaje : "Color no encontrado"})
    }
    console.log(colorBuscado)
    //3- contestar al front
    res.status(200).json(colorBuscado)
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al obtener el color" });
  }
};

export const BorrarColorPorId = async (req, res) => {
  try {
    //1- buscar el producto por id y luego borrar
    const colorEliminado = await Color.findByIdAndDelete(req.params.id)
    if(!colorEliminado){
      return res.status(404).json({ mensaje : "Color no encontrado"})
    }
    //2- responder al front
     res.status(200).json({ mensaje: "Color eliminado exitosamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al eliminar el color" });
  }
};

//agregar funcion para editar Color

export const editarColorPorId = async (req, res) => {
  try {
    //1- buscar el producto por id y luego borrar
    const colorModificado = await Color.findByIdAndUpdate(req.params.id, req.body)
    if(!colorModificado){
      return res.status(404).json({ mensaje : "Color no encontrado"})
    }
    //2- responder al front
     res.status(200).json({ mensaje: "Color actualizado exitosamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al editar el color" });
  }
};
